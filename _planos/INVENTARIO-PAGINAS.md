# Inventário das páginas do sitemap: o que fica e o que pode sair do Google

riccioadvocacia.online, os 373 endereços do sitemap, medidos em 28/12/2026 à noite. Trabalho só de leitura: nenhuma página foi alterada. Os endereços abaixo aparecem sem o domínio (https://riccioadvocacia.online). Dados completos, uma linha por endereço, em `_planos/inventario-paginas.csv`.

## Como foi feito

Baixei sem JavaScript cada endereço do sitemap no ar (idêntico ao `public/sitemap.xml`) e li o texto do HTML pré-montado, sem o rodapé, sem o bloco "Links relacionados" e sem as listas que só têm links internos, como "Perguntas relacionadas". Contei as palavras desse texto principal e comparei cada página com todas as do mesmo tipo por trechos de 5 palavras seguidas (índice de Jaccard: 0 = nada em comum, 1 = iguais); a medida "sem cidade" repete a conta trocando o nome da cidade por um marcador, para mostrar quando o texto é o mesmo molde. Regra pedida: candidata a noindex = área fora do foco (nem trabalhista, nem previdenciário, nem geral) + tipo programático (cidade-área, artigo local, cidade, pergunta, liminar, blog) + menos de 500 palavras ou similaridade de 0,60 ou mais com uma irmã.

## Em poucas linhas

São 121 candidatas a noindex, e todas entram pela contagem de palavras: nenhuma página do site chega a 0,60 de similaridade com outra do mesmo tipo (a maior entre as candidatas é 0,26). Ou seja, o problema dessas páginas é serem curtas, não serem cópias. O único grupo com cara de molde é o das 12 páginas de cidade (`/advogado/<cidade>`): 0,47 a 0,54 de similaridade, e 0,67 a 0,80 quando se tira o nome da cidade. Pela regra elas ficam, porque são de trabalho e INSS (área geral).

Hoje 235 das 373 páginas (63%) têm menos de 500 palavras de texto principal, contando índices e calculadoras. Tirando as 121 candidatas, ficariam 252 páginas indexáveis, 114 delas (45%) ainda abaixo de 500 palavras. Dessas, 66 são programáticas do próprio foco e têm o mesmo tamanho das candidatas: as 20 cidade-área de trabalhista e INSS (mediana de 367 palavras), as 33 perguntas de trabalho, INSS e gerais (mediana de 241) e as 13 páginas de cidade (as 12 cidades e `/advogado-bahia`). O noindex limpa a parte de fora do foco; o mesmo problema continua dentro do foco.

## Resumo

| Recomendação | Páginas | O que quer dizer |
|---|---:|---|
| KEEP | 146 | trabalhista, previdenciário ou geral: fica como está |
| NOINDEX-CANDIDATE | 121 | fora do foco, programática e curta (ou repetida): candidata a noindex e a sair do sitemap |
| KEEP-OFF-FOCUS | 37 | artigo fora do foco, com 1.000 palavras ou mais e único: decisão em aberto |
| REVISAR | 69 | fora do foco, mas fora do alcance da regra (artigo com menos de 1.000 palavras, página de área, guia, calculadora, landing, ou programática longa e única) |
| Total | 373 | |

### Páginas por tipo e área

| Tipo | trabalhista | previdenciário | geral | consumidor | família | penal | cível | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| home |  |  | 1 |  |  |  |  | 1 |
| área | 2 | 8 | 1 | 8 | 1 | 2 | 1 | 23 |
| artigo | 27 | 22 |  | 21 | 14 | 17 | 11 | 112 |
| artigo-local |  |  |  | 16 |  |  |  | 16 |
| pergunta | 16 | 12 | 5 | 57 | 10 | 4 | 12 | 116 |
| cidade |  |  | 13 |  |  |  |  | 13 |
| cidade-área | 10 | 10 |  | 3 | 10 | 10 |  | 43 |
| calculadora | 5 | 4 | 1 | 1 | 2 |  | 2 | 15 |
| liminar |  |  |  | 7 |  |  |  | 7 |
| blog |  |  |  | 11 |  |  | 1 | 12 |
| guia | 1 | 1 |  | 1 | 1 | 1 | 2 | 7 |
| institucional |  | 2 | 3 |  |  |  |  | 5 |
| other |  |  | 2 | 1 |  |  |  | 3 |
| Total | 61 | 59 | 26 | 126 | 38 | 34 | 29 | 373 |

Tipos: "área" reúne as páginas de cada área (`/advogado-trabalhista` etc.), as landings de área (`/prev`, `/criminal`, `/advogado-trabalhista-online`, `/riccioadvocacia`) e as landings de assunto (`/prev/bpc-loas`, `/fraude-bancaria` etc.). "other" são os índices `/artigos`, `/perguntas` e `/blog`. Nas perguntas, a área vem do arquivo `src/data/programmatic-faqs.ts`, conferida pelo título; as 4 de Juizado Especial que o arquivo marca como "geral" foram contadas como cível, porque tratam de causas cíveis e de consumo. As 2 páginas de precatório foram contadas como cível.

### Recomendação por tipo

| Tipo | KEEP | NOINDEX-CANDIDATE | KEEP-OFF-FOCUS | REVISAR |
|---|---:|---:|---:|---:|
| home | 1 |  |  |  |
| área | 11 |  |  | 12 |
| artigo | 49 |  | 37 | 26 |
| artigo-local |  | 8 |  | 8 |
| pergunta | 33 | 83 |  |  |
| cidade | 13 |  |  |  |
| cidade-área | 20 | 23 |  |  |
| calculadora | 10 |  |  | 5 |
| liminar |  | 7 |  |  |
| blog |  |  |  | 12 |
| guia | 2 |  |  | 5 |
| institucional | 5 |  |  |  |
| other | 2 |  |  | 1 |

## Candidatas a noindex e a sair do sitemap (121)

Todas com menos de 500 palavras (121 de 121); nenhuma pela similaridade (0). "Mais parecida" é a página do mesmo tipo com mais trechos em comum.

### Cidade + área (23)

| Endereço | Área | Palavras | Similaridade máx. | Mais parecida |
|---|---|---:|---:|---|
| `/advogado-consumidor-camacari` | consumidor | 330 | 0,04 | `/advogado-consumidor-lauro-de-freitas` |
| `/advogado-consumidor-lauro-de-freitas` | consumidor | 359 | 0,04 | `/advogado-consumidor-camacari` |
| `/advogado-consumidor-salvador` | consumidor | 386 | 0,03 | `/advogado-consumidor-lauro-de-freitas` |
| `/advogado-familia-barreiras` | família | 370 | 0,14 | `/advogado-familia-porto-seguro` |
| `/advogado-familia-camacari` | família | 312 | 0,07 | `/advogado-familia-juazeiro` |
| `/advogado-familia-feira-de-santana` | família | 397 | 0,19 | `/advogado-familia-salvador` |
| `/advogado-familia-ilheus` | família | 373 | 0,10 | `/advogado-familia-barreiras` |
| `/advogado-familia-itabuna` | família | 355 | 0,17 | `/advogado-familia-juazeiro` |
| `/advogado-familia-juazeiro` | família | 379 | 0,17 | `/advogado-familia-itabuna` |
| `/advogado-familia-lauro-de-freitas` | família | 377 | 0,07 | `/advogado-familia-feira-de-santana` |
| `/advogado-familia-porto-seguro` | família | 330 | 0,14 | `/advogado-familia-barreiras` |
| `/advogado-familia-salvador` | família | 357 | 0,19 | `/advogado-familia-feira-de-santana` |
| `/advogado-familia-vitoria-da-conquista` | família | 364 | 0,15 | `/advogado-familia-itabuna` |
| `/advogado-criminal-barreiras` | penal | 355 | 0,21 | `/advogado-criminal-ilheus` |
| `/advogado-criminal-camacari` | penal | 326 | 0,05 | `/advogado-criminal-lauro-de-freitas` |
| `/advogado-criminal-feira-de-santana` | penal | 426 | 0,19 | `/advogado-criminal-itabuna` |
| `/advogado-criminal-ilheus` | penal | 344 | 0,21 | `/advogado-criminal-barreiras` |
| `/advogado-criminal-itabuna` | penal | 354 | 0,26 | `/advogado-criminal-porto-seguro` |
| `/advogado-criminal-juazeiro` | penal | 389 | 0,18 | `/advogado-criminal-barreiras` |
| `/advogado-criminal-lauro-de-freitas` | penal | 392 | 0,09 | `/advogado-criminal-barreiras` |
| `/advogado-criminal-porto-seguro` | penal | 379 | 0,26 | `/advogado-criminal-itabuna` |
| `/advogado-criminal-salvador` | penal | 409 | 0,07 | `/advogado-criminal-barreiras` |
| `/advogado-criminal-vitoria-da-conquista` | penal | 398 | 0,18 | `/advogado-criminal-porto-seguro` |

### Artigos locais de consumidor (8)

| Endereço | Área | Palavras | Similaridade máx. | Mais parecida |
|---|---|---:|---:|---|
| `/artigos/consumidor/cobranca-indevida-feira-de-santana` | consumidor | 496 | 0,14 | `/artigos/consumidor/cobranca-indevida-jequie` |
| `/artigos/consumidor/cobranca-indevida-jequie` | consumidor | 455 | 0,19 | `/artigos/consumidor/cobranca-indevida-juazeiro` |
| `/artigos/consumidor/cobranca-indevida-juazeiro` | consumidor | 499 | 0,19 | `/artigos/consumidor/cobranca-indevida-jequie` |
| `/artigos/consumidor/fraude-bancaria-ilheus` | consumidor | 490 | 0,13 | `/artigos/consumidor/golpe-pix-salvador` |
| `/artigos/consumidor/nome-negativado-barreiras` | consumidor | 470 | 0,25 | `/artigos/consumidor/nome-negativado-itabuna` |
| `/artigos/consumidor/nome-negativado-itabuna` | consumidor | 493 | 0,25 | `/artigos/consumidor/nome-negativado-barreiras` |
| `/artigos/consumidor/produto-defeituoso-feira-de-santana` | consumidor | 492 | 0,07 | `/artigos/consumidor/cobranca-indevida-feira-de-santana` |
| `/artigos/consumidor/produto-defeituoso-lauro-freitas` | consumidor | 455 | 0,07 | `/artigos/consumidor/produto-defeituoso-feira-de-santana` |

### Liminares de plano de saúde (7)

| Endereço | Área | Palavras | Similaridade máx. | Mais parecida |
|---|---|---:|---:|---|
| `/liminar-cirurgia-bariatrica` | consumidor | 228 | 0,08 | `/liminar-cirurgia-negada` |
| `/liminar-cirurgia-cardiaca` | consumidor | 222 | 0,13 | `/liminar-cirurgia-negada` |
| `/liminar-cirurgia-negada` | consumidor | 209 | 0,13 | `/liminar-cirurgia-cardiaca` |
| `/liminar-cirurgia-olhos` | consumidor | 215 | 0,08 | `/liminar-cirurgia-ortopedica` |
| `/liminar-cirurgia-ortopedica` | consumidor | 229 | 0,08 | `/liminar-cirurgia-olhos` |
| `/liminar-neurocirurgia` | consumidor | 219 | 0,11 | `/liminar-cirurgia-cardiaca` |
| `/liminar-tratamento-cancer` | consumidor | 245 | 0,09 | `/liminar-neurocirurgia` |

### Perguntas de consumidor (57)

| Endereço | Área | Palavras | Similaridade máx. | Mais parecida |
|---|---|---:|---:|---|
| `/perguntas/atraso-entrega-produto-comprado-online` | consumidor | 194 | 0,02 | `/perguntas/cartao-clonado-quem-paga` |
| `/perguntas/bagagem-extraviada-indenizacao` | consumidor | 268 | 0,07 | `/perguntas/bagagem-extraviada-quanto-receber` |
| `/perguntas/bagagem-extraviada-quanto-receber` | consumidor | 278 | 0,07 | `/perguntas/bagagem-extraviada-indenizacao` |
| `/perguntas/cartao-clonado-quem-paga` | consumidor | 211 | 0,04 | `/perguntas/processar-banco-emprestimo-nao-autorizado` |
| `/perguntas/cobranca-divida-prescrita-prazo` | consumidor | 301 | 0,03 | `/perguntas/como-cobrar-divida-pessoa-nao-paga` |
| `/perguntas/cobranca-indevida-devolucao-em-dobro` | consumidor | 155 | 0,02 | `/perguntas/cobranca-indevida-feira-santana` |
| `/perguntas/cobranca-indevida-feira-santana` | consumidor | 277 | 0,06 | `/perguntas/produto-defeituoso-feira-santana` |
| `/perguntas/cobranca-indevida-juazeiro-bahia` | consumidor | 258 | 0,05 | `/perguntas/cobranca-indevida-feira-santana` |
| `/perguntas/como-processar-empresa-salvador` | consumidor | 290 | 0,05 | `/perguntas/juizado-especial-salvador-onde-fica` |
| `/perguntas/compra-online-produto-nao-chegou` | consumidor | 254 | 0,03 | `/perguntas/como-processar-empresa-salvador` |
| `/perguntas/contrato-fidelidade-multa-cancelamento` | consumidor | 231 | 0,02 | `/perguntas/empresa-pode-cobrar-taxa-cancelamento` |
| `/perguntas/direito-arrependimento-compra-online` | consumidor | 255 | 0,09 | `/perguntas/prazo-direito-arrependimento-7-dias` |
| `/perguntas/empresa-pode-cobrar-taxa-cancelamento` | consumidor | 264 | 0,02 | `/perguntas/prazo-direito-arrependimento-7-dias` |
| `/perguntas/fraude-bancaria-ilheus` | consumidor | 251 | 0,04 | `/perguntas/golpe-pix-salvador-como-recuperar` |
| `/perguntas/garantia-produto-prazo-legal` | consumidor | 241 | 0,02 | `/perguntas/produto-defeituoso-prazo-troca` |
| `/perguntas/golpe-pix-banco-devolve-dinheiro` | consumidor | 270 | 0,09 | `/perguntas/golpe-pix-salvador-como-recuperar` |
| `/perguntas/golpe-pix-salvador-como-recuperar` | consumidor | 317 | 0,09 | `/perguntas/golpe-pix-banco-devolve-dinheiro` |
| `/perguntas/internet-velocidade-abaixo-contratado` | consumidor | 265 | 0,00 | `/perguntas/direito-arrependimento-compra-online` |
| `/perguntas/juizado-especial-camacari` | consumidor | 282 | 0,14 | `/perguntas/juizado-especial-itabuna` |
| `/perguntas/juros-abusivos-emprestimo-banco` | consumidor | 281 | 0,01 | `/perguntas/processar-banco-emprestimo-nao-autorizado` |
| `/perguntas/loja-pode-negar-troca-sem-nota-fiscal` (13 visitas em 90 dias até 28/12, todas as origens) | consumidor | 135 | 0,01 | `/perguntas/como-processar-empresa-salvador` |
| `/perguntas/meu-nome-foi-negativado-sem-dever` | consumidor | 221 | 0,04 | `/perguntas/nome-negativado-indevidamente-salvador` |
| `/perguntas/meu-voo-foi-cancelado-direitos` | consumidor | 278 | 0,08 | `/perguntas/quanto-ganho-indenizacao-voo-cancelado` |
| `/perguntas/nome-negativado-indevidamente-indenizacao` | consumidor | 226 | 0,04 | `/perguntas/nome-negativado-indevidamente-salvador` |
| `/perguntas/nome-negativado-indevidamente-salvador` | consumidor | 315 | 0,12 | `/perguntas/nome-negativado-itabuna-bahia` |
| `/perguntas/nome-negativado-itabuna-bahia` | consumidor | 280 | 0,12 | `/perguntas/nome-negativado-indevidamente-salvador` |
| `/perguntas/nome-sujo-quanto-tempo-limpar` | consumidor | 235 | 0,02 | `/perguntas/cartao-clonado-quem-paga` |
| `/perguntas/operadora-cobranca-servico-nao-contratado` | consumidor | 216 | 0,06 | `/perguntas/servico-nao-contratado-cobrado-fatura` |
| `/perguntas/overbooking-direitos-passageiro` | consumidor | 275 | 0,06 | `/perguntas/voo-atrasado-mais-4-horas-direitos` |
| `/perguntas/plano-saude-negou-cirurgia` | consumidor | 339 | 0,17 | `/perguntas/plano-saude-negou-cirurgia-salvador` |
| `/perguntas/plano-saude-negou-cirurgia-salvador` | consumidor | 365 | 0,17 | `/perguntas/plano-saude-negou-exame-vitoria-conquista` |
| `/perguntas/plano-saude-negou-exame-vitoria-conquista` | consumidor | 341 | 0,17 | `/perguntas/plano-saude-negou-cirurgia-salvador` |
| `/perguntas/plano-saude-pode-ter-carencia-emergencia` | consumidor | 241 | 0,24 | `/perguntas/plano-saude-prazo-carencia-urgencia` |
| `/perguntas/plano-saude-prazo-carencia-urgencia` | consumidor | 240 | 0,24 | `/perguntas/plano-saude-pode-ter-carencia-emergencia` |
| `/perguntas/prazo-direito-arrependimento-7-dias` | consumidor | 228 | 0,09 | `/perguntas/direito-arrependimento-compra-online` |
| `/perguntas/prazo-reclamar-defeito-produto` | consumidor | 136 | 0,01 | `/perguntas/produto-defeituoso-prazo-troca` |
| `/perguntas/processar-banco-emprestimo-nao-autorizado` | consumidor | 208 | 0,04 | `/perguntas/cartao-clonado-quem-paga` |
| `/perguntas/procon-barreiras-bahia` | consumidor | 182 | 0,08 | `/perguntas/procon-juazeiro-bahia` |
| `/perguntas/procon-camacari-bahia` | consumidor | 231 | 0,11 | `/perguntas/procon-jequie-bahia` |
| `/perguntas/procon-feira-de-santana-endereco` | consumidor | 224 | 0,14 | `/perguntas/procon-ilheus-bahia` |
| `/perguntas/procon-ilheus-bahia` | consumidor | 204 | 0,22 | `/perguntas/procon-itabuna-bahia` |
| `/perguntas/procon-itabuna-bahia` | consumidor | 195 | 0,22 | `/perguntas/procon-ilheus-bahia` |
| `/perguntas/procon-jequie-bahia` | consumidor | 208 | 0,19 | `/perguntas/procon-juazeiro-bahia` |
| `/perguntas/procon-juazeiro-bahia` | consumidor | 189 | 0,19 | `/perguntas/procon-jequie-bahia` |
| `/perguntas/procon-lauro-de-freitas` | consumidor | 216 | 0,07 | `/perguntas/produto-defeituoso-lauro-freitas` |
| `/perguntas/procon-salvador-endereco-telefone` | consumidor | 269 | 0,08 | `/perguntas/procon-camacari-bahia` |
| `/perguntas/procon-vitoria-da-conquista` | consumidor | 227 | 0,15 | `/perguntas/procon-jequie-bahia` |
| `/perguntas/produto-defeituoso-feira-santana` | consumidor | 248 | 0,14 | `/perguntas/produto-defeituoso-lauro-freitas` |
| `/perguntas/produto-defeituoso-lauro-freitas` | consumidor | 235 | 0,14 | `/perguntas/produto-defeituoso-feira-santana` |
| `/perguntas/produto-defeituoso-prazo-troca` | consumidor | 135 | 0,02 | `/perguntas/garantia-produto-prazo-legal` |
| `/perguntas/quanto-ganho-indenizacao-voo-cancelado` | consumidor | 216 | 0,08 | `/perguntas/meu-voo-foi-cancelado-direitos` |
| `/perguntas/reajuste-abusivo-plano-saude` | consumidor | 289 | 0,00 | `/perguntas/auxilio-doenca-pode-virar-aposentadoria-invalidez` |
| `/perguntas/recall-carro-nao-fiz-posso-processar` | consumidor | 248 | 0,00 | `/perguntas/processar-banco-emprestimo-nao-autorizado` |
| `/perguntas/servico-nao-contratado-cobrado-fatura` | consumidor | 201 | 0,06 | `/perguntas/operadora-cobranca-servico-nao-contratado` |
| `/perguntas/tjba-demora-processo-consumidor` | consumidor | 293 | 0,10 | `/perguntas/quanto-tempo-demora-processo-judicial` |
| `/perguntas/voo-atrasado-mais-4-horas-direitos` | consumidor | 247 | 0,10 | `/perguntas/voo-cancelado-aeroporto-salvador` |
| `/perguntas/voo-cancelado-aeroporto-salvador` | consumidor | 341 | 0,10 | `/perguntas/voo-atrasado-mais-4-horas-direitos` |

### Perguntas cíveis (12)

| Endereço | Área | Palavras | Similaridade máx. | Mais parecida |
|---|---|---:|---:|---|
| `/perguntas/como-cobrar-divida-pessoa-nao-paga` | cível | 226 | 0,03 | `/perguntas/cobranca-divida-prescrita-prazo` |
| `/perguntas/como-fazer-testamento` | cível | 231 | 0,00 | nenhuma (0 trechos em comum) |
| `/perguntas/como-funciona-processo-inventario` | cível | 252 | 0,06 | `/perguntas/como-funciona-inventario-extrajudicial` |
| `/perguntas/fiador-pode-sair-contrato-aluguel` | cível | 141 | 0,00 | nenhuma (0 trechos em comum) |
| `/perguntas/imovel-alugado-defeito-quem-paga-conserto` | cível | 250 | 0,00 | `/perguntas/pai-nao-paga-pensao-pode-perder-guarda` |
| `/perguntas/juizado-especial-feira-de-santana` | cível | 283 | 0,19 | `/perguntas/juizado-especial-salvador-onde-fica` |
| `/perguntas/juizado-especial-itabuna` | cível | 234 | 0,14 | `/perguntas/juizado-especial-feira-de-santana` |
| `/perguntas/juizado-especial-salvador-onde-fica` | cível | 307 | 0,19 | `/perguntas/juizado-especial-feira-de-santana` |
| `/perguntas/juizado-especial-vitoria-conquista` | cível | 261 | 0,14 | `/perguntas/juizado-especial-feira-de-santana` |
| `/perguntas/posso-processar-promessa-nao-cumprida` | cível | 133 | 0,00 | `/perguntas/atraso-entrega-produto-comprado-online` |
| `/perguntas/prazo-para-abrir-inventario` | cível | 215 | 0,02 | `/perguntas/como-funciona-processo-inventario` |
| `/perguntas/resolver-disputas-sem-ir-justica` | cível | 132 | 0,00 | nenhuma (0 trechos em comum) |

### Perguntas de família (10)

| Endereço | Área | Palavras | Similaridade máx. | Mais parecida |
|---|---|---:|---:|---|
| `/perguntas/como-calcular-pensao-alimenticia` | família | 248 | 0,00 | nenhuma (0 trechos em comum) |
| `/perguntas/como-funciona-guarda-compartilhada` | família | 112 | 0,00 | nenhuma (0 trechos em comum) |
| `/perguntas/como-funciona-inventario-extrajudicial` | família | 245 | 0,06 | `/perguntas/como-funciona-processo-inventario` |
| `/perguntas/divorcio-cartorio-salvador` | família | 356 | 0,03 | `/perguntas/quanto-tempo-demora-divorcio` |
| `/perguntas/mudar-nome-filho-sem-autorizacao-pai` | família | 128 | 0,00 | nenhuma (0 trechos em comum) |
| `/perguntas/o-que-e-alienacao-parental` | família | 267 | 0,00 | `/perguntas/plano-saude-negou-cirurgia-salvador` |
| `/perguntas/pai-nao-paga-pensao-pode-perder-guarda` | família | 127 | 0,00 | `/perguntas/inss-negou-beneficio-o-que-fazer` |
| `/perguntas/posso-pedir-revisao-pensao-alimenticia` | família | 124 | 0,00 | nenhuma (0 trechos em comum) |
| `/perguntas/quanto-tempo-demora-divorcio` | família | 274 | 0,03 | `/perguntas/divorcio-cartorio-salvador` |
| `/perguntas/uniao-estavel-tempo-direito-heranca` | família | 197 | 0,00 | nenhuma (0 trechos em comum) |

### Perguntas penais (4)

| Endereço | Área | Palavras | Similaridade máx. | Mais parecida |
|---|---|---:|---:|---|
| `/perguntas/fui-chamado-delegacia-preciso-advogado` | penal | 183 | 0,01 | `/perguntas/o-que-e-justica-gratuita` |
| `/perguntas/o-que-e-habeas-corpus` | penal | 139 | 0,00 | nenhuma (0 trechos em comum) |
| `/perguntas/qual-diferenca-flagrante-preventiva` | penal | 147 | 0,00 | nenhuma (0 trechos em comum) |
| `/perguntas/quanto-tempo-ficha-fica-limpa` | penal | 300 | 0,00 | `/perguntas/juizado-especial-itabuna` |

Nas liminares, a página React acrescenta uma lista de quatro direitos (cerca de 40 palavras) que não está no HTML pré-montado; nenhuma chega perto de 500 com ela.

## KEEP-OFF-FOCUS: artigos longos e únicos fora do foco (37)

Ficam até haver decisão. Pelo SEO-LOOP.md (28/12), quase todas as 226 impressões dos últimos 3 meses vieram de artigos de consumidor e penal, no começo de novembro; a anotação não diz de quais.

| Endereço | Área | Palavras | Similaridade máx. |
|---|---|---:|---:|
| `/artigos/consumidor/conta-de-luz-coelba-alta` | consumidor | 1.824 | 0,01 |
| `/artigos/consumidor/desistencia-consorcio-como-receber-dinheiro-de-volta` | consumidor | 1.387 | 0,03 |
| `/artigos/consumidor/plano-saude-negativa-cobertura` | consumidor | 1.209 | 0,01 |
| `/artigos/consumidor/reclamacao-procon-bahia-consumidor-gov` | consumidor | 1.197 | 0,01 |
| `/artigos/consumidor/revisional-contrato-bancario-juros-abusivos` | consumidor | 1.188 | 0,00 |
| `/artigos/consumidor/atraso-entrega-imovel-direitos` | consumidor | 1.165 | 0,00 |
| `/artigos/consumidor/sinal-pago-nao-devolvido-o-que-fazer` | consumidor | 1.151 | 0,01 |
| `/artigos/consumidor/atraso-cancelamento-voo-direitos` | consumidor | 1.130 | 0,01 |
| `/artigos/consumidor/negativacao-indevida-spc-serasa` | consumidor | 1.079 | 0,01 |
| `/artigos/consumidor/golpe-pix-como-recuperar-dinheiro` | consumidor | 1.068 | 0,03 |
| `/artigos/consumidor/cobranca-indevida-restituicao-dobro` | consumidor | 1.060 | 0,01 |
| `/artigos/consumidor/direito-arrependimento-compras-online-7-dias` | consumidor | 1.039 | 0,01 |
| `/artigos/consumidor/overbooking-extravio-bagagem` | consumidor | 1.034 | 0,01 |
| `/artigos/familia/execucao-alimentos-prisao-penhora` | família | 1.727 | 0,01 |
| `/artigos/familia/regime-de-bens` | família | 1.607 | 0,01 |
| `/artigos/familia/divorcio-consensual` | família | 1.513 | 0,01 |
| `/artigos/familia/regulamentacao-de-visitas` | família | 1.512 | 0,01 |
| `/artigos/familia/pensao-alimenticia-maior-de-18-anos` | família | 1.129 | 0,00 |
| `/artigos/familia/guarda-filhos-compartilhada-unilateral` | família | 1.065 | 0,01 |
| `/artigos/familia/avos-podem-pedir-guarda-netos` | família | 1.005 | 0,01 |
| `/artigos/penal/furto` | penal | 2.106 | 0,03 |
| `/artigos/penal/prisao-preventiva` | penal | 1.686 | 0,00 |
| `/artigos/penal/lesao-corporal` | penal | 1.682 | 0,06 |
| `/artigos/penal/roubo` | penal | 1.670 | 0,03 |
| `/artigos/penal/receptacao` | penal | 1.617 | 0,02 |
| `/artigos/penal/crime-hediondo-o-que-e` | penal | 1.486 | 0,01 |
| `/artigos/penal/saida-temporaria-saidinha` | penal | 1.436 | 0,01 |
| `/artigos/penal/crime-de-ameaca` | penal | 1.434 | 0,06 |
| `/artigos/penal/inquerito-policial` | penal | 1.404 | 0,01 |
| `/artigos/penal/antecedentes-criminais-bahia` | penal | 1.374 | 0,00 |
| `/artigos/penal/estelionato-golpes-fraudes` | penal | 1.177 | 0,01 |
| `/artigos/penal/boletim-de-ocorrencia-online-bahia` | penal | 1.091 | 0,00 |
| `/artigos/penal/prisao-flagrante-direitos` | penal | 1.070 | 0,01 |
| `/artigos/penal/habeas-corpus` | penal | 1.067 | 0,00 |
| `/artigos/civil/usucapiao-aquisicao-imovel` | cível | 1.417 | 0,00 |
| `/artigos/civil/precatorio-estado-da-bahia-servidor-falecido-herdeiros` | cível | 1.228 | 0,06 |
| `/artigos/civil/citacao-por-edital-o-que-fazer` | cível | 1.134 | 0,00 |

## REVISAR: fora do foco, mas a regra não alcança (69)

A regra pedida não cobre estas páginas. Ficam listadas para a decisão não deixar buraco.

### Artigos locais com pouco mais de 500 palavras (8)

São da mesma família das 8 candidatas (16 artigos locais de consumidor, de 455 a 770 palavras); ficaram de fora só por passar do corte (523 a 770 palavras). Se a ideia é tratar o molde, o natural é decidir os 16 juntos.

| Endereço | Tipo | Área | Palavras | Similaridade máx. | Observação |
|---|---|---|---:|---:|---|
| `/artigos/consumidor/cobranca-indevida-salvador` | artigo-local | consumidor | 523 | 0,13 |  |
| `/artigos/consumidor/plano-saude-negou-camacari` | artigo-local | consumidor | 533 | 0,15 | 2 visitas da busca em 90 dias até 08/11 |
| `/artigos/consumidor/produto-defeituoso-salvador` | artigo-local | consumidor | 590 | 0,04 |  |
| `/artigos/consumidor/plano-saude-negou-vitoria-conquista` | artigo-local | consumidor | 590 | 0,20 |  |
| `/artigos/consumidor/nome-negativado-salvador` | artigo-local | consumidor | 594 | 0,18 |  |
| `/artigos/consumidor/golpe-pix-salvador` | artigo-local | consumidor | 609 | 0,13 |  |
| `/artigos/consumidor/plano-saude-negou-salvador` | artigo-local | consumidor | 708 | 0,20 |  |
| `/artigos/consumidor/voo-cancelado-salvador` | artigo-local | consumidor | 770 | 0,06 |  |

### Landings de assunto e páginas de área fora do foco (12)

Quatro landings de consumidor são as páginas mais rasas do site: o HTML pré-montado tem de 20 a 30 palavras, e a versão React (título, subtítulo e quatro direitos, sem perguntas) fica em torno de 60 a 80. Se o critério é "fora do foco e raso", elas se encaixam melhor que muitas candidatas; só ficaram fora porque a regra não inclui landings. `/advogado-cartao-consignado` fala com quem tem desconto no benefício do INSS: o assunto é bancário, mas o público é o do foco.

| Endereço | Tipo | Área | Palavras | Similaridade máx. | Observação |
|---|---|---|---:|---:|---|
| `/advogado-plano-saude-cobertura-negada` | área | consumidor | 20 | 0,00 | rasa também depois do JavaScript |
| `/advogado-negativacao-indevida` | área | consumidor | 25 | 0,01 | rasa também depois do JavaScript |
| `/fraude-bancaria` | área | consumidor | 29 | 0,00 | rasa também depois do JavaScript |
| `/advogado-cobranca-indevida` | área | consumidor | 30 | 0,01 | rasa também depois do JavaScript |
| `/advogado-problemas-voo` | área | consumidor | 148 | 0,01 |  |
| `/advogado-cartao-consignado` | área | consumidor | 204 | 0,01 | público do INSS (desconto no benefício) |
| `/advogado-produto-defeituoso` | área | consumidor | 279 | 0,01 |  |
| `/advogado-civil` | área | cível | 135 | 0,06 |  |
| `/advogado-consumidor` | área | consumidor | 139 | 0,08 |  |
| `/advogado-criminal` | área | penal | 130 | 0,04 |  |
| `/advogado-familia` | área | família | 137 | 0,04 |  |
| `/criminal` | área | penal | 25 | 0,00 | HTML pré-montado só com título e chamada; a página React tem mais texto |

### Artigos fora do foco com menos de 1.000 palavras (26)

Nenhum é curto (743 a 994 palavras) nem repetido. A regra só não diz o que fazer com eles.

| Endereço | Tipo | Área | Palavras | Similaridade máx. | Observação |
|---|---|---|---:|---:|---|
| `/artigos/consumidor/nova-lei-consorcio-devolucao-2026` | artigo | consumidor | 743 | 0,03 |  |
| `/artigos/consumidor/telefonia-internet-problemas` | artigo | consumidor | 829 | 0,02 |  |
| `/artigos/consumidor/cancelamento-consorcio-como-fazer` | artigo | consumidor | 833 | 0,03 |  |
| `/artigos/consumidor/parei-de-pagar-consorcio-e-agora` | artigo | consumidor | 834 | 0,03 |  |
| `/artigos/consumidor/tarifas-bancarias-abusivas` | artigo | consumidor | 850 | 0,02 |  |
| `/artigos/consumidor/produto-defeito-troca-reembolso` | artigo | consumidor | 932 | 0,01 |  |
| `/artigos/consumidor/terminei-de-pagar-consorcio-e-agora` | artigo | consumidor | 933 | 0,02 | 3 das 5 primeiras impressões do domínio, 05 a 07/11 |
| `/artigos/consumidor/cartao-clonado-responsabilidade-banco` | artigo | consumidor | 968 | 0,03 |  |
| `/artigos/familia/testamento-tipos-validade` | artigo | família | 844 | 0,00 |  |
| `/artigos/familia/revisao-pensao-alimenticia-2025` | artigo | família | 855 | 0,00 |  |
| `/artigos/familia/reconhecimento-paternidade` | artigo | família | 861 | 0,01 |  |
| `/artigos/familia/uniao-estavel-direitos` | artigo | família | 906 | 0,01 |  |
| `/artigos/familia/inventario-heranca` | artigo | família | 930 | 0,01 |  |
| `/artigos/familia/divorcio-litigioso` | artigo | família | 964 | 0,01 |  |
| `/artigos/familia/pensao-alimenticia` | artigo | família | 994 | 0,01 |  |
| `/artigos/penal/calunia-difamacao-injuria` | artigo | penal | 913 | 0,00 |  |
| `/artigos/penal/violencia-domestica` | artigo | penal | 946 | 0,01 |  |
| `/artigos/penal/crimes-transito-embriaguez-volante` | artigo | penal | 984 | 0,01 |  |
| `/artigos/civil/despejo-falta-pagamento` | artigo | cível | 821 | 0,00 |  |
| `/artigos/civil/erro-medico-indenizacao` | artigo | cível | 840 | 0,01 |  |
| `/artigos/civil/juizado-especial-pequenas-causas` | artigo | cível | 843 | 0,01 |  |
| `/artigos/civil/cobranca` | artigo | cível | 853 | 0,01 |  |
| `/artigos/civil/acidente-transito-indenizacao` | artigo | cível | 854 | 0,01 |  |
| `/artigos/civil/danos-morais` | artigo | cível | 879 | 0,01 |  |
| `/artigos/civil/contratos-distrato-rescisao` | artigo | cível | 892 | 0,01 |  |
| `/artigos/civil/processar-vizinho-barulho-danos-morais` | artigo | cível | 895 | 0,01 |  |

### Blog (13)

Os 12 posts são longos e únicos, por isso não entraram como candidatos. O `/blog` é só o índice deles; se os posts saírem do Google, o índice pode ir junto. Atenção: no HTML pré-montado dos 12 posts o código HTML aparece como texto (ver Anomalias); as palavras acima já descontam esses restos e batem com o texto de `src/data/blog-posts.ts`.

| Endereço | Tipo | Área | Palavras | Similaridade máx. | Observação |
|---|---|---|---:|---:|---|
| `/blog` | other | consumidor | 3 | 0,00 | índice do blog |
| `/blog/acoes-bancos-tarifas-abusivas` | blog | consumidor | 747 | 0,02 |  |
| `/blog/cobranca-indevida-mensalidade-escolar` | blog | consumidor | 909 | 0,02 |  |
| `/blog/como-recorrer-multa-transito-indevida` | blog | cível | 955 | 0,01 | categoria Trânsito |
| `/blog/consorcio-desistencia-direitos-consumidor` | blog | consumidor | 1.142 | 0,02 |  |
| `/blog/direitos-consumidor-compras-online` | blog | consumidor | 1.063 | 0,04 |  |
| `/blog/garantias-compras-online-produto-errado` | blog | consumidor | 668 | 0,04 |  |
| `/blog/problemas-pacotes-viagem-cancelamento` | blog | consumidor | 1.342 | 0,02 | 1 visita da busca em 30 dias até 09/11 |
| `/blog/problemas-telecomunicacoes-cobranca-indevida` | blog | consumidor | 652 | 0,03 |  |
| `/blog/produto-defeito-troca-devolucao` | blog | consumidor | 802 | 0,03 |  |
| `/blog/recall-veiculos-indenizacao-consumidor` | blog | consumidor | 1.134 | 0,02 | 14 visitas em 90 dias até 28/12, todas as origens |
| `/blog/responsabilidade-marketplace-compra-problema` | blog | consumidor | 623 | 0,03 |  |
| `/blog/superendividamento-negociar-dividas` | blog | consumidor | 1.181 | 0,02 |  |

### Guias e calculadoras fora do foco (10)

| Endereço | Tipo | Área | Palavras | Similaridade máx. | Observação |
|---|---|---|---:|---:|---|
| `/calculadora-aluguel-atrasado` | calculadora | cível | 145 | 0,00 | ferramenta; o texto é curto por natureza |
| `/calculadora-atualizacao-divida` | calculadora | cível | 132 | 0,00 | ferramenta; o texto é curto por natureza |
| `/calculadora-devolucao-dobro` | calculadora | consumidor | 28 | 0,00 | HTML pré-montado quase vazio; a calculadora aparece com o JavaScript |
| `/calculadora-partilha-bens` | calculadora | família | 129 | 0,00 | ferramenta; o texto é curto por natureza |
| `/calculadora-pensao` | calculadora | família | 133 | 0,01 | ferramenta; o texto é curto por natureza |
| `/como-conferir-precatorio-de-familiar-falecido` | guia | cível | 181 | 0,00 | precatório, frente ativa do escritório; não é programática |
| `/guia/consumidor` | guia | consumidor | 2.604 | 0,00 | guia pilar longo |
| `/guia/criminal` | guia | penal | 2.613 | 0,00 | guia pilar longo |
| `/guia/familia` | guia | família | 2.549 | 0,00 | guia pilar longo |
| `/vender-precatorio-o-que-saber-antes` | guia | cível | 262 | 0,00 | precatório, frente ativa do escritório; não é programática |

## Anomalias de canonical e noindex

Nenhuma página com canonical diferente do próprio endereço (0), nenhuma com noindex (0), nenhum cabeçalho X-Robots-Tag, nenhum redirecionamento (0) e todas responderam 200 (373 de 373). Todas trazem uma única meta robots, "index, follow". O robots.txt não bloqueia nenhuma das candidatas, então um noindex futuro seria lido pelo Google.

A única exceção é a home (`/`), sem canonical no HTML pré-montado. É de propósito: o mesmo arquivo serve de reserva para endereços sem HTML próprio (`noCanonical` em `scripts/vite-plugin-static-seo.ts`). Depois do JavaScript, `src/pages/Index.tsx` põe `https://riccioadvocacia.online`, que é o mesmo endereço.

Este levantamento lê o HTML sem JavaScript. A conferência no navegador (item 37 do SEO-LOOP.md, 28/12) cobriu só as 122 páginas de trabalhista e INSS; as de fora do foco não foram abertas assim. Foi depois do JavaScript que 6 liminares chegaram a apontar o canonical para outro domínio. Para cobrir esse ponto sem abrir o navegador, li os 129 arquivos JavaScript publicados: as 7 liminares apontam para o próprio endereço, e nenhum canonical escrito por extenso usa outro domínio (o único "advogadoja.com" é o e-mail contato@advogadoja.com.br, em `src/lib/prev-config.ts`). Os canonicals montados por modelo também usam o domínio certo: perguntas, artigos e cidade-área saem do mesmo código das páginas do foco que passaram na conferência, e os dois modelos só de fora do foco apontam para o próprio endereço (`src/pages/LocalSEOArticle.tsx` nos artigos locais, `src/pages/BlogArticle.tsx` nos posts do blog).

### Outras coisas técnicas que apareceram

No HTML pré-montado dos 12 posts do `/blog`, o código HTML aparece como texto: o leitor sem JavaScript (Bing, robôs de IA, a primeira leitura do Google) vê coisas como `<p class="mb-4"Uma multa...`. A causa está em `scripts/vite-plugin-static-seo.ts`: os posts são HTML e passam por `mdParagraphs`, feita para Markdown, que apaga o `>` e escapa o `<`. Depois do JavaScript a página aparece certa.

`/advogado-trabalhista` e `/advogado-trabalhista-online` têm o mesmo h1 no HTML pré-montado ("Advogado Trabalhista Online") e títulos que começam igual. Na landing, o h1 pré-montado é tirado do título; o da versão React é "Demitido? Entenda os seus direitos". As duas disputam a mesma busca.

Títulos repetidos entre páginas: 0. Meta descriptions repetidas: 0. Todas as páginas têm um título, uma meta description e um h1.

Para quem for aplicar o noindex: o `index.html` base traz `<meta name="robots" content="index, follow" />` sem `data-rh`, e `renderHtml` não tira essa tag. Uma página marcada com noindex ficaria com as duas. O Google obedece à mais restritiva, então funcionaria, mas o limpo é tirar a tag base nessas páginas.

## Grupos mais repetidos

Média da similaridade de todos os pares dentro de cada família de molde (3 páginas ou mais). A coluna "sem cidade" troca o nome da cidade por um marcador.

| Família | Páginas | Média | Par mais parecido | Média sem cidade | Palavras (mediana) | Recomendação |
|---|---:|---:|---:|---:|---:|---|
| Cidades (`/advogado/<cidade>`) | 12 | 0,49 | 0,54 | 0,72 | 230 | KEEP 12 |
| Perguntas de Juizado Especial | 5 | 0,12 | 0,19 | 0,13 | 282 | NOINDEX-CANDIDATE 5 |
| Cidade-área criminal | 10 | 0,10 | 0,26 | 0,11 | 384 | NOINDEX-CANDIDATE 10 |
| Liminares de plano de saúde | 7 | 0,07 | 0,13 | 0,07 | 222 | NOINDEX-CANDIDATE 7 |
| Cidade-área família | 10 | 0,07 | 0,19 | 0,07 | 367 | NOINDEX-CANDIDATE 10 |
| Cidade-área trabalhista | 10 | 0,06 | 0,17 | 0,07 | 364 | KEEP 10 |
| Perguntas de Procon por cidade | 10 | 0,06 | 0,22 | 0,08 | 212 | NOINDEX-CANDIDATE 10 |
| Cidade-área previdenciário | 10 | 0,06 | 0,17 | 0,07 | 371 | KEEP 10 |

O núcleo das cidades: 9 páginas ligadas entre si com 0,50 ou mais (média 0,51; 0,75 sem o nome da cidade): `/advogado/alagoinhas`, `/advogado/barreiras`, `/advogado/camacari`, `/advogado/feira-de-santana`, `/advogado/ilheus`, `/advogado/itabuna`, `/advogado/jequie`, `/advogado/juazeiro`, `/advogado/vitoria-da-conquista`. O texto próprio de cada cidade é uma frase de contexto, a linha dos tribunais e três itens de "Destaques da região"; a chamada e as três perguntas com resposta são as mesmas, com o nome da cidade trocado (`src/data/city-page.ts`).

Fora das cidades, nenhuma família de 3 páginas ou mais passa de 0,12 de média (o par das Varas do Trabalho, Salvador e Feira de Santana, fica em 0,19): as páginas de cidade-área, os artigos locais e as perguntas de Procon foram escritos um a um.

## Para a decisão

A medida foi feita no HTML sem JavaScript. Depois do JavaScript o Google vê a página React, que acrescenta cabeçalho, rodapé e chamadas iguais em todas as páginas: a similaridade só pode subir, nunca cair, e o texto próprio de cada página continua o mesmo (a não ser nas landings de componente, comentadas acima).

Quatro páginas de fora do foco aparecem com algum sinal em `SEO-MEDICAO.md`: `/perguntas/loja-pode-negar-troca-sem-nota-fiscal` (candidata; 13 visitas em 90 dias, somando todas as origens), `/blog/recall-veiculos-indenizacao-consumidor` (REVISAR; 14), `/artigos/consumidor/plano-saude-negou-camacari` (REVISAR; 2 visitas da busca até 08/11) e `/artigos/consumidor/terminei-de-pagar-consorcio-e-agora` (REVISAR; 3 das 5 primeiras impressões do domínio). Nenhum desses números separa robô de gente; servem só de aviso.

Sitemap e páginas lidos em 28/12/2026. Os scripts deste levantamento ficaram na pasta temporária da sessão, que pode ser apagada; para repetir a medida depois do noindex, vale guardá-los no repositório.
