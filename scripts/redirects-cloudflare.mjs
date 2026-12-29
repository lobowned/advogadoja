// Gera dist/_redirects (formato da Cloudflare) a partir das páginas "Página movida" que o build grava para cada
// endereço antigo (scripts/vite-plugin-static-seo.ts: HTML mínimo com canonical + refresh para o destino).
// Roda só no build da Cloudflare ("npm run build:cf"). Item 140 do SEO-LOOP, 29/12/2026.
//
// Com o _redirects, a Cloudflare responde 301 de verdade, que passa a força do endereço antigo para o novo melhor
// que o refresh. As páginas mínimas continuam no dist: se a regra não for aplicada antes dos arquivos, o visitante
// e o buscador recebem a página mínima, como hoje no Lovable. Não tem como piorar.
import fs from "node:fs";
import path from "node:path";

const DIST = path.resolve(process.argv[2] || "dist");
const linhas = [];

function varrer(pasta) {
  for (const item of fs.readdirSync(pasta, { withFileTypes: true })) {
    const caminho = path.join(pasta, item.name);
    if (item.isDirectory()) {
      if (item.name !== "assets") varrer(caminho);
      continue;
    }
    if (item.name !== "index.html" || fs.statSync(caminho).size > 4000) continue;
    const html = fs.readFileSync(caminho, "utf8");
    if (!html.includes("<title>Página movida")) continue;
    const m = html.match(/http-equiv="refresh"\s+content="0;\s*url=([^"\s]+)"/);
    const de = "/" + path.relative(DIST, pasta).split(path.sep).join("/");
    if (!m || de === "/" || /\s/.test(de)) {
      console.warn(`[redirects] ignorado: ${de}`);
      continue;
    }
    const para = m[1].replace(/&amp;/g, "&");
    if (para !== de) linhas.push(`${de} ${para} 301`);
  }
}

varrer(DIST);
linhas.sort();
fs.writeFileSync(path.join(DIST, "_redirects"), linhas.join("\n") + "\n");
console.log(`[redirects] dist/_redirects com ${linhas.length} redirecionamentos 301.`);
