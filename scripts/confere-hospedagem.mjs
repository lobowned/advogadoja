// Confere uma hospedagem do site página por página: as do sitemap e os casos especiais da Cloudflare.
// Uso: node scripts/confere-hospedagem.mjs <endereço> [--limite N] [--paralelo N]
//   ex.: node scripts/confere-hospedagem.mjs https://riccioadvocacia.<conta>.workers.dev
// Feito para o dia da mudança para a Cloudflare (_planos/SAIR-DO-LOVABLE.md, passos 2 e 4). Item 142 do SEO-LOOP,
// 29/12/2026. No Lovable os casos especiais falham de propósito: é a diferença que a mudança corrige.
import fs from "node:fs";

const args = process.argv.slice(2);
const base = (args.find((a) => /^https?:\/\//.test(a)) || "").replace(/\/+$/, "");
const opcao = (nome, padrao) => {
  const i = args.indexOf(nome);
  return i >= 0 ? Number(args[i + 1]) : padrao;
};
const limite = opcao("--limite", Infinity);
const paralelo = opcao("--paralelo", 4);
if (!base) {
  console.error("Uso: node scripts/confere-hospedagem.mjs <endereço> [--limite N] [--paralelo N]");
  process.exit(2);
}

const SITE = "https://riccioadvocacia.online";
const xml = fs.readFileSync("public/sitemap.xml", "utf8");
const paginas = [...xml.matchAll(/<loc>https:\/\/riccioadvocacia\.online([^<]*)<\/loc>/g)]
  .map((m) => m[1] || "/")
  .slice(0, limite);

const pedir = (endereco, metodo = "GET") =>
  fetch(endereco.startsWith("http") ? endereco : base + endereco, {
    method: metodo,
    redirect: "manual",
    signal: AbortSignal.timeout(20_000),
  });
const destino = (r) => (r.headers.get("location") ? new URL(r.headers.get("location"), base).pathname : "");

const problemas = [];
async function conferePagina(caminho) {
  try {
    const r = await pedir(caminho);
    if (r.status !== 200) return problemas.push(`${caminho}: código ${r.status}${destino(r) ? ` para ${destino(r)}` : ""}`);
    const html = await r.text();
    const titulo = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
    const canonical = (html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/) || [])[1];
    const robots = (html.match(/<meta[^>]*name="robots"[^>]*content="([^"]*)"/) || [])[1] || "";
    // A página inicial não tem canonical no HTML pronto, de propósito: o mesmo arquivo abre as rotas sem HTML próprio.
    const esperado = caminho === "/" ? undefined : SITE + caminho;
    if (!titulo.trim()) problemas.push(`${caminho}: sem título`);
    if (canonical !== esperado) problemas.push(`${caminho}: canonical ${canonical || "ausente"} (página que não existe nesta versão?)`);
    if (/noindex/i.test(robots)) problemas.push(`${caminho}: robots "${robots}"`);
  } catch (e) {
    problemas.push(`${caminho}: erro ${e?.message || e}`);
  }
}

const inicio = Date.now();
const fila = [...paginas];
await Promise.all(Array.from({ length: paralelo }, async () => {
  while (fila.length) await conferePagina(fila.shift());
}));
const comProblema = new Set(problemas.map((p) => p.split(":")[0])).size;
console.log(`${base}: ${paginas.length} páginas do sitemap em ${Math.round((Date.now() - inicio) / 1000)} s, ${paginas.length - comProblema} certas, ${comProblema} com problema.`);
for (const p of problemas.slice(0, 30)) console.log(`  FALHA ${p}`);
if (problemas.length > 30) console.log(`  ... e mais ${problemas.length - 30}.`);

// [endereço, códigos aceitos, o que confere, destino esperado do redirecionamento]
const especiais = [
  ["/questionario/trabalhista/demissao", [200], "rota do funil abre o app"],
  ["/artigos/trabalhista/endereco-que-nao-existe-conferencia", [404], "artigo que não existe dá 404"],
  ["/wp-login.php", [404], "arquivo que não existe dá 404"],
  ["/aposentadoria", [301], "endereço antigo redireciona com 301", "/prev/aposentadorias"],
  ["/advogado-trabalhista/", [301, 307, 308], "barra no fim leva ao endereço sem barra", "/advogado-trabalhista"],
  ["/assets/nao-existe-conferencia.js", [302], "arquivo de /assets que falta pede de novo", "/assets/nao-existe-conferencia.js"],
];
if (new URL(base).hostname === "riccioadvocacia.online") {
  especiais.push(["https://www.riccioadvocacia.online/", [301, 308], "www leva ao endereço sem www", "/"]);
  especiais.push(["http://riccioadvocacia.online/", [301, 308], "http leva ao https", "/"]);
}
let falhasEspeciais = 0;
for (const [endereco, codigos, oQue, para] of especiais) {
  try {
    const r = await pedir(endereco);
    const ok = codigos.includes(r.status) && (!para || destino(r) === para);
    if (!ok) falhasEspeciais++;
    console.log(`${ok ? "ok   " : "FALHA"} ${oQue}: ${endereco} deu ${r.status}${destino(r) ? ` para ${destino(r)}` : ""}`);
  } catch (e) {
    falhasEspeciais++;
    console.log(`FALHA ${oQue}: ${endereco} deu erro ${e?.message || e}`);
  }
}

// Cabeçalho de cache dos arquivos de /assets (na Cloudflare vem de cloudflare/_headers): só informa.
try {
  const html = await (await pedir("/")).text();
  const js = (html.match(/\/assets\/[A-Za-z0-9_.@~-]+\.js/) || [])[0];
  if (js) console.log(`info  cache de ${js}: ${(await pedir(js, "HEAD")).headers.get("cache-control") || "sem Cache-Control"}`);
} catch {
  /* só informativo */
}

process.exit(problemas.length || falhasEspeciais ? 1 : 0);
