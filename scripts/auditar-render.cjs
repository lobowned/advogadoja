/**
 * Confere o que o Google vê DEPOIS do JavaScript. O HTML pronto (vite-plugin-static-seo) traz canonical,
 * título e robots certos, mas o Helmet de cada página troca essas tags quando o app carrega; foi assim que
 * 6 páginas de liminar passaram a apontar para advogadoja.com sem aparecer no HTML.
 *
 * Abre cada endereço do sitemap no Chrome sem janela, sem contar visita (bloqueia GTM, Google Ads e o painel
 * de visitas do Lovable), e lista: canonical diferente do endereço, mais de um canonical, noindex,
 * redirecionamento feito pelo navegador, título igual ao da home e página sem h1. À parte, lista o título e a
 * descrição que mudam entre o HTML pronto (o que o Bing, as prévias de link e os robôs de IA leem) e a página depois
 * do JavaScript (o que o Google lê), e página com mais de uma descrição (item 125 do SEO-LOOP).
 *
 * Uso: node scripts/auditar-render.cjs [base] [limite]
 *   base   padrão https://riccioadvocacia.online (os caminhos vêm de public/sitemap.xml)
 *   limite quantos endereços abrir (padrão: todos)
 * Site montado aqui, só as páginas do foco (com `npx vite preview --port 4173` rodando):
 *   SITEMAP=public/sitemap-foco.xml BARRA=1 CONCURRENCY=2 node scripts/auditar-render.cjs http://localhost:4173
 * (BARRA=1 abre /rota/ porque o vite preview só entrega o HTML pronto com a barra; sem ela, manda o da home.
 * Não passar "/" numa variável pelo Git Bash: ele troca por "C:/Program Files/Git/".)
 * Precisa do Chrome instalado (ou CHROME_PATH) e do puppeteer-core (do projeto ou do cache do npx).
 */
const fs = require("fs");
const path = require("path");
const os = require("os");

const BASE = (process.argv[2] || "https://riccioadvocacia.online").replace(/\/$/, "");
// Domínio que o canonical deve ter (permite testar uma cópia local do site com o canonical de produção).
const SITE = (process.env.SITE || "https://riccioadvocacia.online").replace(/\/$/, "");
const LIMIT = Number(process.argv[3]) || Infinity;
// BARRA=1: abre /rota/ (o vite preview só entrega o HTML pronto com a barra no fim).
const BARRA = process.env.BARRA === "1";
const CONCURRENCY = Number(process.env.CONCURRENCY) || 4; // CONCURRENCY=2 quando a memória livre estiver baixa (o PC também serve a clínica)
const BLOCK = /googletagmanager|google-analytics|googleadservices|doubleclick|facebook|connect\.facebook|\/~flock\.js|\/~api\/analytics|\/__l5e\//i;

function loadPuppeteer() {
  try {
    return require("puppeteer-core");
  } catch {}
  const cache = path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local"), "npm-cache", "_npx");
  for (const d of fs.existsSync(cache) ? fs.readdirSync(cache) : []) {
    const p = path.join(cache, d, "node_modules", "puppeteer-core");
    if (fs.existsSync(p)) {
      try {
        return require(p);
      } catch {}
    }
  }
  throw new Error("puppeteer-core não encontrado no projeto nem no cache do npx.");
}

function chromePath() {
  const options = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "/usr/bin/google-chrome",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean);
  const found = options.find((p) => fs.existsSync(p));
  if (!found) throw new Error("Chrome não encontrado; defina CHROME_PATH.");
  return found;
}

const norm = (u) => {
  try {
    const x = new URL(u);
    return (x.origin + x.pathname).replace(/\/$/, "");
  } catch {
    return String(u);
  }
};

// Texto de uma tag do HTML pronto, sem entidades e com os espaços normalizados.
const decode = (s) =>
  String(s || "")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
const limpa = (s) => String(s || "").replace(/\s+/g, " ").trim();

// Título e descrição do HTML pronto, lidos sem JavaScript.
async function lerHtmlPronto(url) {
  const html = await (await fetch(url)).text();
  const t = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const m = html.match(/<meta[^>]*name="description"[^>]*>/i);
  const c = m && m[0].match(/content="([^"]*)"/i);
  return { title: t ? decode(t[1]) : "", desc: c ? decode(c[1]) : "" };
}

async function main() {
  const sitemap = fs.readFileSync(process.env.SITEMAP || path.join(__dirname, "..", "public", "sitemap.xml"), "utf8");
  const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname).slice(0, LIMIT);
  const puppeteer = loadPuppeteer();
  // Um Chrome por trabalhador: aba em segundo plano não roda requestAnimationFrame, e o Helmet só troca
  // canonical e título num quadro de animação; com várias abas no mesmo Chrome a leitura sai errada.
  const launch = () =>
    puppeteer.launch({
      executablePath: chromePath(),
      headless: true,
      args: ["--no-first-run", "--no-default-browser-check", "--disable-renderer-backgrounding", "--disable-background-timer-throttling", "--disable-backgrounding-occluded-windows"],
    });
  const homeTitle = await (async () => {
    const browser = await launch();
    const page = (await browser.pages())[0] || (await browser.newPage());
    await page.setRequestInterception(true);
    page.on("request", (r) => (BLOCK.test(r.url()) ? r.abort() : r.continue()));
    await page.goto(BASE + "/", { waitUntil: "networkidle0", timeout: 45000 }).catch(() => {});
    await new Promise((r) => setTimeout(r, 1500));
    const t = await page.title();
    await browser.close();
    return t;
  })();

  const results = [];
  let next = 0;
  async function worker() {
    const browser = await launch();
    const page = (await browser.pages())[0] || (await browser.newPage());
    await page.setRequestInterception(true);
    page.on("request", (r) => {
      const t = r.resourceType();
      if (BLOCK.test(r.url()) || t === "image" || t === "media" || t === "font") r.abort();
      else r.continue();
    });
    while (next < paths.length) {
      const p = paths[next++];
      const url = BASE + p + (BARRA && !p.endsWith("/") ? "/" : "");
      try {
        const pronto = await lerHtmlPronto(url).catch(() => null);
        await page.goto(url, { waitUntil: "networkidle0", timeout: 45000 });
        const read = () =>
          page.evaluate(() => ({
            href: location.href,
            canon: [...document.querySelectorAll('link[rel="canonical"]')].map((l) => l.href),
            robots: [...document.querySelectorAll('meta[name="robots"]')].map((m) => m.content),
            title: document.title,
            desc: [...document.querySelectorAll('meta[name="description"]')].map((m) => m.content),
            h1: [...document.querySelectorAll("h1")].map((h) => h.textContent.trim()).filter(Boolean),
          }));
        // O HTML pronto fica dentro de #root (main.pre-render) até o React montar a rota; depois vêm a página
        // carregada sob demanda e o Helmet. Ler antes disso mostra as tags do HTML pronto, não as finais.
        await page.waitForFunction(() => !document.querySelector("main.pre-render"), { timeout: 15000 }).catch(() => {});
        await page.waitForNetworkIdle({ idleTime: 500, timeout: 15000 }).catch(() => {});
        await new Promise((r) => setTimeout(r, 1200));
        let info = await read();
        // Página pesada ainda montando: espera mais um pouco antes de acusar.
        if (info.canon.length !== 1 || !info.h1.length) {
          await new Promise((r) => setTimeout(r, 3000));
          info = await read();
        }
        const problems = [];
        if (info.canon.length !== 1) problems.push(`${info.canon.length} canonicals`);
        if (info.canon.length && norm(info.canon[0]) !== norm(SITE + p)) problems.push(`canonical → ${info.canon[0]}`);
        if (info.robots.some((r) => /noindex/i.test(r))) problems.push(`robots ${info.robots.join(" | ")}`);
        if (new URL(info.href).pathname.replace(/\/$/, "") !== p.replace(/\/$/, "")) problems.push(`navegador levou para ${info.href}`);
        if (p !== "/" && info.title === homeTitle) problems.push("título da home");
        if (!info.h1.length) problems.push("sem h1");
        // O Google lê a página depois do JavaScript; o Bing, as prévias de link e os robôs de IA, o HTML pronto.
        const diffs = [];
        if (pronto) {
          if (pronto.title && limpa(info.title) !== pronto.title) diffs.push(`título: "${pronto.title}" → "${limpa(info.title)}"`);
          if (info.desc.length > 1) diffs.push(`${info.desc.length} descrições`);
          const d = limpa(info.desc[info.desc.length - 1]);
          if (pronto.desc && d !== pronto.desc) diffs.push(`descrição: "${pronto.desc}" → "${d}"`);
        }
        results.push({ path: p, ...info, problems, diffs });
      } catch (e) {
        results.push({ path: p, problems: [`erro: ${e.message.split("\n")[0]}`], diffs: [] });
      }
    }
    await browser.close();
  }
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  const bad = results.filter((r) => r.problems.length);
  const out = path.join(os.tmpdir(), "auditoria-render.json");
  fs.writeFileSync(out, JSON.stringify(results, null, 2));
  console.log(`Abertas: ${results.length}. Com problema: ${bad.length}. Detalhes: ${out}`);
  for (const r of bad) console.log(`- ${r.path}: ${r.problems.join("; ")}`);
  const dif = results.filter((r) => r.diffs && r.diffs.length);
  console.log(`Com título ou descrição diferente do HTML pronto: ${dif.length}.`);
  for (const r of dif) console.log(`- ${r.path}: ${r.diffs.join("; ")}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
