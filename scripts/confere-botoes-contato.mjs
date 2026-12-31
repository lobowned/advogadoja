// Barra a montagem quando um botão de contato não leva ao WhatsApp do escritório (itens 226 a 228 do SEO-LOOP, 31/12/2026).
// Confere 1) o código das telas, 2) os questionários pedidos pelas páginas, 3) os textos dos dados e o HTML pronto em dist.
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
const NUMERO = "5571996335109";
const CONTATO = /\b(falar (com|pelo|agora)|fale (com|pelo)|conversar (com|pelo|agora)|chamar no whats)/i;
// Páginas sem rota: o endereço redireciona (dist/_redirects).
const SEM_ROTA = /(AdvogadoMinasGerais|AdvogadoRioDeJaneiro|AdvogadoSaoPaulo|CasosSucesso|pages[\\/]FAQ)\.tsx$/;
const lista = (d, ext) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? lista(p, ext) : ext.test(n) ? [p] : []; });
const texto = (s) => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const erros = [];
const paginaInicial = (s, p) => {
  for (const m of s.matchAll(/<(a|Link)\b[^>]*?\b(?:href|to)=(?:"\/"|\{[^}]*\|\| ?"\/"\})[^>]*>([\s\S]*?)<\/\1>/g))
    if (CONTATO.test(texto(m[2]) + " " + m[2])) erros.push(`${p}: "${texto(m[2]).slice(0, 60)}" leva à página inicial`);
};
const fontes = lista("src", /\.tsx?$/).filter((p) => !SEM_ROTA.test(p));
const quizzes = readFileSync("src/lib/prev-quizzes.ts", "utf8");
for (const p of fontes) {
  const s = readFileSync(p, "utf8"); paginaInicial(s, p);
  for (const [, k] of s.matchAll(/quizKey="([^"]+)"/g))
    if (!["contato", "sobre"].includes(k) && !new RegExp(`^  "?${k}"?: \\{`, "m").test(quizzes)) erros.push(`${p}: questionário "${k}" não existe`);
}
let paginas = 0;
if (existsSync("dist")) for (const p of lista("dist", /\.html$/)) {
  const s = readFileSync(p, "utf8"); paginas++; paginaInicial(s, p);
  for (const [, n] of s.matchAll(/wa\.me\/(\d+)/g)) if (n !== NUMERO) erros.push(`${p}: WhatsApp com outro número (${n})`);
}
if (erros.length) { console.error(`Botões de contato com problema: ${erros.length}\n` + erros.slice(0, 30).join("\n")); process.exit(1); }
console.log(`Botões de contato: ${fontes.length} arquivos e ${paginas} páginas conferidos, nenhum problema.`);
