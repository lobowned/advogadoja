/**
 * Leva para o dist/ os arquivos de /assets das versões anteriores do site que ainda podem ser pedidos.
 * Roda só no build da Cloudflare ("npm run build:cf"). Item 139 do SEO-LOOP, 29/12/2026, copiado do site do CT.
 *
 * Por quê: cada publicação troca os arquivos de /assets. Quem está com a página antiga aberta (ou a recebe de um ponto
 * da rede ainda não atualizado) pede arquivos com o nome antigo; sem eles, a página fica sem estilo. A Cloudflare
 * recomenda manter os arquivos das versões anteriores (docs: "Version skew"). O Google também lê a página num dia e a
 * monta depois: no site do CT, guardando poucas versões, ele não achou o CSS nem o JS da página que tinha lido.
 *
 * Como: o site publica /assets-historico.json com os arquivos da versão no ar e, dos antigos, o dia em que saíram de
 * uso. O build seguinte lê essa lista, baixa do PRÓPRIO site os que saíram há menos de DIAS dias (os mais novos
 * primeiro) e regrava a lista. Enquanto o site estiver no Lovable, a lista não existe (o Lovable responde a página
 * inicial com 200 em qualquer endereço): aí vale a versão no ar, lida da página inicial, e o primeiro build da
 * Cloudflare já leva os arquivos da versão do Lovable. Falha em modo seguro: sem rede ou com erro, avisa e segue.
 */
import fs from "node:fs";
import path from "node:path";

const SITE = "https://riccioadvocacia.online";
const DIST = path.resolve(process.argv[2] || "dist");
const PASTA = path.join(DIST, "assets");
const LISTA = "assets-historico.json";
const DIAS = 14;
const MAXIMO = 3000; // a hospedagem aceita 20 mil arquivos; o dist do site tem uns 730
const LIMITE_MS = 60_000;
const NOME = /^[A-Za-z0-9_.@~-]+$/;

const inicio = Date.now();
const pedir = (url) => fetch(url, { signal: AbortSignal.timeout(10_000) });

/** Sem a lista no ar: os nomes que a página inicial e o pacote de entrada citam. */
async function versaoNoAr() {
  const html = await (await pedir(`${SITE}/`)).text();
  const citados = (t) => [...t.matchAll(/assets\/([A-Za-z0-9_.@~-]+\.(?:js|css))/g)].map((m) => m[1]);
  const nomes = new Set(citados(html));
  for (const js of [...nomes].filter((n) => /^index-.*\.js$/.test(n))) {
    for (const n of citados(await (await pedir(`${SITE}/assets/${js}`)).text())) nomes.add(n);
  }
  return { atuais: [...nomes], antigos: {} };
}

async function lerHistorico() {
  const r = await pedir(`${SITE}/${LISTA}`);
  if (!r.ok || !(r.headers.get("content-type") || "").includes("json")) return versaoNoAr();
  const { atuais, antigos } = await r.json();
  return { atuais: Array.isArray(atuais) ? atuais : [], antigos: antigos || {} };
}

try {
  const atuais = fs.readdirSync(PASTA).filter((n) => NOME.test(n));
  const agora = new Set(atuais);
  let noAr = { atuais: [], antigos: {} };
  try {
    noAr = await lerHistorico();
  } catch (e) {
    console.warn("[anteriores] sem a lista do site no ar:", e?.message || e);
  }
  // nome -> quando saiu de uso. O que estava na versão no ar e não está nesta sai de uso agora.
  const saiu = { ...noAr.antigos };
  for (const n of noAr.atuais) saiu[n] = new Date().toISOString();
  const corte = new Date(Date.now() - DIAS * 86_400_000).toISOString();
  const faltam = Object.keys(saiu)
    .filter((n) => NOME.test(n) && !agora.has(n) && saiu[n] >= corte)
    .sort((a, b) => (saiu[a] < saiu[b] ? 1 : -1))
    .slice(0, MAXIMO);

  const antigos = {};
  const fila = [...faltam];
  await Promise.all(
    Array.from({ length: 24 }, async () => {
      while (fila.length && Date.now() - inicio < LIMITE_MS) {
        const nome = fila.shift();
        try {
          const r = await pedir(`${SITE}/assets/${nome}`);
          if (!r.ok || (r.headers.get("content-type") || "").includes("text/html")) continue;
          fs.writeFileSync(path.join(PASTA, nome), Buffer.from(await r.arrayBuffer()));
          antigos[nome] = saiu[nome];
        } catch {
          /* um arquivo a menos não impede a publicação */
        }
      }
    }),
  );
  fs.writeFileSync(path.join(DIST, LISTA), JSON.stringify({ atuais, antigos }));
  console.log(`[anteriores] ${Object.keys(antigos).length} de ${faltam.length} arquivos dos últimos ${DIAS} dias mantidos em ${Math.round((Date.now() - inicio) / 1000)} s.`);
} catch (e) {
  console.warn("[anteriores] ignorado:", e?.message || e);
}
process.exit(0);
