# Tirar o site riccioadvocacia.online do Lovable

Levantado em 29/12/2026 (item 138 do SEO-LOOP). Nada foi mudado na hospedagem: isto é o levantamento e o passo a passo.

## Por que

O espaço de trabalho do Lovable está sem créditos ("Alguns serviços estão pausados porque este espaço de trabalho está sem créditos", visto em 29/12 às 8h). Publicar assim recoloca o selo "Edit with Lovable" no rodapé de todas as páginas: aconteceu no site do CT em 22/12, e fechar o aviso não cancela a publicação.

O site no ar é a versão de 16/12 (commit d4814f3). Tudo o que foi feito depois (artigos novos, títulos, leis conferidas, calculadoras, sitemap do foco) só chega ao Google quando o site for publicado. Em 28/12 o Google rastreou as 9 páginas pedidas, leu a versão de 16/12 e não indexou nenhuma.

Na Cloudflare ligada ao GitHub, cada gravação no main entra no ar em cerca de 2 minutos, sem botão Publicar, sem crédito e sem selo. É o que roda no site do CT (institutoamoremcristo.org) desde 22/12, na conta da Cloudflare do Dr., plano gratuito.

Ganho de SEO possível depois da mudança: hoje um endereço que não existe responde 200 com a página inicial (testado em 29/12: /pagina-que-nao-existe-xyz devolve 200 e 30.924 bytes), o que o Google trata como "soft 404". Na Cloudflare dá para responder 404 de verdade.

## O que o site usa do Lovable

- Domínio e DNS: servidores de nome da name.com (ns1hwy, ns2fln, ns3fqs e ns4jnz.name.com), registro A em 185.41.148.128. É o mesmo arranjo do site do CT antes da troca. Os servidores de nome se trocam em Lovable > Domínios > Advanced > Nameservers, só na conta dona. "Reset to Lovable" desfaz.
- Banco e funções (Lovable Cloud): o navegador chama o banco direto, pelo endereço e pela chave pública do .env, que está no repositório (VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY, VITE_SUPABASE_PROJECT_ID). Mudar a hospedagem não mexe nisso. Se o Lovable Cloud pausar por falta de crédito, o que grava no banco para nos dois casos.
- Páginas: as 274 do sitemap têm HTML pronto no build (conferido em 29/12). Há rotas sem HTML pronto que dependem da volta para o index.html, como o Lovable faz hoje: /cobranca-indevida, /concluido, /conversao, /negativacao-indevida, /noticias, /plano-saude-negou, /selecionar-nicho, /sitemap, /questionario/..., /selecionar-acao/..., /noticias/... e as páginas internas. Por isso a primeira versão na Cloudflare mantém essa volta; o 404 de verdade vem depois, com a lista dessas rotas no worker.
- Medição: o Lovable Análises para de contar (mede a hospedagem). A tag do Google (AW-17774629021) no index.html segue igual. Search Console e Bing não mudam.

## Passo a passo

1. Eu: montar a configuração no repositório sem mudar o que o Lovable serve hoje e testar o build (item 139). Peças que o site do CT já usa: wrangler.jsonc, worker que devolve 404 sem guardar em cache, cabeçalhos de cache para /assets e o script que mantém os /assets das 4 versões anteriores (sem ele, logo depois de cada publicação, uma página podia abrir sem estilo).
2. Com o "pode" do Dr.: criar o Worker "riccioadvocacia" na conta da Cloudflare dele, ligado ao GitHub só no repositório do site, ramo main. A autorização do GitHub é dele. Eu confiro o endereço provisório *.workers.dev página por página.
3. Dr. (ou eu, com o "pode"): copiar os registros do DNS para a zona na Cloudflare, inclusive os TXT _lovable e os de verificação do Google e do Bing, que só aparecem na conta dona; depois trocar os servidores de nome no Lovable. Fazer de madrugada: no site do CT houve cerca de 1 hora de erro intermitente depois da troca (o DNS público do Google ainda dava o endereço antigo em 10 a 20% das consultas).
4. Eu: 1 hora depois da troca, ligar o domínio ao Worker (raiz e www, regra www para a raiz, sempre HTTPS), conferir com curl, reenviar os sitemaps no Search Console e no Bing e pedir as indexações do item 52.
