/**
 * Dados da página de artigo sem baixar o acervo inteiro (28/12/2026, item 35f do _planos/SEO-LOOP.md).
 *
 * O HTML pré-renderizado de cada artigo (scripts/vite-plugin-static-seo.ts) traz o próprio artigo,
 * já com as expansões, e os cartões dos relacionados em <script type="application/json" id="dados-artigo">.
 * Quem chega pelo Google monta a página com esses dados e não baixa src/data/blog-articles*.ts
 * (276 KB comprimidos, com o texto dos 120 artigos). Sem o bloco (modo de desenvolvimento, ou ao
 * passar de um artigo para outro dentro do site), o acervo é carregado sob demanda, como antes.
 */
import type { BlogArticle } from "./blog-articles";
import type { ArticleMeta } from "./blog-articles-meta";

export type DadosDoArtigo = { article: BlogArticle; related: (ArticleMeta | BlogArticle)[] };

const cache = new Map<string, DadosDoArtigo | null>();
const chave = (nicheId: string, slug: string) => `${nicheId}/${slug}`;

function lerDoHtml(nicheId: string, slug: string): DadosDoArtigo | undefined {
  if (typeof document === "undefined") return undefined;
  const el = document.getElementById("dados-artigo");
  if (!el?.textContent) return undefined;
  try {
    const dados = JSON.parse(el.textContent) as DadosDoArtigo;
    if (dados?.article?.nicheId === nicheId && dados.article.slug === slug && Array.isArray(dados.related)) {
      return dados;
    }
  } catch {
    /* bloco inválido: carrega o acervo */
  }
  return undefined;
}

/** Dados já à mão (do HTML ou de carga anterior). undefined: ainda precisa carregar; null: o artigo não existe. */
export function dadosDoArtigoProntos(nicheId: string, slug: string): DadosDoArtigo | null | undefined {
  const k = chave(nicheId, slug);
  if (cache.has(k)) return cache.get(k);
  const doHtml = lerDoHtml(nicheId, slug);
  if (doHtml) cache.set(k, doHtml);
  return doHtml;
}

/** Dados do artigo: do HTML, se houver; senão, do acervo completo. */
export function carregarDadosDoArtigo(nicheId: string, slug: string): Promise<DadosDoArtigo | null> {
  const pronto = dadosDoArtigoProntos(nicheId, slug);
  if (pronto !== undefined) return Promise.resolve(pronto);
  return import("./blog-articles").then((m) => {
    const article = m.getArticleBySlug(nicheId, slug);
    const dados = article ? { article, related: m.getRelatedArticles(article) } : null;
    cache.set(chave(nicheId, slug), dados);
    return dados;
  });
}
