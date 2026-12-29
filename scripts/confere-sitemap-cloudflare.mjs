// Trava do build da Cloudflare ("npm run build:cf"): toda página do sitemap precisa ter HTML pronto no dist.
// O worker responde 404 para artigo, pergunta, post ou guia sem HTML pronto (worker/index.js); se uma página válida
// ficasse sem HTML, o buscador a perderia. Com a trava, o build falha e a Cloudflare mantém a versão anterior no ar.
// Item 141 do SEO-LOOP, 29/12/2026.
import fs from "node:fs";
import path from "node:path";

const DIST = path.resolve(process.argv[2] || "dist");
const xml = fs.readFileSync(path.join(DIST, "sitemap.xml"), "utf8");
const caminhos = [...xml.matchAll(/<loc>https:\/\/riccioadvocacia\.online([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
const faltam = caminhos.filter((c) => {
  const rel = decodeURIComponent(c).replace(/^\/+|\/+$/g, "");
  return !fs.existsSync(path.join(DIST, rel, "index.html"));
});

if (!caminhos.length || faltam.length) {
  console.error(`[sitemap] ${faltam.length} de ${caminhos.length} páginas do sitemap sem HTML pronto: ${faltam.slice(0, 10).join(", ")}`);
  process.exit(1);
}
console.log(`[sitemap] as ${caminhos.length} páginas do sitemap têm HTML pronto.`);
