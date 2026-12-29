/**
 * Artigos de 11/12/2026 que levam famílias ao guia /como-conferir-precatorio-de-familiar-falecido.
 * Revistos: tirado o prazo de 2 meses da RPV (CPC 535 § 3º II, "Vide ADI 5534" não lida).
 *
 * Regras seguidas: sem valores, sem promessa de resultado, sem chamada comercial, sem caso concreto;
 * indicação de advogado de confiança ou Defensoria Pública; só dispositivos lidos no Planalto
 * (lista e URLs no comentário do fim do arquivo); nenhuma jurisprudência.
 */
import type { BlogArticle } from "./blog-articles";

export const precatorioArticles: BlogArticle[] = [
  // ============================================================
  // A. RPV OU PRECATÓRIO DO INSS DE QUEM FALECEU
  // Conferido em 11/12/2026 no Planalto (texto em vigor): Lei 8.213/1991 arts. 16 e 112;
  // CPC arts. 110, 313 (I e § 2º, II) e 687 a 692; CF art. 100, caput e § 3º;
  // Lei 10.259/2001 art. 17; Código Civil arts. 1.784 e 1.829.
  // ============================================================
  {
    id: "rpv-precatorio-inss-falecido-quem-recebe",
    nicheId: "previdenciario",
    slug: "rpv-precatorio-inss-falecido-quem-recebe",
    title: "RPV ou Precatório do INSS de Quem Faleceu: Quem Recebe e Como a Família se Habilita",
    metaTitle: "RPV ou Precatório do INSS de Quem Faleceu: Quem Recebe",
    metaDescription:
      "O segurado morreu antes de receber a RPV ou o precatório do INSS? Veja quem recebe pelo art. 112 da Lei 8.213/91, como é a habilitação e como conferir no TRF1.",
    keywords: [
      "rpv de pessoa falecida",
      "precatório inss falecido",
      "quem recebe rpv de quem morreu",
      "habilitação de herdeiros inss",
      "art 112 lei 8213",
      "rpv trf1 herdeiros",
      "valor não recebido em vida inss",
      "habilitação de herdeiros cpc",
    ],
    excerpt:
      "Quando o segurado morre antes de receber a RPV ou o precatório do INSS, o valor passa aos dependentes habilitados à pensão por morte e, na falta deles, aos herdeiros, sem necessidade de inventário. A família precisa se habilitar no processo.",
    content: {
      intro:
        "Em resumo: quando o segurado morre antes de receber uma RPV ou um precatório do INSS, o dinheiro não se perde. A Lei 8.213/1991, no art. 112, manda pagar o valor não recebido em vida aos dependentes habilitados à pensão por morte e, se não houver nenhum, aos sucessores na forma da lei civil, independentemente de inventário ou arrolamento. Para receber, a família precisa pedir a habilitação dentro do próprio processo, pelo procedimento dos arts. 687 a 692 do Código de Processo Civil. Na Bahia, essas ações correm na Justiça Federal, ligada ao Tribunal Regional Federal da 1ª Região, o TRF1.",
      whatIs:
        "Quando o INSS perde uma ação em definitivo e precisa pagar atrasados de aposentadoria, auxílio, pensão ou benefício assistencial, o pagamento sai por uma requisição judicial. Se a quantia está dentro do limite que a lei define como pequeno valor, a requisição é uma RPV, paga sem entrar na fila dos precatórios (art. 100, § 3º, da Constituição). Acima desse limite, expede-se um precatório, pago na ordem cronológica de apresentação (art. 100, caput). Nos dois casos o crédito pertence ao autor da ação. Se ele falece no meio do caminho, o processo é suspenso (art. 313, I, do CPC) e só volta a andar quando alguém ocupa o lugar dele.",
      whenYouHaveRight: [
        "Dependentes habilitados à pensão por morte: são os primeiros chamados a receber o valor que o segurado não recebeu em vida (art. 112 da Lei 8.213/1991)",
        "Cônjuge, companheira ou companheiro e filhos menores de 21 anos, inválidos ou com deficiência intelectual, mental ou grave estão na primeira classe de dependentes; na falta deles, os pais; depois, o irmão nas mesmas condições (art. 16 da Lei 8.213/1991)",
        "Se não há dependente habilitado à pensão, recebem os sucessores pela lei civil: em regra, os descendentes, em concorrência com o cônjuge em certos regimes de bens; depois os ascendentes; depois o cônjuge; depois os parentes colaterais (art. 1.829 do Código Civil)",
        "O pagamento pelo art. 112 não depende de inventário nem de arrolamento",
        "A habilitação pode ser pedida pelos próprios sucessores, no processo em que o crédito foi reconhecido (arts. 688, II, e 689 do CPC)",
      ],
      documents: [
        "Certidão de óbito do segurado",
        "Documento de identidade e CPF de cada pessoa que vai se habilitar",
        "Carta de concessão da pensão por morte, se alguém da família recebe esse benefício",
        "Certidões de casamento ou de nascimento que provem o vínculo com o falecido",
        "Prova da união estável, quando for o caso",
        "Comprovante de residência",
        "Número do processo ou da requisição, se a família tiver",
      ],
      deadlines:
        "A lei não fixa um prazo único para a família se apresentar, mas a demora tem consequência. Quando o juiz toma conhecimento da morte do autor e ninguém pediu a habilitação, ele suspende o processo e manda intimar o espólio, o sucessor ou os herdeiros para que se habilitem no prazo que designar, sob pena de extinção do processo sem resolução de mérito (art. 313, § 2º, II, do CPC). Nos Juizados Especiais Federais, depois de entregue a requisição, a lei dá ao devedor sessenta dias para pagar a RPV (art. 17 da Lei 10.259/2001). O tempo total até o dinheiro chegar à família, porém, varia conforme a fase em que o processo estava.",
      faq: [
        {
          question: "A RPV ou o precatório se perde quando o segurado morre?",
          answer:
            "Não. O art. 112 da Lei 8.213/1991 manda pagar o valor não recebido em vida aos dependentes habilitados à pensão por morte ou, na falta deles, aos sucessores na forma da lei civil.",
        },
        {
          question: "Preciso abrir inventário para receber a RPV do INSS?",
          answer:
            "Pela regra do art. 112, o pagamento independe de inventário ou arrolamento. Mesmo assim, o juízo pode pedir documentos que mostrem quem são todos os dependentes ou herdeiros, e a situação de cada família deve ser analisada.",
        },
        {
          question: "Quem recebe a pensão por morte fica com tudo?",
          answer:
            "O dependente habilitado à pensão tem preferência sobre os demais herdeiros para receber o valor não pago em vida. Se houver mais de um dependente, a divisão entre eles depende do caso.",
        },
        {
          question: "Onde confiro se existe RPV ou precatório em nome do falecido?",
          answer:
            "No site do TRF1, que permite consulta pelo CPF ou pelo nome da parte. O guia em riccioadvocacia.online/como-conferir-precatorio-de-familiar-falecido mostra o caminho passo a passo.",
        },
      ],
      sections: [
        {
          title: "Por que o art. 112 é diferente da herança comum",
          paragraphs: [
            "Na herança comum, os bens de quem morre passam aos herdeiros desde a abertura da sucessão (art. 1.784 do Código Civil), e a divisão costuma exigir inventário. Para os valores do INSS, a Lei 8.213/1991 criou um caminho próprio: o que o segurado deixou de receber vai primeiro a quem ficou como dependente habilitado à pensão por morte, que em geral é o cônjuge ou companheiro e os filhos menores ou inválidos. Só na falta desses dependentes o valor segue a ordem da lei civil.",
            "Isso significa que, em muitas famílias, quem já recebe a pensão por morte é quem deve pedir a habilitação no processo. Filhos maiores que não são dependentes, por exemplo, em regra só entram se não houver dependente habilitado.",
          ],
        },
        {
          title: "Como funciona a habilitação no processo",
          paragraphs: [
            "Habilitação é o pedido para que os sucessores ocupem o lugar de quem faleceu no processo (art. 687 do CPC). Ela é feita nos próprios autos, na instância em que o processo estiver, e o processo fica suspenso a partir de então (art. 689). O juiz manda ouvir a outra parte, no caso o INSS, em cinco dias (art. 690).",
            "Se ninguém impugna o pedido, ou se a discussão se resolve só com documentos, o juiz decide logo (art. 691). Quando a sentença de habilitação transita em julgado, o processo principal retoma o seu curso em nome dos habilitados (art. 692). Se a requisição já tinha sido expedida em nome do falecido, o juízo decide como o valor será liberado aos habilitados.",
            "O Código também prevê que, com a morte da parte, a sucessão no processo se faz pelo espólio ou pelos sucessores (art. 110). Por isso, se já existe inventário aberto, o inventariante também pode aparecer no pedido.",
          ],
        },
        {
          title: "Como conferir se o falecido tinha RPV ou precatório no TRF1",
          paragraphs: [
            "Muitas famílias não sabem que o parente tinha uma ação contra o INSS, principalmente quando ela foi proposta pelo sindicato ou correu no Juizado Especial Federal. O TRF1 mantém em seu site uma consulta processual que aceita o CPF ou o nome da parte. Com o número do processo, dá para acompanhar a movimentação e ver se já houve expedição de RPV ou de precatório.",
            "O passo a passo dessa consulta, com os menus do site do tribunal, está no guia Como conferir se um familiar falecido deixou precatório ou RPV, em riccioadvocacia.online/como-conferir-precatorio-de-familiar-falecido. Não encontrar o nome na consulta não prova que não exista processo; o atendimento da própria Justiça Federal pode orientar.",
          ],
        },
        {
          title: "Quem pode fazer o pedido pela família",
          paragraphs: [
            "O pedido de habilitação é apresentado por advogado. A família é livre para escolher o advogado de sua confiança. Se não tiver condições de pagar por um, pode procurar a Defensoria Pública da União, que atua nos processos da Justiça Federal. Se o falecido já tinha advogado na ação, ele é a primeira pessoa a procurar, porque conhece o processo.",
            "Desconfie de mensagens que pedem PIX, taxa ou depósito para liberar RPV ou precatório. A Justiça não cobra valor antecipado para isso, e o número do processo pode ser conferido no site do tribunal.",
          ],
        },
      ],
    },
    relatedActions: ["pensao-morte", "inventario-heranca"],
    // O outro artigo de precatório e o de inventário primeiro (item 166); antes vinham só artigos gerais do INSS.
    relacionadosFixos: ["civil/precatorio-estado-da-bahia-servidor-falecido-herdeiros", "familia/inventario-heranca"],
    updatedAt: "2026-12-11",
  },

  // ============================================================
  // B. PRECATÓRIO DO ESTADO DA BAHIA DE SERVIDOR FALECIDO
  // Conferido em 11/12/2026 no Planalto (texto em vigor): CF art. 100, caput e §§ 1º, 2º e 13
  // (§ 1º com a EC 136/2025; § 2º com a EC 94/2016); CPC arts. 110, 313 (I e § 2º, II)
  // e 687 a 692; Código Civil arts. 1.784, 1.829, 1.835 e 1.851.
  // ============================================================
  {
    id: "precatorio-estado-da-bahia-servidor-falecido-herdeiros",
    nicheId: "civil",
    slug: "precatorio-estado-da-bahia-servidor-falecido-herdeiros",
    title: "Precatório do Estado da Bahia de Servidor Falecido: Como os Herdeiros se Habilitam",
    metaTitle: "Precatório do Estado da Bahia de Servidor Falecido",
    metaDescription:
      "O servidor morreu antes de receber o precatório do Estado da Bahia? Veja como os herdeiros se habilitam, a ordem cronológica, a preferência por idade ou doença e a Lista Unificada do TJBA.",
    keywords: [
      "precatório estado da bahia falecido",
      "precatório de servidor falecido",
      "herdeiros precatório bahia",
      "habilitação de herdeiros precatório",
      "lista unificada tjba precatórios",
      "precatório alimentar herdeiro idoso",
      "ordem cronológica precatório bahia",
      "espólio precatório tjba",
    ],
    excerpt:
      "O precatório do servidor que morreu passa aos herdeiros, que precisam se habilitar no processo. Herdeiro com 60 anos ou mais, com doença grave ou com deficiência pode ter preferência em parte do pagamento.",
    content: {
      intro:
        "Em resumo: o precatório do servidor que morreu antes de receber não se perde. O direito passa aos herdeiros, mas o pagamento fica parado até que eles se habilitem no processo, pelo procedimento dos arts. 687 a 692 do Código de Processo Civil. O precatório continua na fila da ordem cronológica, e a Constituição dá preferência, em parte do valor, ao titular por sucessão hereditária que tenha 60 anos ou mais, doença grave ou deficiência (art. 100, § 2º). Os precatórios do Estado da Bahia aparecem na Lista Unificada publicada pelo Tribunal de Justiça da Bahia.",
      whatIs:
        "Muitos servidores estaduais, ativos e aposentados, entraram na Justiça contra o Estado da Bahia para cobrar diferenças de salário, gratificações ou reajustes. Quando o Estado é condenado em definitivo a pagar uma quantia acima do limite das requisições de pequeno valor, o tribunal expede um precatório. Os precatórios são pagos na ordem cronológica de apresentação, e a Constituição proíbe escolher casos ou pessoas nas verbas destinadas a esse pagamento (art. 100, caput). Como as ações e a fila costumam ser longas, é comum o servidor falecer antes de receber. Com a morte, a herança se transmite desde logo aos herdeiros (art. 1.784 do Código Civil), mas o processo é suspenso (art. 313, I, do CPC) até que eles se apresentem.",
      whenYouHaveRight: [
        "Herdeiros na ordem da lei civil: em regra, os descendentes, em concorrência com o cônjuge conforme o regime de bens; depois os ascendentes, em concorrência com o cônjuge; depois o cônjuge sozinho; por fim, os parentes colaterais (art. 1.829 do Código Civil)",
        "Netos de filho já falecido recebem a parte que caberia ao pai ou à mãe, pelo direito de representação (arts. 1.835 e 1.851 do Código Civil)",
        "Pedir a habilitação no processo em que o crédito foi reconhecido (arts. 687 a 689 do CPC); se há inventário aberto, a sucessão também pode se dar pelo espólio (art. 110)",
        "Crédito de vencimentos, salários ou proventos de servidor tem natureza alimentícia e é pago com preferência sobre os créditos comuns (art. 100, § 1º, da Constituição)",
        "Herdeiro com 60 anos ou mais, com doença grave ou com deficiência pode pedir a preferência do art. 100, § 2º, até o limite previsto na Constituição; o restante segue a ordem cronológica",
      ],
      documents: [
        "Certidão de óbito do servidor",
        "Documento de identidade e CPF de cada herdeiro",
        "Certidões de nascimento ou de casamento que provem o parentesco",
        "Certidão de óbito e documentos dos filhos de herdeiro que também já faleceu",
        "Termo de inventariante ou escritura de partilha, se houver",
        "Comprovante de residência",
        "Laudo médico, para quem for pedir a preferência por doença grave ou deficiência",
        "Número do processo ou do precatório, se a família tiver",
      ],
      deadlines:
        "Não há um prazo único para os herdeiros se apresentarem, mas o processo não fica suspenso para sempre sem consequência. Quando o juiz sabe da morte do autor e ninguém pediu a habilitação, ele manda intimar o espólio, o sucessor ou os herdeiros para que se habilitem no prazo que designar, sob pena de extinção do processo sem resolução de mérito (art. 313, § 2º, II, do CPC). Quanto ao pagamento, não há data certa: depende da posição do precatório na fila e dos repasses do Estado.",
      faq: [
        {
          question: "O precatório do servidor falecido vai para os herdeiros?",
          answer:
            "Sim. A herança se transmite aos herdeiros com a morte (art. 1.784 do Código Civil), e eles podem se habilitar no processo para receber no lugar do servidor (arts. 687 a 692 do CPC).",
        },
        {
          question: "Herdeiro idoso tem prioridade no precatório?",
          answer:
            "A Constituição dá preferência, nos créditos de natureza alimentícia, a quem tenha 60 anos ou mais, doença grave ou deficiência, inclusive quando é titular por sucessão hereditária. A preferência vale só até um limite, e o restante segue a ordem cronológica (art. 100, § 2º).",
        },
        {
          question: "Preciso abrir inventário para receber o precatório?",
          answer:
            "Depende. O CPC admite a sucessão no processo pelo espólio ou diretamente pelos sucessores (art. 110). Em alguns casos o juízo aceita a habilitação direta dos herdeiros; em outros, exige inventário ou partilha.",
        },
        {
          question: "Vale a pena vender o precatório herdado?",
          answer:
            "A Constituição permite ceder o crédito a terceiros (art. 100, § 13), mas quem compra não leva a preferência por idade ou doença do herdeiro. Antes de assinar qualquer proposta, a família deve buscar orientação jurídica independente.",
        },
      ],
      sections: [
        {
          title: "Como funciona a habilitação dos herdeiros",
          paragraphs: [
            "Habilitação é o pedido para que os sucessores passem a ocupar, no processo, o lugar de quem morreu (art. 687 do CPC). Ela pode ser requerida pelos próprios sucessores (art. 688, II) e é feita nos autos do processo principal, na instância em que ele estiver (art. 689). O juiz manda ouvir os requeridos, entre eles o Estado da Bahia, em cinco dias (art. 690).",
            "Se o pedido não é impugnado, ou se a dúvida se resolve só com documentos, o juiz decide de imediato (art. 691). Transitada em julgado a sentença de habilitação, o processo retoma o seu curso, agora em nome dos herdeiros (art. 692). A partir daí, cada herdeiro recebe a sua parte; em regra, um herdeiro não recebe sozinho o que pertence a todos.",
          ],
        },
        {
          title: "Ordem cronológica e preferências",
          paragraphs: [
            "A regra geral é a ordem cronológica: os precatórios são pagos na sequência em que foram apresentados ao tribunal. Os créditos de natureza alimentícia, que incluem os que decorrem da relação de trabalho ou de previdência, como salários e proventos de servidor, passam à frente dos créditos comuns (art. 100, § 1º).",
            "Dentro dos créditos alimentícios, a Constituição criou uma preferência ainda maior para quem tem 60 anos ou mais, doença grave ou deficiência, e diz expressamente que ela vale para o titular originário ou por sucessão hereditária (art. 100, § 2º). Na prática, um herdeiro que se encaixe nessas condições pode pedir que parte da sua cota seja paga antes, até o limite fixado na Constituição. O pedido depende de prova, como documento de identidade ou laudo médico.",
          ],
        },
        {
          title: "Como conferir na Lista Unificada do TJBA",
          paragraphs: [
            "O Tribunal de Justiça da Bahia publica a Lista Unificada dos precatórios pendentes, separada por ente devedor. No site do tribunal, o caminho passa pelo menu Serviços, depois Precatórios e Lista Unificada. Escolhendo o Estado da Bahia como devedor, a relação aparece, e a família pode procurar o nome do servidor ou a expressão espólio de seguida do nome. Não há campo para digitar o nome do credor, então a busca é feita na própria lista.",
            "O passo a passo completo, com as telas do site, está no guia Como conferir se um familiar falecido deixou precatório ou RPV, em riccioadvocacia.online/como-conferir-precatorio-de-familiar-falecido. Não encontrar o nome na lista não prova que não exista crédito: o processo pode estar em fase anterior à expedição do precatório.",
          ],
        },
        {
          title: "A quem a família pode recorrer",
          paragraphs: [
            "O pedido de habilitação é feito por advogado. A família pode procurar o advogado de sua confiança ou, se não tiver condições de pagar por um, a Defensoria Pública do Estado da Bahia. Se o servidor tinha advogado na ação, ou se a ação foi proposta pelo sindicato ou pela associação da categoria, vale começar por eles, porque conhecem o processo.",
            "Cuidado com golpes: a Justiça não cobra taxa, depósito ou PIX para liberar precatório, e o número do processo pode ser conferido no site do tribunal. Desconfie também de quem quer comprar o crédito com pressa.",
          ],
        },
      ],
    },
    relatedActions: ["inventario-heranca"],
    // O artigo do INSS e o de inventário primeiro (item 166); antes vinham usucapião, cobrança, despejo e erro médico.
    // As perguntas de inventário do site ficaram de fora: estão com noindex (área de família, fora do foco).
    relacionadosFixos: ["previdenciario/rpv-precatorio-inss-falecido-quem-recebe", "familia/inventario-heranca"],
    updatedAt: "2026-12-11",
  },
];

/*
 * ============================================================
 * DISPOSITIVOS CITADOS E ONDE FORAM LIDOS (Planalto, 11/12/2026, texto em vigor, sem trecho riscado)
 * ============================================================
 * Lei 8.213/1991, arts. 16 (I, II, III) e 112
 *   https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm
 * CPC (Lei 13.105/2015), arts. 110, 313 (I e § 2º, II), 535 (§ 3º, II), 687, 688, 689, 690, 691, 692
 *   https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm
 * Constituição Federal, art. 100, caput e §§ 1º (red. EC 136/2025), 2º (red. EC 94/2016), 3º, 13
 *   https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm
 * Lei 10.259/2001, art. 17 (caput)
 *   https://www.planalto.gov.br/ccivil_03/leis/leis_2001/l10259.htm
 * Código Civil (Lei 10.406/2002), arts. 1.784, 1.829, 1.835, 1.851
 *   https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm
 *
 * PONTOS INCERTOS / A REVISAR ANTES DE PUBLICAR
 * 1. Companheiro(a) na sucessão civil: o art. 1.829 do CC fala só em cônjuge; a equiparação do
 *    companheiro vem do STF (o próprio Planalto remete aos REs 646.721 e 878.694). Como não cito
 *    jurisprudência, o artigo B não menciona companheiro na ordem civil. No artigo A, o companheiro
 *    aparece só como dependente previdenciário (art. 16, I, e § 3º, da Lei 8.213), o que está na lei.
 * 2. Art. 112 x servidor estadual: o art. 112 é da lei de benefícios do INSS. O artigo B não o
 *    aplica ao servidor do Estado; não li o estatuto/lei previdenciária da Bahia para saber se há
 *    regra parecida.
 * 3. Onde se pede a habilitação quando o precatório já foi expedido (vara de origem ou setor de
 *    precatórios do TJBA / TRF1): varia; os textos dizem só "no processo" e "o juízo decide".
 * 4. Limite da preferência do § 2º (triplo do valor da RPV) e valores de RPV: omitidos de propósito
 *    (regra de não citar valores). O texto diz só "até o limite fixado na Constituição".
 * 5. Prazos de pagamento de RPV (CPC 535 § 3º, II; Lei 10.259 art. 17): o Planalto anota "Vide ADI
 *    5534" ao lado do art. 535 § 3º, II. Não li a ADI; se quiser zero risco, tirar a frase do prazo
 *    de dois meses no campo deadlines do artigo A.
 * 6. Não tratei do cancelamento de RPV/precatório não sacado (Lei 13.463/2017) porque depende de
 *    leitura de decisão do STF; fica fora.
 * 7. Bahia em regime especial de precatórios (ADCT): não li o ADCT; por isso o artigo B não fala em
 *    prazo de pagamento até o fim do exercício seguinte (CF art. 100, § 5º).
 * 8. Link interno: BlogPost.tsx renderiza intro, seções e FAQ como texto puro (sem markdown), então o
 *    endereço do guia aparece escrito, não clicável. Para virar link de verdade, seria preciso um
 *    campo de link no BlogPost (ex.: bloco "Continue lendo") ou suporte a link no renderer.
 * 9. O modelo BlogPost.tsx tem botões "Falar com Advogado" / "Falar com Advogado Agora"; vale avaliar
 *    se ficam nesses dois artigos, dado o cuidado ético da página-guia.
 */
