# Passos que só o Dr. Gilberto pode fazer

Tudo o que dependia do código já está no GitHub. Estes passos precisam da sua conta, assinatura ou pagamento.

## 2-A. Rodada de 28/12/2026 (loop do tráfego orgânico)
**Resumo (29/12/2026, 12h21): publicado.** Com o seu "publique vamos", publiquei no Lovable a versão do GitHub de 29/12 (commit 39e924b). Conferido no site no ar: o calendário do INSS de 2027 e o que muda em 2027 no INSS e no trabalho, que ainda não existiam, já abrem; o sitemap no ar tem as 274 páginas; a página da Bahia, a do autor e o guia de precatório estão na versão nova. Tudo da lista abaixo está no ar. Depois das 12h56 o site foi publicado de novo, com o número novo do escritório, (71) 99633-5109, em todas as páginas (commit 3a6b406, de outra sessão). Essa publicação levou junto os itens 160 a 162 do loop (página da área de INSS, lista "O que você pode conseguir" e calculadora de aposentadoria), conferidos no ar às 13h. Com o seu "publique" da tarde, publiquei de novo às 14h04 (commit 2e0ea46), com os itens 163 a 175: rodapé com o link do autor, links de leia-também nos guias de precatório, as 12 páginas gerais de cidade fora do Google (noindex), a pergunta do seguro-desemprego com o prazo e a fonte (Resolução CODEFAT 957/2022) e a regra da doméstica, a do vale-refeição ampliada e a de advogado trabalhista em Salvador com o endereço das 39 varas (Fórum 2 de Julho). Conferido no ar às 14h04; IndexNow aceitou as 19 páginas mudadas e o Search Console leu o sitemap novo (262 páginas). O que eu fizer daqui em diante (a partir do item 176) espera a próxima publicação.

Diagnóstico: o Google conhece as 373 páginas, mas só tem 12 indexadas e deu 8 impressões em 28 dias. Não é defeito técnico (122 páginas do foco conferidas, nenhuma com problema). É domínio novo sem links de fora: o Google só visitou o que foi pedido à mão em novembro. Em 28/12 foram pedidas 9 páginas do foco, e a aposta está em APOSTAS.md (conferir em 04/01/2027).

Medido em 29/12/2026 03h47: o Google rastreou /advogado-trabalhista na hora do pedido de indexação e recusou de novo ("Rastreada, mas não indexada"). Ele leu a versão que está no ar, de 16/12; as melhorias desta lista estão só no GitHub.

O que espera você:
- **O selo do Lovable (corrigido em 29/12, 12h20):** o selo "Edit with Lovable" já estava no site no ar desde a publicação de 16/12 (conferido no código das páginas publicadas), então publicar não piorou nada. Ele só sai de duas formas: regularizar o plano do Lovable (o pagamento é com você) ou tirar o site do Lovable, como foi feito com o site do CT (Cloudflare ligada ao GitHub: cada gravação entra no ar sozinha, sem botão, sem crédito e sem selo). Recomendo a segunda. A configuração está pronta e testada no repositório (itens 139 a 141) e o passo a passo em _planos/SAIR-DO-LOVABLE.md. Para fazer, preciso do seu "pode" para criar o Worker na Cloudflare, autorizar o GitHub e trocar os servidores de nome; a troca se faz de madrugada, porque o site do CT teve cerca de 1 hora de erro intermitente depois dela.
- **Aviso de segurança no Lovable (lido em 29/12, 12h40, sem mexer):** o painel de publicar mostra "1 problema de segurança". É só um aviso, do login: ao criar ou trocar senha, o sistema não confere se a senha já vazou na internet ("People can choose a password that is already leaked"). O site não tem cadastro de visitantes, então o risco é baixo. Ligar a conferência é mudança na configuração da produção; só faço com o seu OK (o Lovable oferece o conserto grátis em Mais → Segurança → Problemas detectados).
- **Validar a correção no Search Console (sugestão de 29/12, não feita):** 34 páginas estão como "Rastreada, mas não indexada no momento", e 29 delas o Google leu entre 06 e 19/11, antes das melhorias de texto, inclusive as do foco (perícia do INSS, auxílio-acidente, regras de aposentadoria, posso recusar hora extra, /prev/invalidez, página do autor e da Bahia). O botão "VALIDAR A CORREÇÃO", em Indexação > Páginas > essa linha, faz o Google voltar às 34 nas semanas seguintes, sem gastar a cota diária de pedidos. Não muda nada no site, e se a validação "falhar" nada piora. Não cliquei porque no Search Console eu só peço indexação e envio sitemap. Se quiser que eu faça, diga "pode validar".
- **Publicado em 29/12/2026, 12h21** (entrou no ar tudo isto):
  - **conserto de um defeito que está no ar (achado em 29/12):** no site publicado não dá para digitar a idade na calculadora de aposentadoria nem a idade do cônjuge na de pensão por morte: o campo recusa o primeiro número (testado no site no ar: 5 e 5 deixam o campo vazio), e quem tenta calcular a aposentadoria não consegue terminar. Já está consertado no GitHub. Junto vão as contas da pensão por morte refeitas pela reforma de 2019: 100% quando há dependente inválido ou com deficiência intelectual, mental ou grave, e, quando o falecido não era aposentado, a base passa a ser a aposentadoria por incapacidade a que ele teria direito, e não o salário (antes, R$ 3.000 de salário com 2 dependentes davam R$ 2.100; o certo é R$ 1.621). E a conta da própria calculadora de aposentadoria, também refeita pela reforma: média de todos os salários desde julho de 1994 limitada ao teto antes do percentual, sem trava em 100% e com o piso do salário mínimo (antes, média de R$ 12.000 com 30 anos dava o teto, R$ 8.475,55, quando o certo é R$ 6.780,44; e média de R$ 2.000 com 15 anos dava R$ 1.200, abaixo do salário mínimo, quando o certo é R$ 1.621). Também a do auxílio-doença: média de R$ 10.000 dava R$ 8.475,55, quando o máximo é R$ 7.712,75 (91% do teto); o limite da média dos últimos 12 salários não entrava; e quem tinha menos de 12 contribuições via zero mesmo em acidente fora do trabalho ou doença grave da lista, como câncer, casos em que a lei não exige carência. E a calculadora de rescisão trabalhista, uma das mais procuradas: aumentava o valor a receber em quatro pontos (somava 50% do FGTS como "não depositado", contando o mesmo dinheiro duas vezes; somava a multa do art. 477 como se a empresa sempre atrasasse; punha as férias vencidas sempre em dobro; e contava o 13º pelo aniversário do contrato, e não pelo ano da saída). Exemplo: salário de R$ 3.000, 30 meses, demissão sem justa causa em fevereiro dava R$ 33.280; o certo é R$ 21.680. A de horas extras cortava calada o período: quem digita 80 meses fica com 8, e o resultado sai em R$ 4.822,16 em vez de R$ 38.822,38 (salário de R$ 3.000, 5 horas extras por semana; só os últimos 60 meses contam, com aviso na tela). E a de FGTS, para quem está no saque-aniversário e é demitido, promete R$ 4.970 de saque na rescisão quando a lei libera só a multa, R$ 2.880 no mesmo exemplo.
  - artigo da escala 6x1 atualizado para as 42 horas em vigor, com a decisão do STF de 15/12 e o Decreto 13.173/2026 (o texto no ar ainda fala da mudança no futuro).
  - sitemap e RSS novos: 9 páginas de trabalhista e INSS criadas em 14/12 estão no ar, mas o Google não as recebe pelo sitemap publicado.
  - calculadora de horas extras com a jornada de 42 horas (divisor 210, Decreto 13.173/2026) e textos de horas extras e adicional noturno com o divisor novo.
  - 115 páginas fora do foco (perguntas de consumidor, família, cível e penal; áreas por cidade fora de Salvador; artigos de consumidor por cidade) saem do Google com noindex e do sitemap, para o Google gastar a visita com trabalhista e INSS. Continuam no ar. Volta atrás em minutos se quiser.
  - os 12 posts do blog com o texto limpo para quem lê sem JavaScript (antes saíam as marcas do código no meio do texto).
  - /advogado-trabalhista com título próprio ("Advogado Trabalhista na Bahia"); antes tinha o mesmo título de /advogado-trabalhista-online e as duas disputavam a mesma busca.
  - home com 12 artigos em destaque (eram 4), incluindo os 7 de trabalhista e INSS de 14/12: a home é a página que o Google mais visita e não levava a eles.
  - páginas mais leves no celular: calculadoras, perguntas, /advogado-trabalhista, /advogado-previdenciario, guias, /artigos e agora também a página de cada artigo deixam de baixar o texto de todos os artigos (288 KB comprimidos).
  - calculadoras de trabalho, INSS e consumidor passam a mostrar 3 perguntas da área no fim (por um defeito, nunca mostravam nenhuma).
  - salário mínimo de 2027 (R$ 1.743,00, Decreto 13.219/2026): as calculadoras trocam sozinhas à 0h de 1º/1/2027. O teto do INSS e a tabela do seguro-desemprego de 2027 saem em janeiro; eu atualizo quando saírem.
  - artigo de regras de aposentadoria com 2027 na frente (94 e 104 pontos, idade mínima de 60 e 65 anos, tabela ano a ano): é em janeiro que se busca "aposentadoria 2027". O Google tinha visitado a versão de 2026 e não indexou.
  - perícia do INSS com o que fazer na Bahia se negarem (Juizado Federal, as 15 cidades com Justiça Federal no interior) e o valor do auxílio com o mínimo de 2027.
  - artigo novo da licença-paternidade de 10 dias, que começa a valer em 1º/1/2027 (Lei 15.371/2026): quanto mais cedo no ar, melhor, porque a busca por esse assunto cresce na virada do ano.
  - auxílio-acidente reforçado: sequela pequena também dá direito (tese do STJ), CAT quando a empresa se recusa, estabilidade de 12 meses no acidente do trabalho e onde entrar com a ação na Bahia;
  - pergunta "Posso me recusar a fazer hora extra?" reescrita só com o que a CLT diz, com os limites da jornada de 2027.
  - auxílio-reclusão com o valor de 2027 (R$ 1.743,00, um salário mínimo).
  - BPC/LOAS com o valor de 2027 (R$ 1.743,00) e o limite de renda por pessoa (R$ 435,75): é a busca que mais cresce em janeiro no INSS.
  - artigo novo do abono salarial PIS 2027: a consulta abre em 5/2/2027 e o pagamento começa em 15/2; precisa estar no ar e indexado antes disso para pegar a busca.
  - artigo novo do calendário de pagamentos do INSS de 2027, com a tabela oficial do INSS mês a mês pelo final do benefício (até um salário mínimo e acima do piso): as datas do benefício de dezembro de 2026 vão até 8/1/2027 e as de janeiro começam em 25/1.
  - pergunta dos trabalhadores do Polo Petroquímico de Camaçari com erro corrigido: dizia que todos têm a hora noturna reduzida e turno de 6 horas, mas na petroquímica vale a Lei 5.811/1972 (turno de 8 horas, sem a hora reduzida, Súmulas 112 e 391 do TST); a página de Camaçari ganhou a mesma ressalva.
  - pergunta do seguro-desemprego com a tabela de parcelas certa para cada solicitação (antes dava 3 parcelas com 6 meses de trabalho também na 1ª solicitação, quando o mínimo é 12 meses); artigo de horas extras e do adicional noturno com ajustes de 2027.
  - pergunta "O que são verbas rescisórias" refeita: agora cobre o acordo do art. 484-A, a rescisão indireta, a culpa recíproca, o aviso prévio proporcional e o prazo de 10 dias com a multa do art. 477.
  - pergunta do prazo para processo trabalhista com exemplo atual (o antigo dizia "até janeiro de 2026") e a regra de que o aviso prévio entra no prazo de 2 anos.
  - pergunta "empresa não pagou horas extras" refeita: prazo completo (2 anos e 5 anos), reflexos, como provar a jornada pelo cartão de ponto e banco de horas.
  - pergunta "posso processar a empresa ainda trabalhando" refeita: prazo de 5 anos correndo, rescisão indireta, estabilidades e testemunha colega.
  - pergunta "O que é BPC/LOAS" com os valores de 2027 (R$ 1.743 e limite de R$ 435,75 por pessoa), iguais aos do artigo do BPC.
  - pergunta do saque do FGTS na demissão com o aviso do saque-aniversário (quem optou só recebe a multa de 40%, não o saldo).
  - perguntas das Varas do Trabalho de Feira de Santana e de Salvador com endereço, telefone e horário oficiais do TRT5 (a de Feira dizia que o endereço não tinha sido confirmado).
  - páginas de advogado trabalhista de 8 cidades do interior com o endereço oficial da Vara do Trabalho de cada uma.
  - página inicial com o bloco "Perguntas mais procuradas" (12 links para as perguntas revisadas). É a mudança que mais ajuda o Google a achar essas páginas, porque a home é a página que ele mais visita.
  - fim de cada artigo com 4 "Perguntas relacionadas" (os artigos que o Google já indexou passam a levar às perguntas); perguntas da experiência e do vale-refeição revisadas.
  - guias de área com a caixa de perguntas da área, e 7 páginas de cidade com as perguntas da própria cidade.
  - pergunta "O INSS negou meu benefício" revisada; home pronta com os links de artigos, perguntas e calculadoras; links de triagem no HTML pronto das cidades e dos artigos.
  - perguntas "Posso receber dois benefícios do INSS?" e "Auxílio-doença pode virar aposentadoria por invalidez?" revisadas no Planalto; com elas, as 12 perguntas da home estão todas conferidas.
  - perguntas "Quanto tempo demora para sair a aposentadoria do INSS?" (sai o Tema 1.066, cancelado; entra o acordo do STF), "Posso trabalhar recebendo aposentadoria?", "Como calcular minha rescisão trabalhista?" (exemplo completo) e "Como comprovar tempo de trabalho rural?" (cadastro do segurado especial desde 2023) revisadas no Planalto.
  - pergunta "Quem paga MEI tem direito a aposentadoria?" revisada: salário-maternidade sem carência (decisão do STF), salário-paternidade a partir de 2027 e o perdão das dívidas do DAS (LC 238/2026).
  - perguntas do INSS em Salvador, Vitória da Conquista e Juazeiro com o endereço oficial da agência do INSS (Meu INSS), da Justiça Federal e da Defensoria Pública da União; a de Juazeiro deixou de dizer que não achou o endereço.
  - artigo da licença-paternidade atualizado com o Decreto 13.213, de 23/12/2026, que regulamenta o salário-paternidade a partir de 1º/1/2027 (mais um motivo para publicar antes da virada).
  - salário-maternidade sem carência para todas as seguradas, inclusive a trabalhadora rural (decisão do STF de 2024 e IN 188/2025 do INSS): artigo da carência, artigo do salário-maternidade, guia do INSS, página de Juazeiro e a página de anúncio /prev/salario-maternidade (nesta, só a correção legal).
  - pergunta nova "Como funciona o perdão das dívidas do MEI?" e a pergunta do MEI corrigida (ela dizia que a baixa dependia de pedido; a PGFN faz a baixa sozinha a partir de 1º/1/2027). Publicar antes da virada: a procura sobe agora, com a baixa em 1º/1 e a conferência no Regularize até 10/1.
  - pergunta "Posso trabalhar recebendo aposentadoria?" com o salário-maternidade da aposentada que volta a trabalhar e o salário-paternidade do aposentado a partir de 1º/1/2027 (Decreto 13.213/2026).
  - prova do trabalho rural: saiu a "declaração do sindicato" (tirada da lei em 2019) do artigo da aposentadoria rural, do guia do INSS, das páginas de cidades e das páginas /prev; entrou a autodeclaração do segurado especial.
  - página inicial com links para as perguntas do perdão das dívidas do MEI e do aposentado que trabalha, que mudam em 1º/1/2027.
  - artigo novo "O que muda em 2027 no INSS, no trabalho e para o MEI", com a data de cada mudança e links para os artigos e perguntas de cada assunto: a busca por isso é na primeira semana de janeiro.
  - página inicial com o artigo de 2027 e o do BPC com os valores de 2027 entre os artigos em destaque.
  - o botão verde dos artigos, perguntas e guias passa a dizer no WhatsApp qual página a pessoa leu ("Olá! Li no site a página ..."), para sabermos quais páginas da busca trazem contato.
  - páginas de pergunta com "Artigos relacionados" também no HTML que o Google lê primeiro (antes só apareciam depois de carregar o site).
  - 14 artigos sem questionário do mesmo assunto (licença-paternidade, abono, 6x1, pensão por morte, o de 2027 e outros) ganham botão que abre o WhatsApp direto, com a página na mensagem; antes mandavam para "Saiu do emprego e ficou coisa sem pagar?" ou "Quer entender a sua aposentadoria?".
  - madrugada de 29/12: títulos com 2027 no lugar de 2026 em furto, roubo, receptação, saidinha e nova lei do consórcio, cada lei conferida no Planalto (no roubo entrou a pena de 20 a 40 anos do latrocínio cometido por integrante de organização criminosa, que faltava); página principal de aposentadoria com os pontos e a idade de 2026 e de 2027 lado a lado; home office reescrito para 2027 (equipamentos, hora extra, volta ao presencial, acidente em casa); artigo de 2027 com as datas do primeiro pagamento do INSS com o mínimo novo; calendário do INSS 2027 e auxílio-acidente entre os destaques da home; 14 links internos novos para as 7 páginas de trabalho e INSS que recebiam menos de 3. O site no ar ainda mostra "2026" nos títulos dessas páginas: publicar antes de 1º/1 evita entrar em 2027 com eles.
  - manhã de 29/12: artigos novos sobre aviso prévio (trabalhado, indenizado, redução de 2 horas, pedido de demissão e a tabela de 30 a 90 dias) e sobre o 13º salário (as duas parcelas, o proporcional em cada forma de saída, a justa causa e o 13º do INSS), com as leis conferidas no Planalto; 19 artigos de trabalho e do INSS passaram a mostrar a calculadora do mesmo assunto; títulos e descrições das calculadoras de trabalho, do INSS e de família e cível iguais no Google e na página; e as calculadoras de dívida e de aluguel com a regra de juros da Lei 14.905/2024 (a de dívida não soma mais juros em cima da Selic).
- **Proposta (decisão sua): tirar este site do Lovable, como o do CT em 22/12.** Hoje cada melhoria só entra no ar quando você clica em Publicar; em 28/12 ficaram 27 envios esperando (o site no ar é o de 16/12). No Cloudflare grátis, ligado ao GitHub, cada envio já publica sozinho em cerca de 2 minutos, o selo "Edit with Lovable" sai e os redirecionamentos viram 301 de verdade (melhor para o Google). O domínio continua seu, no mesmo lugar. Precisa do seu OK e do seu login no Cloudflare e no Lovable; a troca é de madrugada, com até 1 hora de erro intermitente (lição do CT).
- **Links de fora** (é o que mais faz o Google visitar um domínio novo; só você pode criar):
  - Instagram @advoga_prev: pôr https://riccioadvocacia.online no link da bio. A bio aparece no Google com "Análise gratuita do seu caso"; no site evitamos a palavra "gratuita" pela regra da OAB que você pediu.
  - Perfis que já aparecem no Google quando se busca "Riccio Advocacia": Correspondentes na Web e Jurídico Certo. Pôr o endereço do site em cada um.
  - JusBrasil e LinkedIn: perfil com o site (o texto de apresentação está na seção 4, abaixo).
  - O Perfil da Empresa no Google está certo: verificado e com o site. Nada a fazer nele.
- **Bing Webmaster**: está deslogado no Chrome e o login é seu. Basta entrar uma vez em bing.com/webmasters com a sua conta; depois eu meço e mando os 100 endereços por dia.

## 0. Dados de clientes: RESOLVIDO (07/11)
- A página /admin, que mostrava os contatos sem login, saiu do ar.
- Em 07/11, às 2h26, o banco foi fechado com a correção grátis do Lovable, autorizada por você. Teste como visitante: nenhum contato, caso ou arquivo aparece.
- O questionário e a avaliação no fim do chat foram ajustados para o banco fechado e estão no ar desde a publicação de 07/11 à tarde.
- CORREÇÃO (10/11): estava escrito aqui que a conversa do chat "nunca parou". Errado: a função do servidor do chat (lawyer-chat) não existe no ar (erro 404) desde que o chat voltou ao site, em 01/11. Quem escrevia no chat via "Reconectando..." e depois "verifique sua internet", e nada chegava a você. O último contato gravado pelo chat é de 24/01/2026 (o chat ficou fora do site de 24/01 a 01/11). Ver o passo 1-H.

## 1-H. Chat do site quebrado: correção PUBLICADA em 10/11 (no ar em cd86d12, publicada por mim com o "Publique você" do Dr.; conferida no ar na home e no chat flutuante de /advogado-trabalhista)
- Commit 58f71b4: quando o chat não consegue responder, mostra na hora o botão "Continuar no WhatsApp" com o que o visitante escreveu, para o (71) 99703-6269. Conferido no site local: 1 tentativa, sem aviso de "internet", botão com a mensagem pronta.
- Para o chat voltar a responder sozinho (com IA), é preciso publicar a função lawyer-chat no Lovable (pedido no chat do Lovable, gasta crédito, e cada conversa gasta crédito de IA). DECISÃO DO DR. (10/11): "Não, fica só o WhatsApp". O chat continua levando o visitante direto para o WhatsApp.
- O questionário (/selecionar-nicho) não tem link em nenhuma página do site e o aviso dele para você é de mentira (a função send-case-notification só registra, não manda nada). Ninguém chega nele hoje.
- Ficou de fora só um aviso de login ("Authentication & account security"), que não expõe dados.

## 1. Publicar: FEITO (07/11, 17h57)
Tudo o que estava no GitHub entrou no ar, conferido página por página. O Bing recebeu as 353 páginas (IndexNow) e o Google recebeu o mapa do site de novo.
Para as próximas vezes: no Lovable, botão **Publicar** (topo) e, no painel que abre, o botão azul **Publicar alterações**. O "Publicar" do topo sozinho não publica.
O que entrou nesta publicação:
- 8 artigos novos: auxílio-acidente, conta de luz da Coelba, inquérito policial, lesão corporal, crime de ameaça, perícia do INSS, boletim de ocorrência online na Bahia e reclamação no Procon-BA e no consumidor.gov.br;
- 3 artigos reescritos ou reforçados: pensão alimentícia atrasada (corrige dois erros jurídicos), divórcio em cartório (dizia que com filhos menores só na Justiça, regra que mudou em 2024) e usucapião em cartório;
- texto completo dos artigos no HTML que Bing e os robôs de IA leem;
- artigos relacionados escolhidos por assunto e listas dos guias sem repetição.

Depois de publicar, me avise: eu aviso o Bing (IndexNow) e peço indexação no Google.

## 1-G. Publicação de 10/11 (página inicial e post de viagens): FEITA (publicada por mim com o "Publique você" do Dr., conferida no ar em 010126e; IndexNow da home e do post)
O que entrou:
- **Página inicial**: para o Bing e os robôs de IA, que leem a página sem JavaScript, ela era só um título e uma lista de links (298 palavras); agora tem apresentação do escritório, áreas de atuação, perguntas frequentes de todas as áreas e artigos em destaque (1.019 palavras). Na página que o visitante vê: seção nova "Artigos em destaque" (escala 6x1, aposentadoria 2026, auxílio-reclusão, perícia do INSS, pensão atrasada, visitas, prisão preventiva e conta da Coelba), link "Saiba mais" em cada área de atuação e perguntas frequentes gerais (antes eram só de direito do consumidor). Os rótulos dourados pequenos ficaram mais escuros, porque estavam difíceis de ler.
- **Post de pacotes de viagem** (/blog/problemas-pacotes-viagem-cancelamento, recebe visitas do Google): dizia que o Juizado Especial vai até 20 salários mínimos (são 40; até 20 sem advogado), prometia "upgrade" e indenização por dano moral e falava em "jurisprudência muito favorável". Reescrito com o CDC e com a regra nova de 2024 da Lei Geral do Turismo: a multa por cancelamento não pode passar do valor total dos serviços.
O Bing já foi avisado (IndexNow). O pedido de indexação no Google fica para a rotina da manhã (a cota de hoje tinha sido usada na noite de 09/11).

## 1-F. Publicação de 09/11 (noite): FEITA (publicada por mim com o "Publique você" do Dr., conferida no ar em 5ed0231; IndexNow 6 endereços)
O que entrou:
- **Artigo novo: auxílio-reclusão em 2026** (/artigos/previdenciario/auxilio-reclusao): quem tem direito, limite de renda de R$ 1.980,38, valor de R$ 1.621,00, 24 contribuições, regime fechado, como pedir no Meu INSS e quando acaba. Conferido na Lei 8.213/1991, na Emenda 103/2019, no Decreto 3.048/1999 e na portaria de 2026 publicada no Diário Oficial.
- **/riccioadvocacia no mapa do site**: é a página com mais visitas do Google depois da home e tinha ficado de fora do mapa.
- **Descrições da home e da /riccioadvocacia** encurtadas para o limite do Bing (ele apontou a da home como longa demais).
O Bing já foi avisado (IndexNow). O pedido de indexação do artigo novo no Google fica para a rotina de 10/11 (a cota de 09/11 foi usada nas 11 páginas da fila).

## 1-E. Publicação de 08/11, 12h25: FEITA (publicada por mim com o "Publique você" do Dr., conferida no ar em feda4ac; IndexNow 26 endereços)
Já no GitHub; entra no ar quando você clicar em **Publicar** e depois no azul **Publicar alterações**:
- **6 páginas de liminar** (bariátrica, câncer, cardíaca, neurocirurgia, olhos e ortopédica): diziam ao Google que o endereço oficial delas era advogadoja.com, um site que não é seu. O Google trata página assim como cópia de outro site e não a mostra na busca.
- **/riccioadvocacia** (recebeu 9 visitas do Google em 90 dias): apontava para riccioadvocacia.com.br, domínio que nem está registrado, e o Google via a home no lugar dela.
- **Artigos relacionados das calculadoras**: os links levavam a endereços /blog/... que não existem (o visitante caía na lista do blog). Agora vão para o artigo certo, e os endereços antigos redirecionam.
- **/prev/invalidez**: dizia ao Google que o endereço oficial era outro (/prev/aposentadoria-por-invalidez, que não tem página própria para o Google).
- **Post do recall de veículos** (/blog/recall-veiculos-indenizacao-consumidor, recebe visitas do Google): tinha regras que não existem ("carta registrada", "carro reserva se o reparo demorar mais de 24 horas", "perder a garantia", indenização por "ter sido negativado"). Reescrito com a Portaria MJSP 618/2019 e o CDC, conferidos nos sites oficiais.
- **Post da desistência do consórcio** (/blog/consorcio-desistencia-direitos-consumidor, o post antigo com mais visitas): dizia que "alguns tribunais determinam devolução em 30 a 60 dias", "multa geralmente de 10 a 20%" e "exclusão após 3 parcelas", sem base. Reescrito com a Lei 11.795/2008 (devolução pelo sorteio ou no fim do grupo), o CDC (art. 53) e o Tema 312 do STJ (devolução não é imediata).
Conferido numa cópia do site montada aqui: as páginas corrigidas ficaram certas. No site no ar, das 367 páginas do mapa, só 7 tinham erro de canonical.

## 1-D. Publicação de 08/11 (artigos em destaque nas páginas de área): FEITA (conferida no ar às 11h)
As páginas de área (/advogado-trabalhista, /advogado-criminal etc.) mostram os artigos novos em destaque, como o da escala 6x1. IndexNow avisado das 6 páginas.

## 1-C. Publicação de 08/11 à tarde: FEITA (escala 6x1, jovem aprendiz, antecedentes)
Já está no GitHub; entra no ar quando você clicar em **Publicar** e depois no azul **Publicar alterações**:
- **Fim da escala 6x1**: artigo sobre a Emenda Constitucional 141/2026 (jornada de 42 horas e 2 folgas a partir de 16/12/2026, 40 horas a partir de 16/12/2027, sem redução de salário). É o assunto trabalhista mais procurado do momento;
- jovem aprendiz e antecedentes criminais na Bahia (artigos novos);
- jornada atualizada em 6 páginas que ainda davam 44 horas como regra definitiva (horas extras, adicional noturno, guia trabalhista e empregada doméstica).

## 1-B. Publicação de 08/11: FEITA (conferida no ar às 10h)
Já está no GitHub e entra no ar quando você clicar em **Publicar** e depois no botão azul **Publicar alterações**:
- 11 artigos novos: furto, roubo e receptação (com as penas novas da Lei 15.397/2026), saída temporária (saidinha), prisão preventiva (com a Lei 15.272/2025), regulamentação de visitas, regime de bens, aposentadoria da pessoa com deficiência, qualidade de segurado e carência no INSS, atestado médico no trabalho e direitos da empregada doméstica;
- título e texto legíveis antes do JavaScript (o texto principal da home aparecia só aos 10 s no celular com rede lenta);
- correções em páginas que já estão no ar e estavam desatualizadas ou erradas: estelionato (deixou de depender de representação em 2026), crime hediondo (percentuais de progressão de 2026 e exame criminológico), prisão em flagrante e guia criminal (audiência de custódia por videoconferência), perícia do INSS e auxílio-doença (análise só por documentos vale para atestados de até 90 dias, não 180), estabilidade no emprego (gestante, serviço militar, acidente de trajeto), férias vencidas, conta da Coelba e honorários.
Depois de publicar, me avise: eu aviso o Bing (IndexNow) e ponho os endereços novos na fila de indexação do Google.

## 2. Domínio próprio: FEITO (riccioadvocacia.online)
O site responde em **https://riccioadvocacia.online** e o endereço antigo (riccio-advocacia.lovable.app) redireciona para ele.
Desde 06/11 o site inteiro declara o domínio novo como endereço oficial (canonical, mapa do site, dados para o Google).
Opcional: registrar também **riccio.adv.br** (exclusivo de advogados, estava livre) só para proteger o nome.

## 3. Google Search Console do domínio novo: FEITO (06/11)
Propriedade **https://riccioadvocacia.online/** criada e verificada (arquivo HTML), `sitemap.xml` enviado e processado (343 páginas encontradas) e indexação pedida para a página inicial, /advogado-bahia e /perguntas.
Acompanhe em search.google.com/search-console (conta em que já está a propriedade antiga), menu **Páginas**: a indexação do domínio novo leva de alguns dias a algumas semanas.

## 4. Google Meu Negócio (Perfil da Empresa)
- FEITO em 08/11, com sua autorização: o site do perfil foi trocado de riccio-advocacia.lovable.app para **https://riccioadvocacia.online/**.
- Situação em 08/11: "O Google está processando sua verificação. Isso pode levar até 5 dias." O perfil ainda não aparece para o público. Se o Google pedir código ou vídeo, me avise que eu sigo com você.
- Para decidir: o horário do perfil aparece como "Aberto 24 horas" (pelo menos segunda e terça; domingo fechado), e o site diz segunda a sexta, das 8h às 20h. Os dois devem dizer o mesmo. Também dá para ligar Instagram e outras redes ao perfil (campo "Perfis de redes sociais").
- Depois de verificado: foto real sua ou do logo e a lista de serviços por área.

## 5. Bing (abastece também o ChatGPT, o Copilot e o DuckDuckGo): FEITO (08/11)
Com o seu login, o site foi importado do Search Console para o Bing Webmaster (na mesma conta em que já estava o institutoamoremcristo.org). O mapa do site entrou junto e está em processamento, e os 100 endereços principais (home, páginas de serviço de Salvador, guias e 76 artigos) foram enviados manualmente em 08/11 às 10h27; a cota é de 100 por dia. As demais páginas já tinham sido avisadas pelo IndexNow.
Opcional: o mesmo Search Console tem o saudementalonline.org, que também pode ser importado para o Bing em 1 minuto.

## 6. E-mail do site: resolvido pelo WhatsApp
Os endereços contato@ e privacidade@advogadoja.com.br não recebiam e-mail (o domínio não tem servidor de e-mail). Em 06/11 saíram do site e o contato (inclusive o do encarregado de dados, na Política de Privacidade) passou a ser o WhatsApp (71) 99703-6269.
Se quiser e-mail de volta, ative o encaminhamento grátis do Cloudflare (Email Routing) para o seu Gmail e me avise qual endereço mostrar.

## 7. Chat do site (assistente virtual)
O texto do robô foi corrigido no código: ele não se apresenta mais como "Dr. Rafael, especialista em…" nem usa nomes de advogados que não existem.
Essa parte roda numa função do servidor, que **só muda depois de publicada no Lovable** (pedir no chat do Lovable: "publique a função lawyer-chat"). Isso gasta créditos do Lovable.

## 8. Perfis que trazem visita e credibilidade
Texto de apresentação para usar no JusBrasil, LinkedIn e no Google Meu Negócio:

> Gilberto Riccio é advogado inscrito na OAB/BA sob o nº 46.638. Atua de forma online em direito trabalhista, previdenciário (INSS), família, consumidor, cível e criminal, com atendimento em toda a Bahia. Explica direitos, prazos e documentos em linguagem simples e conduz cada caso do primeiro contato até o fim.

No JusBrasil, publique 1 artigo por mês (pode ser a versão resumida de um guia do site) com o link para o guia completo.

## Para decidir
- Velocidade no celular: os códigos do Google Ads e do GTM pesam uns 490 KB e atrasam a página. Dá para carregá-los alguns segundos depois, mas isso mexe na medição dos anúncios. Só faço com o seu "pode".
- Página do advogado (/advogado-gilberto-riccio): se tiver perfil profissional no LinkedIn, no JusBrasil ou no Instagram, me passe os endereços para ligar à página (o Google usa isso para confirmar quem é o autor).
- Horário de atendimento: a página inicial diz seg–sex 8h–20h, a área do INSS (/prev) diz 9h–18h e a /prev/invalidez diz 8h–18h. Qual vale?
- A imagem do topo da /riccioadvocacia (a página do anúncio) traz o lema "Direitos. Dignidade. Resultados.". O Provimento 205/2021 veda prometer resultado; "Resultados" solto num lema pode ser lido assim. Se quiser, troco a imagem por uma sem a palavra (é página de anúncio, por isso não mexo sem o seu "pode").
- O rodapé da página /criminal cita Camaçari; o resto do site cita Salvador.
- A página /criminal diz que o escritório atua em "tribunais superiores". Se não for o caso, eu tiro.
- Páginas de anúncio que disputam a busca com os artigos (achado de 29/12, item 192): /prev/salario-maternidade e o artigo do salário-maternidade, /prev/invalidez e o artigo da aposentadoria por invalidez, /prev/auxilio-doenca e o artigo "INSS negou o auxílio-doença". Com os dois no Google, ele escolhe um e deixa o outro de fora: a /prev/invalidez foi visitada e recusada. Sugestão: pôr "noindex" nas páginas de anúncio (o anúncio continua igual, porque o Google Ads não depende de a página estar no Google) e deixar a busca para os artigos, que têm mais texto. Como são páginas de anúncio, só faço com o seu "pode".

## Cuidados (Provimento OAB 205/2021)
- Não anunciar consulta gratuita, valores de honorários, percentuais de êxito nem resultados de processos.
- Avaliações no Google são escritas pelos próprios clientes; não reproduzir depoimentos no site.
