/**
 * Worker do site riccioadvocacia.online na Cloudflare (item 139 do SEO-LOOP, 29/12/2026; modelo: site do CT, 23/12/2026).
 *
 * Só é chamado quando o endereço pedido NÃO existe entre os arquivos do dist: a Cloudflare serve os arquivos direto,
 * sem passar por aqui.
 *
 * 1. /assets/*: logo depois de uma publicação, cada ponto da rede pode estar numa versão. A página nova pede um
 *    arquivo novo, cai num ponto ainda antigo e receberia 404. Em vez disso, espera 0,4 s e manda o navegador pedir
 *    de novo (?r=1, ?r=2...). Esgotadas as tentativas, 404 sem cache.
 * 2. Endereço com extensão de arquivo (/wp-login.php, /.env, /foto.jpg): 404 de verdade, sem cache, mostrando o
 *    site. Hoje, no Lovable, esses endereços recebem a página inicial com código 200.
 * 3. Qualquer outro endereço: o app (index.html) com código 200, como o Lovable faz hoje. As rotas do funil
 *    (/questionario/..., /selecionar-acao/...), /noticias e as páginas internas não têm HTML pronto e dependem disso.
 *    O 404 de verdade para página que não existe fica para uma versão seguinte, com a lista das rotas do App.tsx.
 */
// O navegador aceita até 20 redirecionamentos seguidos; o site do CT usa 16 (medido em 23/12/2026).
export const TENTATIVAS = 16;
export const ESPERA_MS = 400;

/**
 * O último pedaço do endereço termina em extensão de arquivo: ponto seguido de 1 a 8 letras ou números, com pelo
 * menos uma letra (.php, .env, .mp4). Número puro depois do ponto (/blog/lei-14.905) não conta como arquivo.
 */
export function pareceArquivo(caminho) {
  const ultimo = caminho.split("/").pop() || "";
  return /\.(?=[A-Za-z0-9]*[A-Za-z])[A-Za-z0-9]{1,8}$/.test(ultimo);
}

export default {
  async fetch(request, env) {
    const resposta = await env.ASSETS.fetch(request);
    if (resposta.status !== 404) return resposta;

    const url = new URL(request.url);
    if (url.pathname.startsWith("/assets/")) {
      const feitas = Number(url.searchParams.get("r")) || 0;
      if (feitas >= 0 && feitas < TENTATIVAS) {
        await new Promise((seguir) => setTimeout(seguir, ESPERA_MS));
        return new Response(null, {
          status: 302,
          headers: { Location: `${url.pathname}?r=${Math.floor(feitas) + 1}`, "Cache-Control": "no-store" },
        });
      }
      return new Response("Arquivo não encontrado.", {
        status: 404,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
      });
    }

    // A página inicial pronta (dist/index.html) abre o app em qualquer endereço.
    const metodo = request.method === "HEAD" ? "HEAD" : "GET";
    const pagina = await env.ASSETS.fetch(new Request(new URL("/", url), { method: metodo }));
    if (!pareceArquivo(url.pathname)) return pagina;

    const headers = new Headers(pagina.headers);
    headers.set("Cache-Control", "no-store");
    return new Response(pagina.body, { status: 404, headers });
  },
};
