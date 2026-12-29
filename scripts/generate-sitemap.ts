/**
 * Script para gerar sitemap.xml automaticamente
 * Inclui TODAS as páginas dinâmicas do projeto:
 * - Páginas estáticas
 * - Calculadoras
 * - Landing pages de nicho
 * - Landing pages de cidades
 * - Landing pages cidade + nicho
 * - Artigos do blog
 * - FAQs programáticas
 * - Artigos SEO local
 * - Consumer landing pages
 * - Hub pages regionais
 * 
 * Para executar: npx tsx scripts/generate-sitemap.ts
 */

import { programmaticFAQs } from '../src/data/programmatic-faqs';
import { blogArticles } from '../src/data/blog-articles';
import { blogPosts } from '../src/data/blog-posts';
import { brazilianCities, isCityIndexable } from '../src/data/cities';
import { legalNiches } from '../src/data/legal-niches';
import { localSEOArticles, isIndexableLocalSEOArticle } from '../src/data/local-seo-articles';
import { NOINDEX_PATHS } from '../src/data/noindex-paths';
import { redirectedPaths } from '../src/data/article-redirects';
import { getArticleReadingTime } from '../src/utils/reading-time';
import * as fs from 'fs';
import * as path from 'path';
import { pathToFileURL } from 'url';

const BASE_URL = 'https://riccioadvocacia.online';
const TODAY = new Date().toISOString().split('T')[0];
// lastmod só quando a data é real (updatedAt/publishedAt do conteúdo). Sem data conhecida, omitimos a tag
// em vez de mentir "hoje" para o Google. Páginas estáticas: sem lastmod.
const UNKNOWN = '';
function realDate(...cands: (string | undefined | null)[]): string {
  for (const c of cands) {
    if (c && /^\d{4}-\d{2}-\d{2}/.test(c)) return c.slice(0, 10);
  }
  return UNKNOWN;
}


interface SitemapURL {
  loc: string;
  lastmod: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
}

// ============================================
// STATIC PAGES
// ============================================
const staticPages: SitemapURL[] = [
  { loc: '/', lastmod: UNKNOWN, changefreq: 'weekly', priority: 1.0 },
  { loc: '/criminal', lastmod: UNKNOWN, changefreq: 'weekly', priority: 0.95 },
  { loc: '/advogado-trabalhista-online', lastmod: UNKNOWN, changefreq: 'weekly', priority: 0.95 },
  { loc: '/trabalhista/demissao-verbas-rescisorias', lastmod: '2026-12-14', changefreq: 'monthly', priority: 0.9 },
  { loc: '/trabalhista/sem-carteira-assinada', lastmod: '2026-12-14', changefreq: 'monthly', priority: 0.9 },
  { loc: '/prev', lastmod: UNKNOWN, changefreq: 'weekly', priority: 0.95 },
  { loc: '/prev/aposentadorias', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.85 },
  { loc: '/prev/aposentadoria-por-idade', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.85 },
  { loc: '/prev/auxilio-doenca', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.85 },
  { loc: '/prev/invalidez', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.85 },
  { loc: '/prev/bpc-loas', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.85 },
  { loc: '/prev/salario-maternidade', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.85 },
  { loc: '/prev/sobre', lastmod: UNKNOWN, changefreq: 'yearly', priority: 0.5 },
  { loc: '/prev/contato', lastmod: UNKNOWN, changefreq: 'yearly', priority: 0.5 },
  { loc: '/artigos', lastmod: UNKNOWN, changefreq: 'weekly', priority: 0.8 },
  { loc: '/blog', lastmod: UNKNOWN, changefreq: 'weekly', priority: 0.8 },
  { loc: '/perguntas', lastmod: UNKNOWN, changefreq: 'weekly', priority: 0.7 },
  { loc: '/calculadoras', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.7 },
  { loc: '/como-conferir-precatorio-de-familiar-falecido', lastmod: '2026-12-11', changefreq: 'monthly', priority: 0.7 },
  { loc: '/vender-precatorio-o-que-saber-antes', lastmod: '2026-12-13', changefreq: 'monthly', priority: 0.7 },
  { loc: '/privacidade', lastmod: UNKNOWN, changefreq: 'yearly', priority: 0.2 },
  { loc: '/termos-de-uso', lastmod: UNKNOWN, changefreq: 'yearly', priority: 0.2 },
  { loc: '/advogado-bahia', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.8 },
  { loc: '/advogado-gilberto-riccio', lastmod: '2026-11-07', changefreq: 'monthly', priority: 0.7 },
  // Página de entrada que recebe visitas do Google (9 em 90 dias até 08/11/2026); estava fora do mapa.
  { loc: '/riccioadvocacia', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.8 },
];

// Só as cidades onde o escritório atende de fato; o resto fica fora do sitemap.
const LOCAL_CITIES = ['salvador', 'camacari', 'lauro-de-freitas', 'feira-de-santana', 'vitoria-da-conquista', 'ilheus', 'itabuna', 'juazeiro', 'porto-seguro', 'barreiras'];

// ============================================
// CALCULATORS
// ============================================
const calculators: SitemapURL[] = [
  { loc: '/calculadora-trabalhista', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.85 },
  { loc: '/calculadora-horas-extras', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.85 },
  { loc: '/calculadora-insalubridade', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.8 },
  { loc: '/calculadora-seguro-desemprego', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.85 },
  { loc: '/calculadora-fgts', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.85 },
  { loc: '/calculadora-pensao', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.85 },
  { loc: '/calculadora-partilha-bens', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.8 },
  { loc: '/calculadora-aposentadoria', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.85 },
  { loc: '/calculadora-auxilio-doenca', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.8 },
  { loc: '/calculadora-bpc-loas', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.8 },
  { loc: '/calculadora-pensao-morte', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.8 },
  { loc: '/calculadora-atualizacao-divida', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.8 },
  { loc: '/calculadora-aluguel-atrasado', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.8 },
  // Consumer Calculators
  { loc: '/calculadora-devolucao-dobro', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.8 },
];

// ============================================
// CONSUMER PROBLEM LANDING PAGES
// ============================================
const consumerLandingPages: SitemapURL[] = [
  { loc: '/advogado-problemas-voo', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.8 },
  { loc: '/advogado-negativacao-indevida', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.8 },
  { loc: '/advogado-plano-saude-cobertura-negada', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.8 },
  { loc: '/advogado-cobranca-indevida', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.8 },
  { loc: '/advogado-produto-defeituoso', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.8 },
  { loc: '/fraude-bancaria', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.8 },
  { loc: '/advogado-cartao-consignado', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.8 },
  { loc: '/liminar-cirurgia-negada', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.8 },
  { loc: '/liminar-cirurgia-bariatrica', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.75 },
  { loc: '/liminar-tratamento-cancer', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.75 },
  { loc: '/liminar-cirurgia-ortopedica', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.75 },
  { loc: '/liminar-cirurgia-cardiaca', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.75 },
  { loc: '/liminar-neurocirurgia', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.75 },
  { loc: '/liminar-cirurgia-olhos', lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.75 },
];

// ============================================
// NICHE LANDING PAGES
// ============================================
function generateNicheUrls(): SitemapURL[] {
  return legalNiches.map(niche => ({
    loc: `/advogado-${niche.id === 'penal' ? 'criminal' : niche.id}`,
    lastmod: UNKNOWN,
    changefreq: 'weekly' as const,
    priority: 0.95,
  }));
}

// ============================================
// CITY LANDING PAGES
// ============================================
function generateCityUrls(): SitemapURL[] {
  // Todas as cidades indexáveis (as mesmas que a página marca sem noindex), não só as 10 com página por área
  return brazilianCities.filter(c => isCityIndexable(c.slug)).map(city => ({
    loc: `/advogado/${city.slug}`,
    lastmod: UNKNOWN,
    changefreq: 'weekly' as const,
    priority: 0.85,
  }));
}

// ============================================
// CITY + NICHE LANDING PAGES (Combinações)
// ============================================
function generateCityNicheUrls(): SitemapURL[] {
  // Só as páginas com rota explícita no App.tsx: o padrão /advogado-:nicho-:cidade não casa no React Router v6.
  // Salvador/Camaçari/Lauro ganham também a área de consumidor; as demais cidades cobrem só as 4 áreas principais.
  const coreCities = ['salvador', 'camacari', 'lauro-de-freitas'];
  const extendedCities = [
    'feira-de-santana',
    'vitoria-da-conquista',
    'ilheus',
    'itabuna',
    'juazeiro',
    'porto-seguro',
    'barreiras',
  ];
  const coreNiches = ['criminal', 'previdenciario', 'trabalhista', 'familia'];
  const urls: SitemapURL[] = [];
  for (const n of coreNiches) {
    for (const c of coreCities) {
      urls.push({ loc: `/advogado-${n}-${c}`, lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.95 });
    }
    for (const c of extendedCities) {
      urls.push({ loc: `/advogado-${n}-${c}`, lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.95 });
    }
  }
  // Consumidor existe só nas 3 cidades principais por enquanto.
  for (const c of coreCities) {
    urls.push({ loc: `/advogado-consumidor-${c}`, lastmod: UNKNOWN, changefreq: 'monthly', priority: 0.95 });
  }
  return urls;
}

// ============================================
// BLOG ARTICLES
// ============================================
function generateArticleUrls(): SitemapURL[] {
  // Artigos fundidos viram redirect: nunca entram no sitemap.
  return blogArticles.filter(a => !redirectedPaths.has(`/artigos/${a.nicheId}/${a.slug}`)).map(article => ({
    loc: `/artigos/${article.nicheId}/${article.slug}`,
    lastmod: realDate(article.updatedAt, (article as { publishedAt?: string }).publishedAt),
    changefreq: 'monthly' as const,
    priority: 0.7,
  }));
}

// ============================================
// PROGRAMMATIC FAQs
// ============================================
function generateFAQUrls(): SitemapURL[] {
  return programmaticFAQs.map(faq => ({
    loc: `/perguntas/${faq.slug}`,
    // Pergunta revisada sozinha (updatedAt) leva a data; as demais seguem sem lastmod
    lastmod: faq.updatedAt ?? UNKNOWN,
    changefreq: 'monthly' as const,
    priority: 0.65,
  }));
}

// ============================================
// LOCAL SEO ARTICLES
// ============================================
function generateLocalSEOArticleUrls(): SitemapURL[] {
  // Fora da Bahia: noindex,follow na página e fora do sitemap.
  return localSEOArticles.filter(isIndexableLocalSEOArticle).map(article => ({
    loc: `/artigos/consumidor/${article.slug}`,
    lastmod: realDate(article.updatedAt, (article as { publishedAt?: string }).publishedAt),
    changefreq: 'monthly' as const,
    priority: 0.8,
  }));
}

// ============================================
// CITY CONSUMER LANDING PAGES
// ============================================
function generateCityConsumerUrls(): SitemapURL[] {
  // Generate consumer-specific city landing pages
  return LOCAL_CITIES.map(city => ({
    loc: `/advogado-consumidor-${city}`,
    lastmod: UNKNOWN,
    changefreq: 'weekly' as const,
    priority: 0.8,
  }));
}

// ============================================
// NEW BLOG POSTS (blog-posts.ts)
// ============================================
function generateBlogPostUrls(): SitemapURL[] {
  return blogPosts.filter(p => !redirectedPaths.has(`/blog/${p.slug}`)).map(post => ({
    loc: `/blog/${post.slug}`,
    lastmod: realDate(post.updatedAt, (post as { publishedAt?: string }).publishedAt),
    changefreq: 'weekly' as const,
    priority: 0.8,
  }));
}

// ============================================
// CATEGORY PAGES
// ============================================
function generateCategoryUrls(): SitemapURL[] {
  const categories = ['trabalhista', 'familia', 'previdenciario', 'civil', 'consumidor', 'penal'];
  const urls: SitemapURL[] = [];
  
  for (const category of categories) {
    urls.push({
      loc: `/artigos/categoria/${category}`,
      lastmod: UNKNOWN,
      changefreq: 'weekly' as const,
      priority: 0.6,
    });
    urls.push({
      loc: `/noticias/${category}`,
      lastmod: UNKNOWN,
      changefreq: 'daily' as const,
      priority: 0.6,
    });
  }
  
  return urls;
}

// ============================================
// XML GENERATION
// ============================================
function generateUrlEntry(url: SitemapURL): string {
  return `  <url>
    <loc>${BASE_URL}${url.loc}</loc>${url.lastmod ? `
    <lastmod>${url.lastmod}</lastmod>` : ''}
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`;
}

function sectionHeader(title: string, count: number): string {
  return `
  <!-- ===== ${title} (${count} URLs) ===== -->`;
}

// ============================================
// GUIAS PILARES (/guia/:slug) — opcional: só entra se src/data/guias.ts existir
// ============================================
async function generateGuiaUrls(): Promise<SitemapURL[]> {
  const guiasPath = path.resolve(process.cwd(), 'src/data/guias.ts');
  if (!fs.existsSync(guiasPath)) return [];
  try {
    const mod = await import(pathToFileURL(guiasPath).href);
    const list: Array<{ slug: string; updatedAt?: string; publishedAt?: string }> =
      mod.guias || mod.default || Object.values(mod).find(Array.isArray) || [];
    return list.filter(g => g && g.slug).map(g => ({
      loc: `/guia/${g.slug}`,
      lastmod: realDate(g.updatedAt, g.publishedAt),
      changefreq: 'monthly' as const,
      priority: 0.9,
    }));
  } catch (e) {
    console.warn('⚠️  src/data/guias.ts existe mas não carregou; guias fora do sitemap.', e);
    return [];
  }
}

function generateSitemap(guiaUrls: SitemapURL[]): string {
  const nicheUrls = generateNicheUrls();
  const cityUrls = generateCityUrls();
  const cityNicheUrls = generateCityNicheUrls();
  const articleUrls = generateArticleUrls();
  const faqUrls = generateFAQUrls();
  const categoryUrls = generateCategoryUrls();
  const blogPostUrls = generateBlogPostUrls();
  const localSEOUrls = generateLocalSEOArticleUrls();
  const cityConsumerUrls = generateCityConsumerUrls();
  
  // Páginas com noindex (src/data/noindex-paths.ts) não entram no sitemap
  const sections = [
    { title: 'PÁGINAS ESTÁTICAS', urls: staticPages },
    { title: 'GUIAS PILARES', urls: guiaUrls },
    { title: 'CALCULADORAS JURÍDICAS', urls: calculators },
    { title: 'LANDING PAGES CONSUMIDOR', urls: consumerLandingPages },
    { title: 'LANDING PAGES POR NICHO', urls: nicheUrls },
    { title: 'LANDING PAGES POR CIDADE', urls: cityUrls },
    { title: 'LANDING PAGES CIDADE + NICHO', urls: cityNicheUrls },
    { title: 'ARTIGOS SEO LOCAL', urls: localSEOUrls },
    { title: 'ARTIGOS DO BLOG (LEGACY)', urls: articleUrls },
    { title: 'BLOG POSTS (NOVOS)', urls: blogPostUrls },
    { title: 'PERGUNTAS FREQUENTES (FAQs)', urls: faqUrls },
  ].map(({ title, urls }) => ({ title, urls: urls.filter((u) => !NOINDEX_PATHS.has(u.loc)) }));

  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

  let totalUrls = 0;
  
  for (const { title, urls } of sections) {
    xml += sectionHeader(title, urls.length);
    xml += '\n' + urls.map(generateUrlEntry).join('\n');
    totalUrls += urls.length;
  }

  xml += `\n</urlset>`;

  // Print statistics
  console.log('\n📊 Estatísticas do Sitemap:');
  console.log('━'.repeat(50));
  for (const { title, urls } of sections) {
    console.log(`  ${title.padEnd(35)} ${urls.length.toString().padStart(4)} URLs`);
  }
  console.log('━'.repeat(50));
  console.log(`  ${'TOTAL'.padEnd(35)} ${totalUrls.toString().padStart(4)} URLs\n`);

  return xml;
}

// ============================================
// SITEMAP DO FOCO (trabalhista e INSS)
// ============================================
// Só as páginas do foco do site, em arquivo próprio, para o Search Console mostrar quantas delas o
// Google indexou (relatório "Páginas", filtro por sitemap). Os mesmos endereços continuam no sitemap.xml.
const FOCUS_FAQS = new Set(
  programmaticFAQs.filter(f => f.area === 'trabalhista' || f.area === 'previdenciario').map(f => `/perguntas/${f.slug}`),
);
const FOCUS_RE = new RegExp(
  '^/(?:$|riccioadvocacia$|artigos/(?:trabalhista|previdenciario)/|advogado-(?:trabalhista|previdenciario)(?:-|$)|' +
    'trabalhista/|prev(?:/|$)|guia/(?:trabalhista|previdenciario)$|' +
    'calculadora-(?:trabalhista|horas-extras|insalubridade|seguro-desemprego|fgts|aposentadoria|auxilio-doenca|bpc-loas|pensao-morte)$)',
);
const isFocus = (loc: string) => FOCUS_RE.test(loc) || FOCUS_FAQS.has(loc);

function focusSitemap(all: string): { xml: string; total: number } {
  const entries = [...all.matchAll(/  <url>\n    <loc>([^<]+)<\/loc>[\s\S]*?<\/url>/g)].filter(m => isFocus(m[1].replace(BASE_URL, '') || '/'));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    entries.map(m => m[0]).join('\n') + `\n</urlset>\n`;
  return { xml, total: entries.length };
}

// ============================================
// EXECUTE
// ============================================
const sitemap = generateSitemap(await generateGuiaUrls());
const outputPath = path.resolve(process.cwd(), 'public/sitemap.xml');

fs.writeFileSync(outputPath, sitemap, 'utf-8');
const foco = focusSitemap(sitemap);
fs.writeFileSync(path.resolve(process.cwd(), 'public/sitemap-foco.xml'), foco.xml, 'utf-8');
console.log(`🎯 sitemap-foco.xml: ${foco.total} páginas de trabalhista e INSS`);

// ============================================
// ÍNDICE LEVE DOS ARTIGOS (src/data/blog-articles-meta.ts)
// ============================================
// Título, resumo e números já calculados, sem o texto: as telas que só listam artigos (calculadoras,
// perguntas, páginas de área) deixam de baixar o texto de todos eles. O build avisa se ficar desatualizado.
const meta = blogArticles.map(a => ({
  id: a.id,
  nicheId: a.nicheId,
  slug: a.slug,
  title: a.title,
  excerpt: a.excerpt,
  metaDescription: a.metaDescription,
  keywords: a.keywords,
  updatedAt: a.updatedAt,
  readingTime: getArticleReadingTime(a.content),
  documentsCount: a.content.documents.length,
  ...(redirectedPaths.has(`/artigos/${a.nicheId}/${a.slug}`) ? { redirected: true } : {}),
  ...(a.foraDasSugestoes ? { foraDasSugestoes: true } : {}),
}));
const metaTs = `// GERADO por scripts/generate-sitemap.ts (npx tsx scripts/generate-sitemap.ts). Não editar à mão.
// Índice leve dos artigos, sem o texto, para as telas que só mostram título, resumo e link.
export type ArticleMeta = {
  id: string;
  nicheId: string;
  slug: string;
  title: string;
  excerpt: string;
  metaDescription: string;
  keywords: string[];
  updatedAt: string;
  readingTime: number;
  documentsCount: number;
  /** Endereço redirecionado para outro artigo (src/data/article-redirects.ts). */
  redirected?: boolean;
  /** Fora dos relacionados automáticos de outras páginas (BlogArticle.foraDasSugestoes). */
  foraDasSugestoes?: boolean;
};

export const articlesMeta: ArticleMeta[] = ${JSON.stringify(meta, null, 1)};

/** Artigos com página própria (sem os redirecionados). */
export const liveArticlesMeta: ArticleMeta[] = articlesMeta.filter((a) => !a.redirected);
`;
fs.writeFileSync(path.resolve(process.cwd(), 'src/data/blog-articles-meta.ts'), metaTs, 'utf-8');
console.log(`🗂️  blog-articles-meta.ts: ${meta.length} artigos`);

// Índice leve das perguntas (src/data/faqs-meta.ts): as calculadoras mostram 3 perguntas da área sem
// baixar as respostas de todas (programmatic-faqs, 66 KB comprimidos em 28/12/2026).
const faqsMeta = programmaticFAQs.map(f => ({
  id: f.id,
  slug: f.slug,
  question: f.question,
  area: f.area,
  ...(NOINDEX_PATHS.has(`/perguntas/${f.slug}`) ? { noindex: true } : {}),
}));
const faqsTs = `// GERADO por scripts/generate-sitemap.ts (npx tsx scripts/generate-sitemap.ts). Não editar à mão.
// Índice leve das perguntas, sem as respostas, para as telas que só mostram a pergunta e o link.
export type FaqMeta = {
  id: string;
  slug: string;
  question: string;
  area: string;
  /** Fora do índice do Google (src/data/noindex-paths.ts). */
  noindex?: boolean;
};

export const faqsMeta: FaqMeta[] = ${JSON.stringify(faqsMeta, null, 1)};
`;
fs.writeFileSync(path.resolve(process.cwd(), 'src/data/faqs-meta.ts'), faqsTs, 'utf-8');
console.log(`❓ faqs-meta.ts: ${faqsMeta.length} perguntas`);

console.log(`✅ Sitemap gerado com sucesso!`);
console.log(`📁 Arquivo: ${outputPath}`);
console.log(`📅 Data: ${TODAY}`);
