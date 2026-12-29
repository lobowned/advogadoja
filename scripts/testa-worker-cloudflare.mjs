// Teste do worker da Cloudflare (worker/index.js) sobre o dist já montado, sem instalar nada:
// uma imitação simples dos arquivos estáticos da Cloudflare com "drop-trailing-slash" e "not_found_handling: none".
// Uso: node scripts/testa-worker-cloudflare.mjs   (depois de um build). Item 139 do SEO-LOOP, 29/12/2026.
import fs from "node:fs";
import path from "node:path";
import worker, { pareceArquivo, soComHtmlPronto } from "../worker/index.js";

const DIST = path.resolve("dist");

function arquivo(caminho) {
  const rel = decodeURIComponent(caminho).replace(/^\/+/, "");
  const opcoes = rel === "" ? ["index.html"] : [rel, `${rel}.html`, path.join(rel, "index.html")];
  for (const o of opcoes) {
    const f = path.join(DIST, o);
    if (fs.existsSync(f) && fs.statSync(f).isFile()) return f;
  }
  return null;
}

const ASSETS = {
  async fetch(pedido) {
    const f = arquivo(new URL(pedido.url).pathname);
    if (!f) return new Response("404", { status: 404 });
    const tipo = f.endsWith(".html") ? "text/html; charset=utf-8" : "application/octet-stream";
    return new Response(pedido.method === "HEAD" ? null : fs.readFileSync(f), { status: 200, headers: { "Content-Type": tipo } });
  },
};

const inicial = fs.readFileSync(path.join(DIST, "index.html"), "utf8");
const umAsset = fs.readdirSync(path.join(DIST, "assets")).find((n) => n.endsWith(".js"));
const casos = [
  ["/", 200, "arquivo"],
  ["/artigos/trabalhista/aviso-previo", 200, "arquivo"],
  ["/calculadora-atualizacao-divida", 200, "arquivo"],
  [`/assets/${umAsset}`, 200, "arquivo"],
  ["/sitemap.xml", 200, "arquivo"],
  ["/questionario/trabalhista/demissao", 200, "app"],
  ["/selecionar-acao/trabalhista", 200, "app"],
  ["/pagina-que-nao-existe-xyz", 200, "app"],
  ["/guias", 200, "arquivo"],
  ["/noticias/trabalhista", 200, "app"],
  ["/artigos/consumidor/voo-cancelado-guarulhos", 200, "app"],
  ["/artigos/trabalhista/artigo-que-nao-existe", 404, "app sem cache"],
  ["/artigos/area-que-nao-existe", 404, "app sem cache"],
  ["/blog/post-que-nao-existe", 404, "app sem cache"],
  ["/perguntas/pergunta-que-nao-existe", 404, "app sem cache"],
  ["/guia/guia-que-nao-existe", 404, "app sem cache"],
  ["/artigos/consumidor/x/y", 404, "app sem cache"],
  ["/wp-login.php", 404, "app sem cache"],
  ["/.env", 404, "app sem cache"],
  ["/assets/nao-existe-123.js", 302, "tentar de novo"],
  ["/assets/nao-existe-123.js?r=16", 404, "sem cache"],
];

let falhas = 0;
for (const [caminho, esperado, tipo] of casos) {
  const r = await worker.fetch(new Request(`https://riccioadvocacia.online${caminho}`), { ASSETS });
  const corpo = r.status === 302 ? "" : await r.text();
  let ok = r.status === esperado;
  if (tipo.startsWith("app")) ok = ok && corpo === inicial;
  if (tipo.includes("sem cache")) ok = ok && r.headers.get("Cache-Control") === "no-store";
  if (tipo === "tentar de novo") ok = ok && r.headers.get("Location") === "/assets/nao-existe-123.js?r=1";
  if (!ok) falhas++;
  console.log(`${ok ? "ok   " : "FALHA"} ${r.status} ${caminho} (${tipo})`);
}
for (const [c, e] of [["/x.php", true], ["/a/b.min.js", true], ["/artigos/trabalhista/aviso-previo", false], ["/blog/lei-14.905", false]]) {
  if (pareceArquivo(c) !== e) { falhas++; console.log(`FALHA pareceArquivo(${c})`); }
}
for (const [c, e] of [["/artigos/consumidor/voo-cancelado-guarulhos", false], ["/artigos", false], ["/guias", false], ["/perguntas/x", true]]) {
  if (soComHtmlPronto(c) !== e) { falhas++; console.log(`FALHA soComHtmlPronto(${c})`); }
}
console.log(falhas ? `${falhas} falha(s).` : "Tudo certo.");
process.exit(falhas ? 1 : 0);
