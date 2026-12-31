/**
 * Plugin Vite (só no build): gera dist/<rota>/index.html com SEO por rota, em Node puro (sem browser).
 *
 * - Lê o dist/index.html gerado pelo Vite e, para cada rota pública, troca title/description/og/twitter,
 *   acrescenta canonical, og:url, JSON-LD e um HTML semântico simples dentro de <div id="root">.
 * - O React usa createRoot (src/main.tsx), então o conteúdo do #root é substituído ao montar.
 * - As tags injetadas levam data-rh="true": o react-helmet-async remove tags com esse atributo quando
 *   monta as dele, então não fica canonical/JSON-LD duplicado depois que a página carrega.
 * - Os arquivos de dados são carregados com ssrLoadModule num servidor Vite temporário (resolve o alias "@/"
 *   se algum dia aparecer). Se um arquivo falhar, loga aviso e segue sem aquelas rotas.
 */
import { usaTemaNovo } from "../src/lib/tema-da-rota";
import fs from "node:fs";
import path from "node:path";
import type { Plugin, ResolvedConfig } from "vite";
import { linksFixosQuebrados } from "./links-fixos";

const SITE = "https://riccioadvocacia.online";
const OG_IMAGE = `${SITE}/og-image.png`;
const BRAND = "Riccio Advocacia";
const LAWYER = "Gilberto Riccio";
const OAB = "OAB/BA 46.638";
const WHATSAPP = "5571996335109";
/** Página do advogado (mesmo endereço de src/data/author.ts). */
const AUTHOR_ROUTE = "/advogado-gilberto-riccio";
const AUTHOR_PERSON = {
  "@type": "Person",
  "@id": `${SITE}${AUTHOR_ROUTE}#pessoa`,
  name: LAWYER,
  url: `${SITE}${AUTHOR_ROUTE}`,
  jobTitle: "Advogado",
  identifier: OAB,
};

type Faq = { q: string; a: string };
type Crumb = { name: string; path: string };
type Page = {
  route: string;
  title: string;
  description: string;
  h1: string;
  intro?: string;
  /** HTML já montado (resposta das perguntas, com listas e tabelas). Vai logo depois da introdução. */
  html?: string;
  sections?: { h2: string; paragraphs: string[]; list?: string[]; ordenada?: boolean; table?: { head: string[]; rows: string[][] } }[];
  faq?: Faq[];
  /** Listas de links com título (índices: perguntas por área, artigos por área, cidades). */
  linkGroups?: { h2: string; links: { href: string; label: string }[] }[];
  links?: { href: string; label: string }[];
  jsonLd: object[];
  ogType?: "website" | "article";
  /** dist/index.html também é o fallback de rotas sem HTML próprio: sem canonical/og:url ali. */
  noCanonical?: boolean;
  /** Ex.: "noindex, follow" quando a página React também é noindex (não mandar sinal contrário). */
  robots?: string;
  /** Dados com que o React monta a página sem baixar o acervo (artigos: src/data/article-data.ts). */
  dados?: object;
};

/**
 * Páginas cujo texto mora dentro do componente (landings de consumidor, liminares, INSS, criminal…).
 * O título, a descrição, a chamada e as perguntas são lidos do próprio arquivo no build, com
 * expressões simples; o que não casar fica de fora (a página continua funcionando como SPA).
 */
const COMPONENT_PAGES: { route: string; file: string; area: "consumidor" | "previdenciario" | "criminal" | "trabalhista" | "inss-trabalho" | "calc" | "institucional" }[] = [
  // Landing de INSS + trabalho: recebeu visitas do Google (Lovable Análises, 90 dias até 08/11/2026)
  // e servia a home no HTML pré-montado.
  { route: "/riccioadvocacia", file: "src/pages/RiccioAdvocacia.tsx", area: "inss-trabalho" },
  { route: "/criminal", file: "src/pages/criminal/CriminalLanding.tsx", area: "criminal" },
  { route: "/advogado-trabalhista-online", file: "src/pages/trabalhista/TrabalhistaLanding.tsx", area: "trabalhista" },
  { route: "/trabalhista/demissao-verbas-rescisorias", file: "src/pages/trabalhista/TrabVerbasRescisorias.tsx", area: "trabalhista" },
  { route: "/trabalhista/sem-carteira-assinada", file: "src/pages/trabalhista/TrabSemCarteira.tsx", area: "trabalhista" },
  { route: "/prev", file: "src/pages/prev/PrevHome.tsx", area: "previdenciario" },
  { route: "/prev/aposentadorias", file: "src/pages/prev/PrevAposentadorias.tsx", area: "previdenciario" },
  { route: "/prev/aposentadoria-por-idade", file: "src/pages/prev/PrevAposentadoriaIdade.tsx", area: "previdenciario" },
  { route: "/prev/auxilio-doenca", file: "src/pages/prev/PrevAuxilioDoenca.tsx", area: "previdenciario" },
  { route: "/prev/invalidez", file: "src/pages/prev/PrevInvalidez.tsx", area: "previdenciario" },
  { route: "/prev/bpc-loas", file: "src/pages/prev/PrevBpcLoas.tsx", area: "previdenciario" },
  { route: "/prev/salario-maternidade", file: "src/pages/prev/PrevSalarioMaternidade.tsx", area: "previdenciario" },
  { route: "/prev/sobre", file: "src/pages/prev/PrevSobre.tsx", area: "previdenciario" },
  { route: "/prev/contato", file: "src/pages/prev/PrevContato.tsx", area: "previdenciario" },
  { route: "/privacidade", file: "src/pages/PrivacyPolicy.tsx", area: "institucional" },
  { route: "/como-conferir-precatorio-de-familiar-falecido", file: "src/pages/PrecatorioFamiliarFalecido.tsx", area: "institucional" },
  { route: "/vender-precatorio-o-que-saber-antes", file: "src/pages/VenderPrecatorio.tsx", area: "institucional" },
  { route: "/termos-de-uso", file: "src/pages/TermsOfUse.tsx", area: "institucional" },
  { route: AUTHOR_ROUTE, file: "src/pages/AdvogadoGilbertoRiccio.tsx", area: "institucional" },
  { route: "/calculadora-devolucao-dobro", file: "src/pages/CalculadoraDevolucaoEmDobro.tsx", area: "calc" },
  { route: "/advogado-problemas-voo", file: "src/pages/consumer/ProblemasVooLanding.tsx", area: "consumidor" },
  { route: "/advogado-negativacao-indevida", file: "src/pages/consumer/NegativacaoIndevidaLanding.tsx", area: "consumidor" },
  { route: "/advogado-plano-saude-cobertura-negada", file: "src/pages/consumer/PlanoSaudeNegouLanding.tsx", area: "consumidor" },
  { route: "/advogado-cobranca-indevida", file: "src/pages/consumer/CobrancaIndevidaLanding.tsx", area: "consumidor" },
  { route: "/advogado-produto-defeituoso", file: "src/pages/consumer/ProdutoDefeitousoLanding.tsx", area: "consumidor" },
  { route: "/fraude-bancaria", file: "src/pages/consumer/FraudeBancariaLanding.tsx", area: "consumidor" },
  { route: "/advogado-cartao-consignado", file: "src/pages/consumer/CartaoConsignadoLanding.tsx", area: "consumidor" },
  { route: "/liminar-cirurgia-negada", file: "src/pages/consumer/LiminarCirurgiaNegadaLanding.tsx", area: "consumidor" },
  { route: "/liminar-cirurgia-bariatrica", file: "src/pages/consumer/LiminarBariatricaLanding.tsx", area: "consumidor" },
  { route: "/liminar-tratamento-cancer", file: "src/pages/consumer/LiminarOncologicaLanding.tsx", area: "consumidor" },
  { route: "/liminar-cirurgia-ortopedica", file: "src/pages/consumer/LiminarOrtopedicaLanding.tsx", area: "consumidor" },
  { route: "/liminar-cirurgia-cardiaca", file: "src/pages/consumer/LiminarCardiologicaLanding.tsx", area: "consumidor" },
  { route: "/liminar-neurocirurgia", file: "src/pages/consumer/LiminarNeurologicaLanding.tsx", area: "consumidor" },
  { route: "/liminar-cirurgia-olhos", file: "src/pages/consumer/LiminarOftalmologicaLanding.tsx", area: "consumidor" },
];

const unq = (s: string) => s.replace(/\\"/g, '"').replace(/\\n/g, " ").replace(/\s+/g, " ").trim();

/** Lê título, descrição, chamada e perguntas de um componente de página. Devolve null se faltar título ou descrição. */
function extractComponentPage(src: string) {
  const pick = (...res: RegExp[]) => {
    for (const re of res) {
      const m = src.match(re);
      if (m?.[1]) return unq(m[1]);
    }
    return "";
  };
  const title = pick(/<title>\s*\{\s*`([^`$]+)`\s*\}\s*<\/title>/, /<title>([^<{}]+)<\/title>/, /metaTitle="([^"]+)"/);
  const description = pick(
    /name="description"\s+content="([^"]+)"/,
    /name="description"\s+content=\{\s*`([^`$]+)`\s*\}/,
    /metaDescription="([^"]+)"/,
  );
  if (!title || !description) return null;
  const isSimpleLanding = src.includes("<SimpleConsumerLanding");
  // h1 de verdade do componente, quando ele está no próprio arquivo e é texto fixo (o mesmo que o visitante
  // vê); senão, o começo do <title>. Até 28/12/2026 era sempre o <title>, e /advogado-trabalhista-online
  // saía com o mesmo h1 de /advogado-trabalhista.
  const jsxH1 = (() => {
    const m = src.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/);
    if (!m) return "";
    const t = m[1]
      .replace(/\{\s*["'`]\s*["'`]\s*\}/g, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .replace(/\s+([.,;:!?])/g, "$1")
      .trim();
    return /[{}<>]/.test(t) ? "" : t;
  })();
  const h1 = (isSimpleLanding && pick(/<SimpleConsumerLanding[\s\S]*?\btitle="([^"]+)"/)) || jsxH1 || title.split(/\s[|—–]\s/)[0].trim();
  const intro = pick(/\bsubtitle="([^"]+)"/, /\bheroSubtitle="([^"]+)"/) || description;
  const faq: Faq[] = [];
  const reFaq = /\b(?:question|q)\s*:\s*(?:"((?:[^"\\]|\\.)+)"|`([^`$]+)`)\s*,\s*(?:answer|a)\s*:\s*(?:"((?:[^"\\]|\\.)+)"|`([^`$]+)`)/g;
  for (const m of src.matchAll(reFaq)) {
    const q = unq(m[1] ?? m[2] ?? "");
    const a = unq(m[3] ?? m[4] ?? "");
    if (q && a && !faq.some((f) => f.q === q)) faq.push({ q, a });
  }
  const noindex = /name="robots"\s+content="noindex/.test(src);
  // Lista "O que você pode conseguir" das páginas SimpleConsumerLanding (prop rights), que a página mostra
  // logo depois da chamada; até 29/12/2026 ficava fora do HTML pronto (item 161).
  const rights: string[] = [];
  let rightsTitle = "";
  if (isSimpleLanding) {
    const bloco = src.match(/\brights=\{\[([\s\S]*?)\]\}/)?.[1] || "";
    for (const m of bloco.matchAll(/"((?:[^"\\]|\\.)*)"/g)) rights.push(unq(m[1]));
    rightsTitle = pick(/\brightsTitle="([^"]+)"/) || "O que você pode conseguir";
  }
  return { title, description, h1, intro, faq, noindex, rights, rightsTitle };
}

/**
 * Páginas de texto corrido em que o texto fixo do componente, do </h1> até a seção "Perguntas frequentes",
 * vai inteiro para o HTML pronto, convertido do JSX no build (item 158, 29/12/2026). Antes saíam só a
 * descrição e as perguntas (191 e 273 palavras, contra cerca de 935 e 624 na página). Páginas de anúncio
 * ficam fora. Se a conversão achar qualquer coisa que não seja texto fixo, a página volta ao formato antigo.
 */
const TEXTO_DO_COMPONENTE = new Set([
  "/como-conferir-precatorio-de-familiar-falecido",
  "/vender-precatorio-o-que-saber-antes",
]);

const TAGS_DO_TEXTO = new Set(["h2", "h3", "p", "ul", "ol", "li", "strong", "em", "a", "br"]);

/** Regra de espaços do JSX para um trecho de texto (a mesma do compilador): linhas sem as bordas, unidas por espaço. */
function textoJsx(bruto: string): string {
  const linhas = bruto.split(/\r?\n/);
  const out: string[] = [];
  linhas.forEach((l, i) => {
    let t = l.replace(/\t/g, " ");
    if (i > 0) t = t.replace(/^\s+/, "");
    if (i < linhas.length - 1) t = t.replace(/\s+$/, "");
    if (t) out.push(t);
  });
  return out.join(" ");
}

/** A partir de "{" em i, devolve o índice logo depois da chave que fecha (pula aspas e comentários); -1 se não fechar. */
function fimDaChave(src: string, i: number): number {
  let prof = 0;
  let aspas: string | null = null;
  for (let k = i; k < src.length; k++) {
    const c = src[k];
    if (aspas) {
      if (c === "\\") k++;
      else if (c === aspas) aspas = null;
      continue;
    }
    if (c === "/" && src[k + 1] === "*") {
      const f = src.indexOf("*/", k + 2);
      if (f < 0) return -1;
      k = f + 1;
      continue;
    }
    if (c === "/" && src[k + 1] === "/") {
      const f = src.indexOf("\n", k);
      if (f < 0) return -1;
      k = f;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") aspas = c;
    else if (c === "{") prof++;
    else if (c === "}" && --prof === 0) return k + 1;
  }
  return -1;
}

/** Lê a tag JSX que começa em i ("<"). */
function lerTagJsx(src: string, i: number): { fim: number; nome: string; fecha: boolean; auto: boolean; attrs: string } | null {
  let k = i + 1;
  let aspas: string | null = null;
  for (; k < src.length; k++) {
    const c = src[k];
    if (aspas) {
      if (c === aspas) aspas = null;
      continue;
    }
    if (c === '"' || c === "'") aspas = c;
    else if (c === "{") {
      const f = fimDaChave(src, k);
      if (f < 0) return null;
      k = f - 1;
    } else if (c === ">") break;
  }
  if (k >= src.length) return null;
  const attrs = src.slice(i + 1, k);
  return { fim: k + 1, nome: (attrs.match(/^\/?\s*([A-Za-z][\w.]*)/) || [])[1] || "", fecha: attrs.startsWith("/"), auto: /\/\s*$/.test(attrs), attrs };
}

/**
 * Converte JSX de texto fixo em HTML simples: títulos, parágrafos, listas, negrito, itálico e links.
 * Outras tags (section, div, span, componentes) saem e o texto de dentro fica; componente sem texto some.
 * Qualquer expressão que não seja texto entre aspas ou comentário entra em "problemas".
 */
function jsxParaHtml(trecho: string): { html: string; problemas: string[] } {
  const out: string[] = [];
  const problemas: string[] = [];
  const linksAbertos: boolean[] = [];
  let texto = "";
  const soltarTexto = () => {
    if (texto) out.push(esc(textoJsx(texto)));
    texto = "";
  };
  let i = 0;
  while (i < trecho.length) {
    const c = trecho[i];
    if (c === "{") {
      const f = fimDaChave(trecho, i);
      if (f < 0) {
        problemas.push("chave sem fechar");
        break;
      }
      const expr = trecho.slice(i + 1, f - 1).trim();
      soltarTexto();
      if (/^\/\*[\s\S]*\*\/$/.test(expr)) {
        /* comentário */
      } else if (/^"(?:[^"\\]|\\.)*"$/.test(expr) || /^'(?:[^'\\]|\\.)*'$/.test(expr)) {
        out.push(esc(expr.slice(1, -1).replace(/\\(.)/g, "$1")));
      } else if (/^`[^`$]*`$/.test(expr)) {
        out.push(esc(expr.slice(1, -1)));
      } else {
        problemas.push(`expressão {${expr.slice(0, 40)}}`);
      }
      i = f;
      continue;
    }
    if (c === "<" && /[A-Za-z/]/.test(trecho[i + 1] || "")) {
      const tag = lerTagJsx(trecho, i);
      if (!tag) {
        problemas.push("tag sem fechar");
        break;
      }
      soltarTexto();
      if (tag.nome === "a" || tag.nome === "Link") {
        if (tag.fecha) {
          if (linksAbertos.pop()) out.push("</a>");
        } else if (!tag.auto) {
          const href = (tag.attrs.match(/\b(?:href|to)\s*=\s*"([^"]+)"/) || [])[1] || "";
          const manter = !!href && !href.startsWith("#");
          if (manter) out.push(`<a href="${esc(href)}">`);
          linksAbertos.push(manter);
        }
      } else if (TAGS_DO_TEXTO.has(tag.nome)) {
        if (tag.nome === "br") out.push("<br>");
        else out.push(tag.fecha ? `</${tag.nome}>` : `<${tag.nome}>`);
      }
      i = tag.fim;
      continue;
    }
    texto += c;
    i++;
  }
  soltarTexto();
  let html = out
    .join("")
    .replace(/\s+/g, " ")
    .replace(/<(h2|h3|p|li|strong|em)>\s*<\/\1>/g, "")
    .replace(/\s*(<\/?(?:h2|h3|p|ul|ol|li)>)\s*/g, "$1")
    .replace(/(<\/(?:h2|h3|p|ul|ol)>)/g, "$1\n")
    // título sem nada embaixo (o formulário de pedido só existe com JavaScript)
    .replace(/<h2>[^<]*<\/h2>\n(?=<h2>)/g, "")
    .replace(/(?:<h[23]>[^<]*<\/h[23]>\n)+$/, "")
    .trim();
  if (/[{}]|=>|className/.test(html)) problemas.push("sobrou código no HTML");
  if (!html) problemas.push("nenhum texto");
  return { html, problemas };
}

/** Texto fixo da página: do </h1> até a seção "Perguntas frequentes" (as perguntas saem pelo faq do extractComponentPage). */
function textoDoComponente(src: string): { html: string; problemas: string[] } {
  const h1 = src.indexOf("</h1>");
  const faq = src.search(/<h2\b[^>]*>\s*Perguntas frequentes\s*<\/h2>/i);
  if (h1 < 0 || faq < h1) return { html: "", problemas: ["sem </h1> ou sem a seção Perguntas frequentes"] };
  const corte = src.lastIndexOf("<section", faq);
  return jsxParaHtml(src.slice(h1 + 5, corte > h1 ? corte : faq));
}

const AREA_LINKS: Record<string, { href: string; label: string }[]> = {
  consumidor: [
    { href: "/advogado-consumidor", label: "Advogado do consumidor" },
    { href: "/guia/consumidor", label: "Guia: direitos do consumidor" },
  ],
  previdenciario: [
    { href: "/advogado-previdenciario", label: "Advogado previdenciário (INSS)" },
    { href: "/guia/previdenciario", label: "Guia: INSS e aposentadoria" },
    { href: "/prev", label: "INSS: aposentadoria, auxílio e BPC" },
  ],
  criminal: [
    { href: "/advogado-criminal", label: "Advogado criminal" },
    { href: "/guia/criminal", label: "Guia: prisão, inquérito e defesa" },
  ],
  trabalhista: [
    { href: "/advogado-trabalhista", label: "Advogado trabalhista" },
    { href: "/guia/trabalhista", label: "Guia: direitos trabalhistas" },
  ],
  "inss-trabalho": [
    { href: "/advogado-previdenciario", label: "Advogado previdenciário (INSS)" },
    { href: "/advogado-trabalhista", label: "Advogado trabalhista" },
    { href: "/guia/previdenciario", label: "Guia: INSS e aposentadoria" },
    { href: "/guia/trabalhista", label: "Guia: direitos trabalhistas" },
  ],
  calc: [
    { href: "/calculadoras", label: "Todas as calculadoras" },
    { href: "/guia/consumidor", label: "Guia: direitos do consumidor" },
  ],
  institucional: [],
};

const esc = (s: unknown) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

// JSON dentro de <script>: impede fechar a tag por engano.
const jsonForScript = (o: object) => JSON.stringify(o).replace(/</g, "\\u003c");

const abs = (p: string) => (p === "/" ? `${SITE}/` : `${SITE}${p}`);

/** Markdown simples → texto: remove marcações e devolve parágrafos. */
function mdParagraphs(md: string, max = 12): { h2: string; paragraphs: string[] }[] {
  const out: { h2: string; paragraphs: string[] }[] = [{ h2: "", paragraphs: [] }];
  for (const block of String(md || "").split(/\n\s*\n/)) {
    const t = block.trim();
    if (!t) continue;
    const h = t.match(/^#{1,6}\s+(.+)$/m);
    if (h && t.split("\n").length === 1) {
      out.push({ h2: clean(h[1]), paragraphs: [] });
      continue;
    }
    const text = clean(t.replace(/^#{1,6}\s+.*$/gm, "").replace(/^\s*[-*+]\s+/gm, "").replace(/^\s*\d+\.\s+/gm, ""));
    if (text) out[out.length - 1].paragraphs.push(text);
  }
  return out.filter((s) => s.h2 || s.paragraphs.length).slice(0, max);
}
/**
 * HTML dos posts do blog (src/data/blog-posts.ts) → HTML simples para o pré-render: só parágrafos,
 * títulos, listas, negrito e links, sem classes. Até 28/12/2026 esse conteúdo passava pelo
 * mdParagraphs e as marcas apareciam como texto ("<p class=...") para quem lê sem JavaScript.
 */
function postHtml(src: string): string {
  const KEEP = new Set(["p", "h2", "h3", "h4", "ul", "ol", "li", "strong", "em", "b", "i", "br", "blockquote", "table", "thead", "tbody", "tr", "th", "td"]);
  return String(src || "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|iframe|svg)\b[\s\S]*?<\/\1>/gi, "")
    .replace(/<(\/?)([a-zA-Z][a-zA-Z0-9]*)([^>]*)>/g, (_m, close: string, tag: string, attrs: string) => {
      const t = tag.toLowerCase();
      if (t === "a") {
        if (close) return "</a>";
        const href = attrs.match(/\bhref\s*=\s*"([^"]*)"/i)?.[1] ?? attrs.match(/\bhref\s*=\s*'([^']*)'/i)?.[1] ?? "";
        return /^(\/(?!\/)|https?:\/\/)/.test(href) ? `<a href="${esc(href)}">` : "<a>";
      }
      if (t === "h1") return `<${close}h2>`; // a página já tem o h1
      return KEEP.has(t) ? `<${close}${t}>` : "";
    })
    .replace(/[ \t]*\n\s*/g, "\n")
    .trim();
}

/**
 * Markdown das respostas das perguntas → HTML, linha a linha (mesma regra de formatAnswer em
 * src/pages/FAQQuestion.tsx): "**Título:**" sozinho vira h2, "- " vira ul, "1. " vira ol,
 * linhas com "|" viram tabela e **negrito** no meio do texto vira <strong>.
 */
function mdToHtml(text: string): string {
  const out: string[] = [];
  const st: { list: { type: "ul" | "ol"; items: string[] } | null; table: string[][] | null } = { list: null, table: null };
  const inline = (s: string) => esc(s).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  const flushList = () => {
    if (!st.list) return;
    const { type, items } = st.list;
    out.push(`<${type}>${items.map((i) => `<li>${inline(i)}</li>`).join("")}</${type}>`);
    st.list = null;
  };
  const flushTable = () => {
    const rows = st.table;
    st.table = null;
    if (!rows?.length) return;
    const [head, ...body] = rows;
    out.push(
      `<table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>` +
        body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("") +
        `</tbody></table>`,
    );
  };
  for (const raw of String(text || "").split("\n")) {
    const line = raw.trim();
    if (!line) {
      flushList();
      flushTable();
      continue;
    }
    const bullet = line.match(/^[-•]\s+(.*)$/);
    const numbered = line.match(/^\d+[.)]\s+(.*)$/);
    if (bullet || numbered) {
      flushTable();
      const type = bullet ? "ul" : "ol";
      if (!st.list || st.list.type !== type) {
        flushList();
        st.list = { type, items: [] };
      }
      st.list.items.push((bullet ?? numbered)![1]);
      continue;
    }
    if (line.startsWith("|")) {
      flushList();
      if (/^\|[\s:|-]+\|?$/.test(line)) continue;
      (st.table ??= []).push(line.replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
      continue;
    }
    flushList();
    flushTable();
    const heading = line.match(/^\*\*([^*]+?)\*\*:?$/);
    out.push(heading ? `<h2>${esc(heading[1].replace(/:$/, ""))}</h2>` : `<p>${inline(line)}</p>`);
  }
  flushList();
  flushTable();
  return out.join("\n");
}

function clean(s: string) {
  return s
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`>|]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const org = {
  "@type": "LegalService",
  name: BRAND,
  url: `${SITE}/`,
  telephone: `+${WHATSAPP}`,
  image: OG_IMAGE,
};

function breadcrumb(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
  };
}
function faqLd(faq: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
function articleLd(p: { route: string; title: string; description: string; date?: string; published?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title.slice(0, 110),
    description: p.description,
    mainEntityOfPage: abs(p.route),
    image: OG_IMAGE,
    ...(p.published ? { datePublished: p.published } : p.date ? { datePublished: p.date } : {}),
    ...(p.date ? { dateModified: p.date } : {}),
    author: AUTHOR_PERSON,
    publisher: { "@type": "Organization", name: BRAND, logo: { "@type": "ImageObject", url: OG_IMAGE } },
  };
}
const articleBundle = (p: Parameters<typeof articleLd>[0], faq: Faq[], crumbs: Crumb[]) =>
  [articleLd(p), ...(faq.length ? [faqLd(faq)] : []), breadcrumb(crumbs)];

/**
 * Tipografia do conteúdo pré-montado, que aparece antes do JavaScript. Sem ela o título
 * saía com o tamanho de texto comum (o reset do Tailwind zera os títulos) e, na home, o
 * "maior conteúdo" só surgia quando o React desenhava o título grande (10,6 s no celular
 * com rede lenta, Lighthouse de 08/11/2026). O React troca todo o conteúdo do #root ao
 * montar, então a classe .pre-render não alcança as páginas do app.
 */
const PRERENDER_CSS =
  ".pre-render{max-width:44rem;margin:0 auto;padding:1.5rem 1rem 3rem;font-size:1rem;line-height:1.65}" +
  ".pre-render h1{font-size:clamp(1.75rem,5vw + 1rem,2.5rem);line-height:1.15;font-weight:700;margin:.5rem 0 1.25rem}" +
  ".pre-render h2{font-size:1.375rem;line-height:1.3;font-weight:700;margin:2rem 0 .75rem}" +
  ".pre-render h3{font-size:1.125rem;line-height:1.35;font-weight:600;margin:1.25rem 0 .5rem}" +
  ".pre-render p{margin:0 0 1rem}" +
  ".pre-render ul{list-style:disc;padding-left:1.25rem;margin:0 0 1rem}" +
  ".pre-render ol{list-style:decimal;padding-left:1.25rem;margin:0 0 1rem}" +
  ".pre-render li{margin:.25rem 0}" +
  ".pre-render a{text-decoration:underline;text-underline-offset:2px}";

// Endereço do site escrito no texto ("riccioadvocacia.online/rota") vira link, como o linkifyInterno do
// BlogPost.tsx faz na página React (item 164). Recebe o texto já escapado.
const linkInterno = (t: string) =>
  t.replace(/riccioadvocacia\.online(\/[a-z0-9\-/]+)/g, (m, rota) => `<a href="${rota}">${m}</a>`);

function renderBody(p: Page): string {
  const parts: string[] = [`<main class="pre-render">`, `<h1>${esc(p.h1)}</h1>`];
  if (p.intro) parts.push(`<p>${esc(p.intro)}</p>`);
  if (p.html) parts.push(p.html);
  for (const s of p.sections || []) {
    if (s.h2) parts.push(`<h2>${esc(s.h2)}</h2>`);
    for (const para of s.paragraphs) parts.push(`<p>${linkInterno(esc(para))}</p>`);
    if (s.list?.length) {
      // lista numerada na página (passo a passo) sai numerada também no HTML pronto (item 161)
      const tag = s.ordenada ? "ol" : "ul";
      parts.push(`<${tag}>${s.list.map((i) => `<li>${esc(i)}</li>`).join("")}</${tag}>`);
    }
    if (s.table?.rows?.length)
      parts.push(
        `<table><thead><tr>${s.table.head.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>` +
          s.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("") +
          `</tbody></table>`,
      );
  }
  if (p.faq?.length) {
    parts.push(`<h2>Perguntas frequentes</h2>`);
    for (const f of p.faq) parts.push(`<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`);
  }
  for (const g of p.linkGroups || []) {
    if (!g.links.length) continue;
    parts.push(`<h2>${esc(g.h2)}</h2>`, `<ul>`);
    for (const l of g.links) parts.push(`<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`);
    parts.push(`</ul>`);
  }
  if (p.links?.length) {
    parts.push(`<nav aria-label="Links relacionados"><ul>`);
    for (const l of p.links) parts.push(`<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`);
    parts.push(`</ul></nav>`);
  }
  // O nome do advogado leva à página dele, como o AuthorBox dos artigos na página React (item 164)
  const autor = p.route === AUTHOR_ROUTE ? `Dr. ${esc(LAWYER)}` : `<a href="${AUTHOR_ROUTE}">Dr. ${esc(LAWYER)}</a>`;
  parts.push(
    `<p>${esc(BRAND)} · ${autor} · ${esc(OAB)} · <a href="https://wa.me/${WHATSAPP}">WhatsApp</a></p>`,
    `</main>`,
  );
  return parts.join("\n");
}

function renderHtml(base: string, p: Page): string {
  const url = abs(p.route);
  let html = base
    .replace(/<title>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\s+(?:name|property)="(?:title|description|og:title|og:description|og:url|og:type|twitter:title|twitter:description|twitter:url)"[^>]*>\s*/gi, "")
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, "");
  // Página com robots próprio (noindex): sai o "index, follow" genérico do index.html, para não ficarem dois.
  if (p.robots) html = html.replace(/<meta\s+name="robots"[^>]*>\s*/gi, "");
  // A foto do topo só aparece na home; nas outras páginas a pré-carga com prioridade alta
  // só disputava a banda do celular com o que importa (texto, CSS, JS).
  if (p.route !== "/") {
    html = html.replace(/\s*<!-- Preload da foto do topo[^>]*-->\s*<link rel="preload" as="image" href="\/dr-gilberto-riccio-topo\.webp"[^>]*>/i, "");
  }
  // Estilo novo: a classe já vai no HTML e as fontes do Google (só as páginas de anúncio usam) saem.
  if (usaTemaNovo(p.route)) {
    html = html
      .replace('<html lang="pt-BR">', '<html lang="pt-BR" class="tema-novo">')
      .replace(/<noscript><link href="https:\/\/fonts\.googleapis\.com[^>]*><\/noscript>\s*/i, "")
      .replace(/<link[^>]*href="https:\/\/fonts\.(?:googleapis|gstatic)\.com[^>]*>\s*/gi, "");
  }
  const head = [
    `<style id="pre-render-css">${PRERENDER_CSS}</style>`,
    `<title>${esc(p.title)}</title>`,
    `<meta data-rh="true" name="description" content="${esc(p.description)}" />`,
    ...(p.robots ? [`<meta data-rh="true" name="robots" content="${esc(p.robots)}" />`] : []),
    ...(p.noCanonical ? [] : [`<link data-rh="true" rel="canonical" href="${esc(url)}" />`]),
    `<meta data-rh="true" property="og:type" content="${p.ogType || "website"}" />`,
    `<meta data-rh="true" property="og:title" content="${esc(p.title)}" />`,
    `<meta data-rh="true" property="og:description" content="${esc(p.description)}" />`,
    ...(p.noCanonical ? [] : [`<meta data-rh="true" property="og:url" content="${esc(url)}" />`]),
    `<meta data-rh="true" property="og:image" content="${OG_IMAGE}" />`,
    ...(p.noCanonical ? [] : [`<meta data-rh="true" name="twitter:url" content="${esc(url)}" />`]),
    `<meta data-rh="true" name="twitter:title" content="${esc(p.title)}" />`,
    `<meta data-rh="true" name="twitter:description" content="${esc(p.description)}" />`,
    ...p.jsonLd.map((o) => `<script data-rh="true" type="application/ld+json">${jsonForScript(o)}</script>`),
  ].join("\n    ");
  // og:image do base é removido para não duplicar
  html = html.replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>\s*/i, "");
  html = html.replace(/<\/head>/i, `    ${head}\n  </head>`);
  html = html.replace(/<div id="root">\s*<\/div>/i, `<div id="root">${renderBody(p)}</div>`);
  // Fora do #root, para o React não apagar antes de ler
  if (p.dados) {
    html = html.replace(/<\/body>/i, `  <script type="application/json" id="dados-artigo">${jsonForScript(p.dados)}</script>\n  </body>`);
  }
  return html;
}

async function loadData(root: string) {
  const { createServer } = await import("vite");
  const server = await createServer({
    root,
    configFile: false,
    logLevel: "error",
    appType: "custom",
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true, include: [] },
    resolve: { alias: { "@": path.resolve(root, "src") } },
  });
  const load = async (rel: string) => {
    try {
      return await server.ssrLoadModule(path.resolve(root, rel));
    } catch (e) {
      console.warn(`[static-seo] aviso: não carregou ${rel}; rotas dele ficam sem HTML estático.`, (e as Error)?.message);
      return null;
    }
  };
  try {
    return {
      home: await load("src/data/home-content.ts"),
      guias: await load("src/data/guias.ts"),
      leiaTambem: await load("src/data/leia-tambem-precatorio.ts"),
      local: await load("src/data/local-pages.ts"),
      niches: await load("src/data/niche-pages.ts"),
      articles: await load("src/data/blog-articles.ts"),
      posts: await load("src/data/blog-posts.ts"),
      faqs: await load("src/data/programmatic-faqs.ts"),
      localArticles: await load("src/data/local-seo-articles.ts"),
      cities: await load("src/data/cities.ts"),
      cityPage: await load("src/data/city-page.ts"),
      calcInfo: await load("src/data/calculator-config.ts"),
      calcSchemas: await load("src/data/calculator-schemas.ts"),
      calcIndice: await load("src/data/calculadoras-indice.ts"),
      autorPagina: await load("src/data/autor-pagina.ts"),
      bahiaPagina: await load("src/data/bahia-pagina.ts"),
      redirects: await load("src/data/article-redirects.ts"),
      routeRedirects: await load("src/data/route-redirects.ts"),
      noindex: await load("src/data/noindex-paths.ts"),
      articlesMeta: await load("src/data/blog-articles-meta.ts"),
      faqsMeta: await load("src/data/faqs-meta.ts"),
      faqLinks: await load("src/data/faq-internal-links.ts"),
      perguntasDaCidade: await load("src/data/perguntas-da-cidade.ts"),
      triagemDaCidade: await load("src/data/triagem-cidade.ts"),
      triagemDoArtigo: await load("src/lib/triagem-por-artigo.ts"),
      calculadoraDoArtigo: await load("src/lib/calculadora-do-artigo.ts"),
      perguntasDoArtigo: await load("src/lib/perguntas-do-artigo.ts"),
      tituloPergunta: await load("src/lib/seo/titulo-pergunta.ts"),
      componentSources: Object.fromEntries(
        COMPONENT_PAGES.map((c) => {
          try {
            return [c.route, fs.readFileSync(path.resolve(root, c.file), "utf8")];
          } catch {
            console.warn(`[static-seo] aviso: não li ${c.file}; ${c.route} fica sem HTML estático.`);
            return [c.route, ""];
          }
        }),
      ) as Record<string, string>,
    };
  } finally {
    await server.close();
  }
}

function buildPages(d: Awaited<ReturnType<typeof loadData>>, baseTitle: string, baseDesc: string): Page[] {
  const pages: Page[] = [];
  const home: Crumb = { name: "Início", path: "/" };
  const guias: any[] = d.guias?.guias || [];
  const localPages: Record<string, any> = d.local?.localPages || {};
  const localRoutes: { key: string; nicheSlug: string; citySlug: string }[] = d.local?.LOCAL_PAGE_ROUTES || [];
  const cityNames: Record<string, string> = d.local?.LOCAL_CITY_NAMES || {};

  // Home: title/description do index.html (fallback). Texto, áreas, artigos em destaque e perguntas
  // vêm de src/data/home-content.ts, os mesmos que a página React mostra (PracticeAreasSection,
  // HomeDestaques e ObjecionsFAQ), para o Bing e os robôs de IA lerem o que o Google vê.
  const hc = d.home || {};
  const homeFaq: Faq[] = [...(hc.HOME_OBJECOES || []), ...(hc.HOME_FAQ || [])].map((f: any) => ({ q: f.question, a: f.answer }));
  const articleRoutes = new Set(
    ((d.articles?.blogArticles || []) as any[]).map((a) => `/artigos/${a.nicheId}/${a.slug}`),
  );
  for (const x of hc.HOME_DESTAQUES || []) {
    if (!articleRoutes.has(x.href)) console.warn(`[static-seo] aviso: artigo em destaque da home não existe: ${x.href}`);
  }
  const faqRoutes = new Set(((d.faqs?.programmaticFAQs || []) as any[]).map((f) => `/perguntas/${f.slug}`));
  for (const x of hc.HOME_PERGUNTAS || []) {
    if (!faqRoutes.has(x.href)) console.warn(`[static-seo] aviso: pergunta em destaque da home não existe: ${x.href}`);
  }
  pages.push({
    route: "/",
    noCanonical: true,
    title: baseTitle,
    description: baseDesc,
    h1: hc.HOME_H1 || baseTitle,
    intro: hc.HOME_INTRO,
    faq: homeFaq,
    linkGroups: [
      {
        h2: "Áreas de atuação",
        // A área e os assuntos com página própria, como em PracticeAreasSection (os assuntos ficaram fora
        // do HTML pronto até 28/12/2026, e a home é a página que o Google mais visita).
        links: (hc.HOME_AREAS || []).flatMap((a: any) => [
          { href: a.href, label: `${a.title} (${a.linkLabel}): ${a.description}` },
          ...(a.topics || []).map((t: any) => ({ href: t.href, label: t.label })),
        ]),
      },
      {
        h2: "Artigos em destaque",
        links: (hc.HOME_DESTAQUES || [])
          .filter((x: any) => articleRoutes.has(x.href))
          .map((x: any) => ({ href: x.href, label: x.label })),
      },
      {
        // Perguntas do foco (HomeDestaques mostra a mesma lista na página React).
        h2: "Perguntas mais procuradas",
        links: (hc.HOME_PERGUNTAS || [])
          .filter((x: any) => faqRoutes.has(x.href))
          .map((x: any) => ({ href: x.href, label: x.label })),
      },
    ],
    links: [
      // Os índices que o menu (Navbar) e os botões "Ver todos" da home (HomeDestaques) linkam. Até 29/12/2026 o HTML
      // pronto da home não tinha esses links, e as calculadoras e 11 artigos do foco ficavam a 3 cliques da home.
      { href: "/artigos", label: "Todos os artigos" },
      { href: "/perguntas", label: "Todas as perguntas" },
      { href: "/calculadoras", label: "Calculadoras" },
      { href: "/guias", label: "Guias jurídicos por área" },
      ...guias.map((g) => ({ href: `/guia/${g.slug}`, label: g.h1 })),
      ...Object.values(d.niches?.nicheData || {}).map((n: any) => ({ href: `/${n.slug}`, label: n.title })),
      ...localRoutes.map((r) => ({ href: `/advogado-${r.key}`, label: localPages[r.key]?.h1 || r.key })),
    ],
    jsonLd: [{ "@context": "https://schema.org", ...org }, ...(homeFaq.length ? [faqLd(homeFaq)] : [])],
  });

  // /guias
  if (guias.length) {
    pages.push({
      route: "/guias",
      title: `Guias Jurídicos por Área | ${BRAND}`,
      description:
        "Guias completos sobre direitos trabalhistas e INSS, com base legal e perguntas frequentes. OAB/BA 46.638.",
      h1: "Guias jurídicos por área",
      sections: guias.map((g) => ({ h2: g.h1, paragraphs: [g.metaDescription] })),
      links: [
        ...guias.map((g) => ({ href: `/guia/${g.slug}`, label: g.h1 })),
        { href: "/como-conferir-precatorio-de-familiar-falecido", label: "Como conferir se um familiar falecido deixou precatório ou RPV" },
        { href: "/vender-precatorio-o-que-saber-antes", label: "Vender precatório: o que saber antes de assinar" },
      ],
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: guias.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/guia/${g.slug}`), name: g.h1 })),
        },
        breadcrumb([home, { name: "Guias", path: "/guias" }]),
      ],
    });
  }

  for (const g of guias) {
    const route = `/guia/${g.slug}`;
    const faq: Faq[] = g.faq || [];
    pages.push({
      route,
      ogType: "article",
      title: g.title,
      description: g.metaDescription,
      h1: g.h1,
      intro: g.intro,
      sections: (g.secoes || []).map((s: any) => ({ h2: s.h2, paragraphs: s.paragrafos || [] })),
      faq,
      // As mesmas perguntas da caixa "Perguntas sobre a área" da página React (GuiaPage)
      linkGroups: [
        {
          h2: `Perguntas sobre ${String(g.area || "a área").toLowerCase()}`,
          links: ((d.faqsMeta?.faqsMeta || []) as any[])
            .filter((f) => f.area === (d.guias?.areaDasPerguntas?.(g.slug) ?? g.slug) && !f.noindex)
            .map((f) => ({ href: `/perguntas/${f.slug}`, label: f.question })),
        },
      ],
      links: [
        ...(g.artigosRelacionados || []).map((href: string) => ({ href, label: href.split("/").pop()!.replace(/-/g, " ") })),
        ...(g.paginasLocais || []),
      ],
      jsonLd: articleBundle({ route, title: g.h1, description: g.metaDescription, date: g.atualizadoEm }, faq, [
        home,
        { name: "Guias", path: "/guias" },
        { name: g.area || g.h1, path: route },
      ]),
    });
  }

  for (const r of localRoutes) {
    const p = localPages[r.key];
    if (!p) continue;
    const route = `/advogado-${r.key}`;
    const faq: Faq[] = p.faq || [];
    const city = cityNames[r.citySlug] || r.citySlug;
    // Perguntas sobre a cidade na mesma área, como na página React (CityNicheLanding)
    const perguntasCidade = ((d.perguntasDaCidade?.PERGUNTAS_DA_CIDADE?.[r.citySlug]?.[r.nicheSlug] || []) as string[]).flatMap((slug) => {
      const f = ((d.faqsMeta?.faqsMeta || []) as any[]).find((x) => x.slug === slug);
      if (!f) console.warn(`[static-seo] AVISO: a pergunta ${slug} de PERGUNTAS_DA_CIDADE não existe`);
      return f && !f.noindex ? [{ href: `/perguntas/${f.slug}`, label: f.question }] : [];
    });
    pages.push({
      route,
      title: p.title,
      description: p.metaDescription,
      h1: p.h1,
      intro: p.intro,
      sections: (p.sections || []).map((s: any) => ({ h2: s.h2, paragraphs: [s.body] })),
      faq,
      linkGroups: perguntasCidade.length ? [{ h2: `Perguntas sobre ${city}`, links: perguntasCidade }] : [],
      // Os links de triagem que a página React mostra em "Qual é a sua situação?" (src/data/triagem-cidade.ts)
      links: [
        p.areaLink,
        ...((d.triagemDaCidade?.TRIAGEM_DA_CIDADE?.[r.nicheSlug]?.links || []) as { href: string; label: string }[]),
        { href: "/guias", label: "Guias jurídicos por área" },
      ].filter(Boolean),
      jsonLd: [
        {
          "@context": "https://schema.org",
          ...org,
          "@id": `${abs(route)}#legalservice`,
          description: p.metaDescription,
          // Atendimento online, sem escritório físico: só a área atendida, sem PostalAddress
          areaServed: { "@type": "City", name: city },
        },
        ...(faq.length ? [faqLd(faq)] : []),
        breadcrumb([home, { name: p.h1, path: route }]),
      ],
    });
  }

  // Páginas de área (/advogado-<area>): prazos da lei, casos e links para guia e cidades
  const nicheDataMap: Record<string, any> = d.niches?.nicheData || {};
  for (const n of Object.values(nicheDataMap)) {
    const route = `/${n.slug}`;
    const cityLinks = n.localNiche
      ? localRoutes
          .filter((r) => r.nicheSlug === n.localNiche)
          .map((r) => ({ href: `/advogado-${r.key}`, label: `${n.title.replace(/ (Online|na Bahia)$/, "")} em ${cityNames[r.citySlug] || r.citySlug}` }))
      : [];
    pages.push({
      route,
      title: n.metaTitle,
      description: n.metaDescription,
      h1: n.title,
      intro: n.heroDescription,
      sections: [
        { h2: "Prazos que você precisa conhecer", paragraphs: [], list: (n.stats || []).map((s: any) => `${s.value}: ${s.label}`) },
        { h2: "Casos atendidos", paragraphs: [], list: (n.commonCases || []).map((c: any) => `${c.title}: ${c.description}`) },
        { h2: "Como funciona o atendimento", paragraphs: [], list: n.benefits || [] },
        // Texto próprio da área (item 147 do SEO-LOOP)
        ...((n.explicacoes || []) as any[]).map((e) => ({ h2: e.h2, paragraphs: e.paragraphs || [], list: e.list || [], ordenada: !!e.ordenada })),
      ],
      links: [
        // Artigos em destaque da área (os mesmos que a página mostra), para levar link aos novos
        ...((n.destaques || []) as string[]).flatMap((slug) => {
          const a = (d.articles?.blogArticles || []).find((x: any) => x.nicheId === n.id && x.slug === slug);
          return a ? [{ href: `/artigos/${a.nicheId}/${a.slug}`, label: a.title }] : [];
        }),
        // Calculadoras do assunto
        ...((n.calculadoras || []) as { href: string; label: string }[]),
        ...(n.guideSlug ? [{ href: `/guia/${n.guideSlug}`, label: "Guia completo da área" }] : []),
        ...cityLinks,
        { href: "/guias", label: "Guias jurídicos por área" },
      ],
      jsonLd: [
        {
          "@context": "https://schema.org",
          ...org,
          "@id": `${abs(route)}#legalservice`,
          description: n.metaDescription,
          areaServed: { "@type": "State", name: "Bahia" },
        },
        breadcrumb([home, { name: n.title, path: route }]),
      ],
    });
  }

  const articles: any[] = d.articles?.blogArticles || [];
  const niches: any[] = d.articles?.niches || [];
  // Link fixo com endereço errado some calado da página: avisar no build.
  for (const aviso of linksFixosQuebrados({
    artigos: articles,
    perguntas: d.faqs?.programmaticFAQs || [],
    artigosNoAr: d.articlesMeta?.liveArticlesMeta || [],
    perguntasNoAr: d.faqsMeta?.faqsMeta || [],
  }))
    console.warn(`[static-seo] AVISO: link fixo quebrado em ${aviso}.`);
  // Cartões dos relacionados para o React: do índice leve; se ele estiver velho (o build avisa), o artigo inteiro
  const metaPorChave = new Map<string, any>(
    ((d.articlesMeta?.articlesMeta || []) as any[]).map((m) => [`${m.nicheId}/${m.slug}`, m]),
  );
  const cartaoDoArtigo = (r: any) => metaPorChave.get(`${r.nicheId}/${r.slug}`) ?? r;
  for (const a of articles) {
    const route = `/artigos/${a.nicheId}/${a.slug}`;
    const c = a.content || {};
    const faq: Faq[] = (c.faq || []).map((f: any) => ({ q: f.question, a: f.answer }));
    const sections = [
      c.whatIs && { h2: "O que é", paragraphs: [c.whatIs] },
      // Seções de texto corrido (e as expansões juntadas em blog-articles.ts), na mesma ordem
      // da página React. Antes ficavam de fora e o HTML estático perdia a maior parte do texto.
      ...((c.sections || []) as { title: string; paragraphs: string[]; tabela?: { colunas: string[]; linhas: string[][] } }[])
        .filter((s) => s?.title && s.paragraphs?.length)
        .map((s) => ({
          h2: s.title,
          paragraphs: s.paragraphs,
          ...(s.tabela?.linhas?.length ? { table: { head: s.tabela.colunas, rows: s.tabela.linhas } } : {}),
        })),
      c.whenYouHaveRight?.length && { h2: c.titulos?.quando || "Quando esse direito existe", paragraphs: [], list: c.whenYouHaveRight },
      c.documents?.length && { h2: c.titulos?.documentos || "Documentos necessários", paragraphs: [], list: c.documents },
      c.deadlines && { h2: c.titulos?.prazos || "Prazos", paragraphs: [c.deadlines] },
    ].filter(Boolean) as Page["sections"];
    const niche = niches.find((n) => n.id === a.nicheId);
    // Mesmos relacionados da página React (por assunto em comum), também no HTML estático
    const relacionados: any[] = d.articles?.getRelatedArticles?.(a, 4) || [];
    // A página React mostra 3 relacionados (getRelatedArticles com o limite padrão)
    const relacionadosReact: any[] = d.articles?.getRelatedArticles?.(a) || [];
    // As mesmas perguntas que a página React mostra no fim do artigo (src/lib/perguntas-do-artigo.ts)
    const perguntasRel: any[] = d.perguntasDoArtigo?.perguntasDoArtigo?.(a, d.faqsMeta?.faqsMeta || []) || [];
    // O mesmo destino de triagem que a página React (BlogPost) mostra no artigo
    const triagemArt = d.triagemDoArtigo?.triagemDoArtigo?.(a.nicheId, a.slug) || null;
    // A mesma calculadora do assunto que a página React mostra (src/lib/calculadora-do-artigo.ts, item 129)
    const calcArt = d.calculadoraDoArtigo?.calculadoraDoArtigo?.(a.nicheId, a.slug) || null;
    pages.push({
      route,
      ogType: "article",
      dados: { article: a, related: relacionadosReact.map(cartaoDoArtigo) },
      title: a.metaTitle || a.title,
      description: a.metaDescription || a.excerpt,
      h1: a.title,
      intro: c.intro || a.excerpt,
      sections,
      faq,
      linkGroups: [
        { h2: "Perguntas relacionadas", links: perguntasRel.map((f) => ({ href: `/perguntas/${f.slug}`, label: f.question })) },
      ],
      links: [
        ...(triagemArt?.href ? [{ href: triagemArt.href, label: triagemArt.titulo }] : []),
        ...(calcArt ? [{ href: calcArt.href, label: calcArt.titulo }] : []),
        ...relacionados.map((r) => ({ href: `/artigos/${r.nicheId}/${r.slug}`, label: r.title })),
        { href: `/artigos/${a.nicheId}`, label: niche?.name || "Artigos" },
        { href: "/guias", label: "Guias jurídicos por área" },
      ],
      jsonLd: articleBundle({ route, title: a.title, description: a.metaDescription || a.excerpt, date: a.updatedAt }, faq, [
        home,
        { name: "Artigos", path: "/artigos" },
        { name: niche?.name || a.nicheId, path: `/artigos/${a.nicheId}` },
        { name: a.title, path: route },
      ]),
    });
  }

  const posts: any[] = d.posts?.blogPosts || [];
  for (const p of posts) {
    const route = `/blog/${p.slug}`;
    pages.push({
      route,
      ogType: "article",
      title: p.metaTitle || p.title,
      description: p.metaDescription || p.excerpt,
      h1: p.title,
      intro: p.excerpt,
      ...(/^\s*</.test(p.content || "") ? { html: postHtml(p.content) } : { sections: mdParagraphs(p.content) }),
      links: [{ href: "/blog", label: "Blog" }, { href: "/guias", label: "Guias jurídicos por área" }],
      jsonLd: articleBundle(
        { route, title: p.title, description: p.metaDescription || p.excerpt, date: p.updatedAt, published: p.publishedAt },
        [],
        [home, { name: "Blog", path: "/blog" }, { name: p.title, path: route }],
      ),
    });
  }

  const redirected: Set<string> = d.redirects?.redirectedPaths || new Set();
  const guideSlugs = new Set(guias.map((g) => g.slug));

  // Índices de artigos (/artigos e /artigos/<área>) e do blog
  const liveArticles = articles.filter((a) => !redirected.has(`/artigos/${a.nicheId}/${a.slug}`));
  if (liveArticles.length) {
    pages.push({
      route: "/artigos",
      title: `Artigos Jurídicos | ${BRAND}`,
      description:
        "Artigos sobre direito do trabalho e benefícios do INSS: direitos, prazos e documentos explicados em linguagem simples.",
      h1: "Artigos jurídicos",
      linkGroups: niches.map((n) => ({
        h2: n.name,
        links: liveArticles.filter((a) => a.nicheId === n.id).map((a) => ({ href: `/artigos/${a.nicheId}/${a.slug}`, label: a.title })),
      })),
      jsonLd: [breadcrumb([home, { name: "Artigos", path: "/artigos" }])],
    });
    for (const n of niches) {
      const list = liveArticles.filter((a) => a.nicheId === n.id);
      if (!list.length) continue;
      const route = `/artigos/${n.id}`;
      pages.push({
        route,
        title: `Artigos sobre ${n.name} | ${BRAND}`,
        description: `Leia artigos completos sobre ${n.name}. ${n.description}`,
        h1: `Artigos sobre ${n.name}`,
        intro: n.description,
        linkGroups: [{ h2: "Artigos", links: list.map((a) => ({ href: `/artigos/${a.nicheId}/${a.slug}`, label: a.title })) }],
        links: [{ href: "/artigos", label: "Todos os artigos" }, { href: "/guias", label: "Guias jurídicos por área" }],
        jsonLd: [breadcrumb([home, { name: "Artigos", path: "/artigos" }, { name: n.name, path: route }])],
      });
    }
  }
  const livePosts = posts.filter((p) => !redirected.has(`/blog/${p.slug}`));
  if (livePosts.length) {
    pages.push({
      route: "/blog",
      title: `Blog ${BRAND} | Artigos sobre Direito do Consumidor, Trânsito e Finanças`,
      description: "Artigos sobre direitos do consumidor, multas de trânsito, superendividamento e outros temas, em linguagem simples e com base na lei.",
      h1: `Blog ${BRAND}`,
      linkGroups: [{ h2: "Artigos do blog", links: livePosts.map((p) => ({ href: `/blog/${p.slug}`, label: p.title })) }],
      jsonLd: [breadcrumb([home, { name: "Blog", path: "/blog" }])],
    });
  }

  // Perguntas frequentes: uma página por pergunta + o índice por área
  const faqs: any[] = d.faqs?.programmaticFAQs || [];
  const areaLabels: Record<string, string> = d.faqs?.areaLabels || {};
  const faqPublished: string | undefined = d.faqs?.FAQS_PUBLICADAS_EM;
  const faqReviewed: string | undefined = d.faqs?.FAQS_REVISADAS_EM;
  const faqById = new Map(faqs.map((f) => [f.id, f]));
  const faqText = (s: string) => clean(String(s || "").replace(/^\s*(?:[-•]|\d+[.)])\s+/gm, ""));
  for (const f of faqs) {
    const route = `/perguntas/${f.slug}`;
    const description = f.metaDescription || faqText(f.answer).slice(0, 158);
    const seen = new Set<string>([f.slug]);
    const related = [
      ...(f.relatedQuestions || []).map((id: string) => faqById.get(id)).filter(Boolean),
      ...faqs.filter((o) => o.area === f.area && o.id !== f.id),
    ]
      .filter((o: any) => !seen.has(o.slug) && seen.add(o.slug))
      .slice(0, 6);
    // Os mesmos "Artigos relacionados" que a página React mostra (getRelatedArticlesForFAQ).
    const artigosRel: any[] = d.faqLinks?.getRelatedArticlesForFAQ ? d.faqLinks.getRelatedArticlesForFAQ(f) : [];
    pages.push({
      route,
      ogType: "article",
      // O mesmo título da página React (src/lib/seo/titulo-pergunta.ts, item 121 do SEO-LOOP).
      title: d.tituloPergunta?.tituloDaPergunta ? d.tituloPergunta.tituloDaPergunta(f.question) : `${f.question} | ${BRAND}`,
      description,
      h1: f.question,
      html: mdToHtml(f.answer),
      linkGroups: [
        { h2: "Perguntas relacionadas", links: related.map((o: any) => ({ href: `/perguntas/${o.slug}`, label: o.question })) },
        ...(artigosRel.length
          ? [{ h2: "Artigos relacionados", links: artigosRel.map((a: any) => ({ href: `/artigos/${a.nicheId}/${a.slug}`, label: a.title })) }]
          : []),
      ],
      links: [{ href: "/perguntas", label: "Todas as perguntas" }, { href: "/guias", label: "Guias jurídicos por área" }],
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [{ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: faqText(f.answer) } }],
        },
        articleLd({ route, title: f.question, description, date: f.updatedAt || faqReviewed, published: f.publishedAt || faqPublished }),
        breadcrumb([home, { name: "Perguntas Frequentes", path: "/perguntas" }, { name: f.question, path: route }]),
      ],
    });
  }
  if (faqs.length) {
    const areas = [...new Set(faqs.map((f) => f.area))];
    pages.push({
      route: "/perguntas",
      title: `Perguntas frequentes sobre trabalho e INSS | ${BRAND}`,
      description:
        "Dúvidas sobre trabalho e INSS respondidas em linguagem simples, com a base legal.",
      h1: "Perguntas frequentes sobre trabalho e INSS",
      linkGroups: areas.map((a) => ({
        h2: areaLabels[a] || a,
        links: faqs.filter((f) => f.area === a).map((f) => ({ href: `/perguntas/${f.slug}`, label: f.question })),
      })),
      jsonLd: [breadcrumb([home, { name: "Perguntas Frequentes", path: "/perguntas" }])],
    });
  }

  // Cidades da Bahia (/advogado/<cidade>) e a página da Bahia
  const allCities: any[] = d.cities?.brazilianCities || [];
  const isIndexable: (slug: string) => boolean = d.cities?.isCityIndexable || (() => false);
  const indexedCities = allCities.filter((c) => isIndexable(c.slug));
  const cityMeta = d.cityPage?.cityPageMeta;
  const cityFaqOf = d.cityPage?.cityFaq;
  if (cityMeta && cityFaqOf) {
    for (const c of indexedCities) {
      const route = `/advogado/${c.slug}`;
      const meta = cityMeta(c);
      const faq: Faq[] = cityFaqOf(c);
      const isBA = c.stateCode === "BA";
      pages.push({
        route,
        title: meta.title,
        description: meta.description,
        h1: `Advogado em ${c.name}: trabalhista e INSS, atendimento online`,
        intro: meta.intro,
        sections: [
          { h2: `Advocacia em ${c.name}`, paragraphs: [c.localContext].filter(Boolean) },
          { h2: "Onde os processos tramitam", paragraphs: [c.courtInfo].filter(Boolean) },
          { h2: "Destaques da região", paragraphs: [], list: c.highlights || [] },
        ],
        faq,
        linkGroups: [
          {
            h2: `Atendimento por área em ${c.name}`,
            links: localRoutes
              .filter((r) => r.citySlug === c.slug)
              .map((r) => ({ href: `/advogado-${r.key}`, label: localPages[r.key]?.h1 || `Advogado ${r.nicheSlug} em ${c.name}` })),
          },
        ],
        links: [
          ...(isBA ? [{ href: "/advogado-bahia", label: "Advogado na Bahia: todas as cidades" }] : []),
          { href: "/guias", label: "Guias jurídicos por área" },
        ],
        jsonLd: [
          {
            "@context": "https://schema.org",
            ...org,
            "@id": `${abs(route)}#legalservice`,
            description: meta.description,
            areaServed: { "@type": "City", name: c.name },
          },
          faqLd(faq),
          breadcrumb([home, ...(isBA ? [{ name: "Bahia", path: "/advogado-bahia" }] : []), { name: `Advogado em ${c.name}`, path: route }]),
        ],
      });
    }
  }
  const bahiaCities = indexedCities.filter((c) => c.stateCode === "BA");
  // Texto da página em src/data/bahia-pagina.ts, o mesmo que a página mostra (item 159, 29/12/2026).
  // Até aqui o HTML pronto listava as 6 áreas e a descrição falava em consumidor; a página mostra só trabalho e INSS.
  const bp = d.bahiaPagina;
  if (bahiaCities.length && !bp?.BAHIA_AREAS) console.warn("[static-seo] aviso: src/data/bahia-pagina.ts não carregou; /advogado-bahia fica sem HTML estático.");
  if (bahiaCities.length && bp?.BAHIA_AREAS) {
    const perguntasBahia: any[] = bp.perguntasDaBahia((d.faqs?.programmaticFAQs || []) as any[]);
    const htmlBahia = [
      `<h2>${esc(bp.BAHIA_CIDADES.titulo)}</h2>`,
      `<p>${esc(bp.BAHIA_CIDADES.texto)}</p>`,
      `<ul>${bahiaCities.map((c) => `<li><a href="/advogado/${esc(c.slug)}">Advogado em ${esc(c.name)}</a></li>`).join("")}</ul>`,
      `<h2>${esc(bp.BAHIA_AREAS.titulo)}</h2>`,
      `<p>${esc(bp.BAHIA_AREAS.texto)}</p>`,
      `<ul>${(bp.BAHIA_AREAS.areas as any[]).map((a) => `<li><a href="/advogado-${esc(a.id)}">Advogado ${esc(a.name)}</a>: ${esc(a.text)}</li>`).join("")}</ul>`,
      `<h2>${esc(bp.BAHIA_INFO.titulo)}</h2>`,
      ...(bp.BAHIA_INFO.itens as any[]).map(
        (i) =>
          `<h3>${esc(i.titulo)}</h3>` +
          (i.nome ? `<p>Nome: ${esc(i.nome)}</p>` : "") +
          `<p>Site oficial: <a href="${esc(i.site.href)}">${esc(i.site.texto)}</a></p>` +
          (i.nota ? `<p>${esc(i.nota)}</p>` : ""),
      ),
      ...(perguntasBahia.length
        ? [
            `<h2>${esc(bp.BAHIA_PERGUNTAS.titulo)}</h2>`,
            `<p>${esc(bp.BAHIA_PERGUNTAS.texto)}</p>`,
            `<ul>${perguntasBahia.map((f) => `<li><a href="/perguntas/${esc(f.slug)}">${esc(f.question)}</a></li>`).join("")}<li><a href="/perguntas">Ver todas as perguntas</a></li></ul>`,
          ]
        : []),
      `<h2>${esc(bp.BAHIA_FECHO.titulo)}</h2>`,
      `<p>${esc(bp.BAHIA_FECHO.texto)}</p>`,
    ].join("\n");
    pages.push({
      route: "/advogado-bahia",
      title: bp.BAHIA_TITULO,
      description: bp.BAHIA_DESCRICAO,
      h1: "Advogado Online na Bahia",
      intro: bp.BAHIA_INTRO,
      html: htmlBahia,
      jsonLd: [
        {
          "@context": "https://schema.org",
          ...org,
          "@id": `${abs("/advogado-bahia")}#legalservice`,
          areaServed: { "@type": "State", name: "Bahia" },
        },
        breadcrumb([home, { name: "Advogado Bahia", path: "/advogado-bahia" }]),
      ],
    });
  }

  // Artigos de consumidor por cidade (só Bahia: os de fora ficam noindex e sem HTML próprio)
  const localArticles: any[] = (d.localArticles?.localSEOArticles || []).filter((a: any) => a.stateCode === "BA");
  const localBySlug = new Map(localArticles.map((a) => [a.slug, a]));
  for (const a of localArticles) {
    const route = `/artigos/consumidor/${a.slug}`;
    const c = a.content || {};
    const faq: Faq[] = (c.faqs || []).map((f: any) => ({ q: f.question, a: f.answer }));
    const consumerKey = `consumidor-${a.citySlug}`;
    pages.push({
      route,
      ogType: "article",
      title: a.metaTitle || a.title,
      description: a.metaDescription || a.excerpt,
      h1: a.title,
      intro: c.intro,
      sections: [
        { h2: `Em resumo: ${a.problemLabel} em ${a.cityName}`, paragraphs: [], list: (c.statistics || []).map((s: any) => `${s.value}: ${s.label}`) },
        { h2: `Contexto local: ${a.cityName}`, paragraphs: [c.localContext].filter(Boolean) },
        { h2: "O que fazer: passo a passo", paragraphs: [], list: (c.steps || []).map((s: any) => `${s.title}: ${s.description}`) },
        {
          h2: `Informações úteis em ${a.cityName}`,
          paragraphs: [c.localInfo?.procon, c.localInfo?.tribunal, c.localInfo?.additionalInfo].filter(Boolean),
        },
      ],
      faq,
      linkGroups: [
        {
          h2: "Artigos relacionados",
          links: (a.relatedArticles || [])
            .map((s: string) => localBySlug.get(s))
            .filter(Boolean)
            .map((o: any) => ({ href: `/artigos/consumidor/${o.slug}`, label: o.title })),
        },
      ],
      links: [
        ...(localPages[consumerKey] ? [{ href: `/advogado-${consumerKey}`, label: localPages[consumerKey].h1 }] : []),
        { href: "/advogado-consumidor", label: "Advogado do consumidor" },
        ...(isIndexable(a.citySlug) ? [{ href: `/advogado/${a.citySlug}`, label: `Advogado em ${a.cityName}` }] : []),
      ],
      jsonLd: articleBundle({ route, title: a.title, description: a.metaDescription || a.excerpt, date: a.updatedAt }, faq, [
        home,
        { name: "Artigos", path: "/artigos" },
        { name: "Consumidor", path: "/artigos/consumidor" },
        { name: a.title, path: route },
      ]),
    });
  }

  // Calculadoras ativas (as de calculator-config.ts) com a descrição, itens e perguntas de calculator-schemas.ts
  const calcInfo: Record<string, any> = d.calcInfo?.calculatorInfo || {};
  const calcSchemas: any[] = Object.values(d.calcSchemas?.calculatorSchemas || {});
  const calcRoutes = Object.values(calcInfo).map((c: any) => c.url as string);
  // "Conteúdo relacionado" como no RelatedContent da página: 2 artigos e 3 perguntas da área.
  const calcRedirected: Set<string> = d.redirects?.redirectedPaths || new Set();
  const calcNoindex: ReadonlySet<string> = d.noindex?.NOINDEX_PATHS || new Set();
  const calcArticles: any[] = ((d.articles?.blogArticles || []) as any[]).filter((a) => !calcRedirected.has(`/artigos/${a.nicheId}/${a.slug}`));
  const calcFaqs: any[] = (d.faqs?.programmaticFAQs || []) as any[];
  for (const route of calcRoutes) {
    const info = Object.values(calcInfo).find((c: any) => c.url === route) as any;
    const s = calcSchemas.find((x) => x.url === abs(route));
    if (!s) continue;
    const faq: Faq[] = (s.faqs || []).map((f: any) => ({ q: f.question, a: f.answer }));
    const area = s.category || info?.area;
    pages.push({
      route,
      // Mesmo título da página React: tituloDaCalculadora em src/data/calculator-schemas.ts (item 123 do SEO-LOOP).
      title: d.calcSchemas?.tituloDaCalculadora
        ? d.calcSchemas.tituloDaCalculadora(s)
        : `${s.name} | ${BRAND}`.length > 60 ? `${s.name} | Riccio` : `${s.name} | ${BRAND}`,
      description: s.description,
      h1: s.name,
      intro: s.description,
      sections: [{ h2: "O que a calculadora considera", paragraphs: [], list: s.features || [] }],
      faq,
      linkGroups: [
        {
          h2: "Conteúdo relacionado",
          links: [
            ...calcArticles.filter((a) => a.nicheId === area).slice(0, 2).map((a) => ({ href: `/artigos/${a.nicheId}/${a.slug}`, label: a.title })),
            ...calcFaqs
              .filter((f) => f.area === area && !calcNoindex.has(`/perguntas/${f.slug}`))
              .slice(0, 3)
              .map((f) => ({ href: `/perguntas/${f.slug}`, label: f.question })),
          ],
        },
      ],
      links: [
        ...(guideSlugs.has(area) ? [{ href: `/guia/${area}`, label: "Guia completo da área" }] : []),
        { href: "/calculadoras", label: "Todas as calculadoras" },
      ],
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: s.name,
          url: abs(route),
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any",
          inLanguage: "pt-BR",
          offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
        },
        ...(faq.length ? [faqLd(faq)] : []),
        breadcrumb([home, { name: "Calculadoras", path: "/calculadoras" }, { name: s.name, path: route }]),
      ],
    });
  }
  if (calcRoutes.length) {
    // Mesmo conteúdo da página React, lido de src/data/calculadoras-indice.ts (item 154 do SEO-LOOP). Até 29/12/2026
    // o HTML pronto tinha só os nomes das calculadoras (72 palavras), sem a introdução, a descrição de cada uma, o
    // contato e as perguntas que a página mostra.
    const ci = d.calcIndice;
    const indice: { href: string; title: string; description: string; features: string[] }[] = ci?.CALCULADORAS_INDICE || [];
    if (indice.length) {
      const hrefs = indice.map((c) => c.href);
      const faltam = calcRoutes.filter((r) => !hrefs.includes(r));
      const sobram = hrefs.filter((h) => !calcRoutes.includes(h));
      if (faltam.length || sobram.length)
        console.warn(
          `[static-seo] AVISO: a lista de /calculadoras (src/data/calculadoras-indice.ts) difere de calculator-config.ts. ` +
            `Faltam: ${faltam.join(", ") || "nenhuma"}. Sobram: ${sobram.join(", ") || "nenhuma"}.`,
        );
    }
    pages.push({
      route: "/calculadoras",
      title: ci?.CALCULADORAS_TITULO || "Calculadoras de Direitos | Rescisão, FGTS, INSS e outras",
      description:
        ci?.CALCULADORAS_DESCRICAO ||
        "Calculadoras de rescisão, horas extras, FGTS, seguro-desemprego, pensão, aposentadoria e outras, com os valores do ano e a regra da lei.",
      h1: "Calculadoras de direitos",
      intro: ci?.CALCULADORAS_INTRO,
      html: indice.length
        ? indice
            .map(
              (c) =>
                `<h2><a href="${esc(c.href)}">${esc(c.title)}</a></h2>\n<p>${esc(c.description)}</p>\n` +
                `<ul>${c.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>`,
            )
            .join("\n")
        : undefined,
      sections: ci?.CALCULADORAS_CONTATO ? [{ h2: ci.CALCULADORAS_CONTATO.titulo, paragraphs: [ci.CALCULADORAS_CONTATO.texto] }] : [],
      faq: ((ci?.PERGUNTAS_CALCULADORAS || []) as { pergunta: string; resposta: string }[]).map((p) => ({ q: p.pergunta, a: p.resposta })),
      // Sem o índice (arquivo não carregou), volta à lista de links de antes.
      linkGroups: indice.length
        ? []
        : [
            {
              h2: "Calculadoras",
              links: Object.values(calcInfo).map((c: any) => ({ href: c.url, label: calcSchemas.find((x) => x.url === abs(c.url))?.name || c.title })),
            },
          ],
      jsonLd: [
        ...(ci?.listaDeCalculadorasLd ? [ci.listaDeCalculadorasLd()] : []),
        breadcrumb([home, { name: "Calculadoras", path: "/calculadoras" }]),
      ],
    });
  }

  // ProfilePage da página do advogado (a mesma com o texto completo e no caminho antigo, só com as perguntas).
  const perfilDoAutorLd = (name: string, description: string) => ({
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": abs(AUTHOR_ROUTE),
    url: abs(AUTHOR_ROUTE),
    name,
    inLanguage: "pt-BR",
    mainEntity: {
      ...AUTHOR_PERSON,
      description,
      worksFor: { "@type": "LegalService", "@id": `${SITE}/#legalservice`, name: BRAND, url: `${SITE}/` },
    },
  });

  // Página do advogado com tudo o que a página mostra, lido de src/data/autor-pagina.ts (item 157 do SEO-LOOP).
  // Até 29/12/2026 o HTML pronto saía pelo caminho dos componentes abaixo: só a introdução e as perguntas (190
  // palavras). Título, descrição e h1 continuam lidos do componente. Sem o arquivo de dados, volta ao caminho antigo.
  {
    const ap = d.autorPagina;
    const info = extractComponentPage(d.componentSources?.[AUTHOR_ROUTE] || "");
    if (ap?.AUTOR_APRESENTACAO && info) {
      const faq: Faq[] = ((ap.AUTOR_PERGUNTAS || []) as { question: string; answer: string }[]).map((p) => ({ q: p.question, a: p.answer }));
      const lista = (itens: string[], tag: "ul" | "ol" = "ul") => `<${tag}>${itens.map((i) => `<li>${i}</li>`).join("")}</${tag}>`;
      pages.push({
        route: AUTHOR_ROUTE,
        title: info.title,
        description: info.description,
        h1: info.h1,
        intro: ap.AUTOR_LINHA,
        html: [
          `<p>${esc(ap.AUTOR_APRESENTACAO)}</p>`,
          `<p><a href="${esc(ap.AUTOR_CNA.href)}">${esc(ap.AUTOR_CNA.label)}</a></p>`,
          `<h2>Como funciona o atendimento</h2>`,
          `<p>${esc(ap.AUTOR_ATENDIMENTO)}</p>`,
          lista((ap.AUTOR_PASSOS as string[]).map(esc), "ol"),
          `<h2>Áreas de atuação</h2>`,
          lista((ap.AUTOR_AREAS as { href: string; nome: string; texto: string }[]).map((a) => `<a href="${esc(a.href)}">${esc(a.nome)}</a>: ${esc(a.texto)}`)),
          `<h2>Sobre os textos do site</h2>`,
          `<p>${esc(ap.AUTOR_SOBRE_TEXTOS)}</p>`,
          lista((ap.AUTOR_LINKS_DO_SITE as { href: string; label: string }[]).map((l) => `<a href="${esc(l.href)}">${esc(l.label)}</a>`)),
        ].join("\n"),
        faq,
        jsonLd: [perfilDoAutorLd(info.title, info.description), ...(faq.length ? [faqLd(faq)] : []), breadcrumb([home, { name: info.h1, path: AUTHOR_ROUTE }])],
      });
    }
  }

  // Páginas com o texto dentro do componente (lido do arquivo no build)
  const builtRoutes = new Set(pages.map((p) => p.route));
  for (const c of COMPONENT_PAGES) {
    if (builtRoutes.has(c.route)) continue;
    const info = extractComponentPage(d.componentSources?.[c.route] || "");
    if (!info) {
      console.warn(`[static-seo] aviso: ${c.route} sem título/descrição legíveis em ${c.file}; fica sem HTML estático.`);
      continue;
    }
    const isService = c.area !== "institucional" && c.area !== "calc";
    let corpo: string | undefined;
    if (TEXTO_DO_COMPONENTE.has(c.route)) {
      const t = textoDoComponente(d.componentSources?.[c.route] || "");
      if (t.problemas.length) {
        console.warn(`[static-seo] aviso: ${c.route} não deu para converter o texto de ${c.file} (${t.problemas.slice(0, 3).join("; ")}); fica só a descrição.`);
      } else {
        corpo = t.html;
      }
    }
    pages.push({
      route: c.route,
      title: info.title,
      description: info.description,
      h1: info.h1,
      // com o texto inteiro da página, a descrição não entra como parágrafo (não aparece assim na página)
      intro: corpo ? undefined : info.intro !== info.h1 ? info.intro : undefined,
      html: corpo,
      sections: info.rights.length ? [{ h2: info.rightsTitle, paragraphs: [], list: info.rights }] : undefined,
      faq: info.faq,
      // "Leia também" dos guias de precatório, o mesmo bloco que a página React mostra depois das perguntas (item 165)
      linkGroups: ((d.leiaTambem?.LEIA_TAMBEM_PRECATORIO || []) as { href: string }[]).some((l) => l.href === c.route)
        ? [{ h2: "Leia também", links: d.leiaTambem.leiaTambemPrecatorio(c.route) }]
        : undefined,
      links: AREA_LINKS[c.area] || [],
      robots: info.noindex ? "noindex, follow" : undefined,
      jsonLd: [
        ...(isService
          ? [{ "@context": "https://schema.org", ...org, "@id": `${abs(c.route)}#legalservice`, description: info.description, areaServed: { "@type": "State", name: "Bahia" } }]
          : []),
        ...(c.route === AUTHOR_ROUTE ? [perfilDoAutorLd(info.title, info.description)] : []),
        ...(info.faq.length ? [faqLd(info.faq)] : []),
        breadcrumb([home, { name: info.h1, path: c.route }]),
      ],
    });
  }

  return pages.filter((p) => p.title && p.h1);
}

/** Endereços que só redirecionam (artigos fundidos + rotas antigas): HTML mínimo com canonical e refresh. */
function buildRedirects(d: Awaited<ReturnType<typeof loadData>>): { from: string; to: string }[] {
  const list: { from: string; to: string }[] = [
    ...(d.redirects?.articleRedirects || []),
    ...(d.routeRedirects?.routeRedirects || []),
  ];
  // O bloco "Artigos Relacionados" das calculadoras apontou até 08/11/2026 para /blog/<slug> de artigos que
  // ficam em /artigos/<área>/<slug>; o Google já achou alguns desses endereços (ex.: /blog/atraso-cancelamento-voo-direitos).
  const postSlugs = new Set((d.posts?.blogPosts || []).map((p: any) => p.slug));
  const finalOf = new Map(list.map((r) => [r.from, r.to]));
  for (const a of (d.articles?.blogArticles || []) as any[]) {
    if (!a?.slug || !a?.nicheId || postSlugs.has(a.slug)) continue;
    const route = `/artigos/${a.nicheId}/${a.slug}`;
    list.push({ from: `/blog/${a.slug}`, to: finalOf.get(route) || route });
  }
  const seen = new Set<string>();
  return list.filter((r) => r.from && r.to && r.from !== r.to && r.from !== "/" && !seen.has(r.from) && !!seen.add(r.from));
}

function renderRedirect(r: { from: string; to: string }): string {
  const to = abs(r.to);
  return [
    `<!doctype html>`,
    `<html lang="pt-BR">`,
    `<head>`,
    `<meta charset="utf-8" />`,
    `<title>Página movida | ${esc(BRAND)}</title>`,
    `<link rel="canonical" href="${esc(to)}" />`,
    `<meta http-equiv="refresh" content="0; url=${esc(r.to)}" />`,
    `</head>`,
    `<body><p>Esta página mudou de endereço: <a href="${esc(r.to)}">${esc(to)}</a></p></body>`,
    `</html>`,
  ].join("\n");
}

export default function staticSeo(): Plugin {
  let config: ResolvedConfig;
  return {
    name: "static-seo",
    apply: "build",
    configResolved(c) {
      config = c;
    },
    async closeBundle() {
      if (config.build.ssr) return;
      const outDir = path.resolve(config.root, config.build.outDir);
      const indexPath = path.join(outDir, "index.html");
      if (!fs.existsSync(indexPath)) return;
      try {
        const base = fs.readFileSync(indexPath, "utf8");
        const unent = (s: string) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
        const baseTitle = unent(base.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() || BRAND);
        const baseDesc = unent(base.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || "");
        const data = await loadData(config.root);
        const pages = buildPages(data, baseTitle, baseDesc);
        // Índice leve dos artigos (src/data/blog-articles-meta.ts, gerado por scripts/generate-sitemap.ts):
        // avisa se ficou para trás dos artigos (as calculadoras mostrariam título ou link velho).
        {
          const full: any[] = data.articles?.blogArticles || [];
          const lite: any[] = data.articlesMeta?.articlesMeta || [];
          const key = (a: any) => `${a.nicheId}/${a.slug}|${a.title}|${a.updatedAt}`;
          const liteKeys = new Set(lite.map(key));
          const stale = full.filter((a) => !liteKeys.has(key(a)));
          const faqFull: any[] = data.faqs?.programmaticFAQs || [];
          const faqLite = new Set(((data.faqsMeta?.faqsMeta || []) as any[]).map((f) => `${f.slug}|${f.question}|${f.area}`));
          const faqStale = faqFull.filter((f) => !faqLite.has(`${f.slug}|${f.question}|${f.area}`));
          if (faqStale.length || faqLite.size !== faqFull.length) {
            console.warn(`[static-seo] AVISO: src/data/faqs-meta.ts desatualizado (${faqStale.length} pergunta(s) diferentes). Rode: npx tsx scripts/generate-sitemap.ts`);
          }
          if (stale.length || lite.length !== full.length) {
            console.warn(
              `[static-seo] AVISO: src/data/blog-articles-meta.ts desatualizado (${stale.length} artigo(s) diferentes, ${lite.length} no índice e ${full.length} nos dados). ` +
                `Rode: npx tsx scripts/generate-sitemap.ts`,
            );
          }
        }
        // Páginas fora do foco e com pouco texto (src/data/noindex-paths.ts): noindex, follow
        const noindexPaths: ReadonlySet<string> = data.noindex?.NOINDEX_PATHS || new Set();
        for (const p of pages) if (noindexPaths.has(p.route)) p.robots = "noindex, follow";
        let n = 0;
        for (const p of pages) {
          try {
            const file = p.route === "/" ? indexPath : path.join(outDir, p.route.replace(/^\//, ""), "index.html");
            fs.mkdirSync(path.dirname(file), { recursive: true });
            fs.writeFileSync(file, renderHtml(base, p), "utf8");
            n++;
          } catch (e) {
            console.warn(`[static-seo] aviso: falhou ${p.route}:`, (e as Error)?.message);
          }
        }
        const built = new Set(pages.map((p) => p.route));
        let nr = 0;
        for (const r of buildRedirects(data)) {
          if (built.has(r.from)) continue; // nunca sobrescreve uma página de verdade
          try {
            const file = path.join(outDir, r.from.replace(/^\//, ""), "index.html");
            fs.mkdirSync(path.dirname(file), { recursive: true });
            fs.writeFileSync(file, renderRedirect(r), "utf8");
            nr++;
          } catch (e) {
            console.warn(`[static-seo] aviso: falhou redirecionamento ${r.from}:`, (e as Error)?.message);
          }
        }
        console.log(`[static-seo] ${n} páginas HTML geradas, ${nr} redirecionamentos.`);
      } catch (e) {
        console.warn("[static-seo] aviso: geração estática falhou, build segue com SPA puro.", e);
      }
    },
  };
}
