/**
 * Artigos de 15/12/2026, só das duas áreas do escritório (trabalhista e previdenciário):
 * buscas de quem já está com o problema e que não tinham página própria.
 * Lei conferida no texto oficial atualizado da Câmara dos Deputados; sem valor de indenização,
 * chance de êxito ou honorário.
 */
import type { BlogArticle } from "./blog-articles";

export const pauta3Articles: BlogArticle[] = [
  // ============================================================
  // 1. EMPRESA NÃO DEU BAIXA NA CARTEIRA
  // Conferido em 15/12/2026: CLT, arts. 11 (caput e § 1º), 29 § 2º "c", 36, 39 (§§ 1º e 2º)
  // e 477 (caput, §§ 6º, 8º e 10).
  // ============================================================
  {
    id: "empresa-nao-deu-baixa-na-carteira",
    nicheId: "trabalhista",
    slug: "empresa-nao-deu-baixa-na-carteira-o-que-fazer",
    title: "Empresa Não Deu Baixa na Carteira: O Que Fazer",
    metaTitle: "Empresa não deu baixa na carteira: o que fazer",
    metaDescription:
      "Saiu do emprego e a empresa não deu baixa na carteira? Veja o prazo de 10 dias da CLT, como isso trava FGTS e seguro-desemprego e como regularizar.",
    keywords: [
      "empresa não deu baixa na carteira",
      "empresa não deu baixa na carteira o que fazer",
      "carteira sem baixa",
      "prazo para dar baixa na carteira",
      "baixa na carteira de trabalho digital",
    ],
    excerpt:
      "A empresa tem dever de anotar a saída na carteira e prazo de 10 dias para entregar os documentos da rescisão. Veja o que a falta da baixa trava e como resolver.",
    content: {
      intro:
        "Em resumo: quando o contrato termina, a empresa é obrigada a anotar a saída na carteira de trabalho, comunicar a dispensa aos órgãos competentes e pagar a rescisão (CLT, art. 477). Os documentos que comprovam essa comunicação e o pagamento devem ser entregues em até 10 dias do fim do contrato. Se a baixa não aparece, dá para cobrar por escrito, reclamar ao Ministério do Trabalho ou pedir a anotação na Justiça do Trabalho.",
      whatIs:
        "Dar baixa é registrar na carteira a data em que o emprego terminou. Hoje isso costuma aparecer na Carteira de Trabalho Digital, a partir da informação que a empresa envia ao governo. Enquanto a saída não é registrada, o contrato continua aberto no papel, mesmo que a pessoa já tenha parado de trabalhar, e isso atrapalha a retirada do FGTS e o pedido de seguro-desemprego.",
      whenYouHaveRight: [
        "Quando a pessoa foi dispensada e, passados 10 dias, a saída não aparece na carteira",
        "Quando pediu demissão, cumpriu ou combinou o aviso-prévio e o contrato continua aberto",
        "Quando a data de saída foi anotada errada, por exemplo antes do fim do trabalho",
        "Quando a empresa fechou ou sumiu sem registrar a saída de ninguém",
        "Quando a empresa condiciona a baixa à assinatura de um documento ou à devolução de dinheiro",
      ],
      documents: [
        "Carteira de Trabalho Digital ou física, com a página do contrato em aberto",
        "Carta de dispensa, pedido de demissão ou mensagem em que a saída foi comunicada",
        "Termo de rescisão, se foi entregue, e comprovante do que foi pago",
        "Extrato do FGTS, que mostra até quando a empresa depositou",
        "Contracheques e extrato bancário dos últimos meses",
        "Conversas em que a baixa foi cobrada da empresa, com data",
      ],
      deadlines:
        "A empresa tem até 10 dias, contados do término do contrato, para entregar os documentos da rescisão e pagar as verbas (CLT, art. 477, § 6º). Para cobrar valores na Justiça do Trabalho, o prazo é de até 2 anos depois do fim do contrato, alcançando os últimos 5 anos (art. 11). Esse prazo não se aplica às ações que pedem anotação para fazer prova na Previdência Social (art. 11, § 1º), mas quem também tem dinheiro a cobrar não deve contar com essa exceção.",
      faq: [
        {
          question: "Qual é o prazo para a empresa dar baixa na carteira?",
          answer:
            "A CLT manda a empresa anotar a saída, comunicar a dispensa e pagar a rescisão, e dá até 10 dias, contados do término do contrato, para entregar os documentos que comprovam a comunicação e fazer o pagamento (art. 477, caput e § 6º).",
        },
        {
          question: "Sem a baixa, consigo sacar o FGTS e pedir o seguro-desemprego?",
          answer:
            "Fica mais difícil. Pela CLT, a anotação da saída na carteira é o documento que serve para pedir o seguro-desemprego e movimentar o FGTS, nos casos previstos em lei, desde que a empresa tenha comunicado a dispensa (art. 477, § 10). Como o seguro-desemprego tem prazo para ser pedido, não convém esperar a empresa resolver por conta própria.",
        },
        {
          question: "A empresa paga multa por não dar baixa?",
          answer:
            "A CLT prevê multa em favor do empregado, no valor de um salário, quando a empresa descumpre o prazo de 10 dias para entregar os documentos e pagar a rescisão, salvo se o próprio trabalhador causou o atraso (art. 477, § 8º). Se a multa cabe quando o pagamento foi feito em dia e só a documentação atrasou é uma discussão que depende do caso.",
        },
        {
          question: "Posso começar em outro emprego com a carteira sem baixa?",
          answer:
            "Pode. O contrato antigo em aberto não impede um novo registro, porque a lei não proíbe ter dois empregos. Mesmo assim vale regularizar, porque a data errada pode confundir o extrato do INSS e a comprovação do tempo de trabalho no futuro.",
        },
        {
          question: "A empresa fechou. Quem dá a baixa?",
          answer:
            "Se não há mais ninguém para fazer a anotação, o caminho costuma ser a Justiça do Trabalho. Ao reconhecer o fim do contrato, a sentença manda a própria secretaria da Vara fazer as anotações (CLT, art. 39, §§ 1º e 2º).",
        },
        {
          question: "Trabalhei sem registro. Também posso pedir a baixa?",
          answer:
            "Nesse caso falta o contrato inteiro na carteira, não só a saída. O pedido é de reconhecimento do vínculo de emprego, com a anotação da entrada e da saída, e depende de prova de como era o trabalho.",
        },
      ],
      sections: [
        {
          title: "Primeiro passo: confirmar se a baixa não foi feita",
          paragraphs: [
            "Abra o aplicativo Carteira de Trabalho Digital e veja se o contrato aparece com data de saída. Às vezes a empresa enviou a informação e o aplicativo ainda não atualizou. Confira também a data: ela precisa corresponder ao último dia do contrato, contando o aviso-prévio quando houver.",
            "Se o contrato continua aberto depois de 10 dias, guarde uma captura de tela com a data. Ela mostra quando a saída ainda não tinha sido registrada.",
          ],
        },
        {
          title: "Segundo passo: cobrar por escrito",
          paragraphs: [
            "Mande mensagem ou e-mail ao setor de pessoal pedindo a baixa e os documentos da rescisão, com a data em que o trabalho terminou. Cobrança por escrito deixa registro de que a empresa foi avisada.",
            "Não assine recibo de valores que não recebeu nem documento com data diferente da real só para conseguir a baixa. A quitação vale em relação às parcelas discriminadas no documento (art. 477, § 2º), e por isso importa ler o que está escrito nele.",
          ],
        },
        {
          title: "Terceiro passo: Ministério do Trabalho ou Justiça do Trabalho",
          paragraphs: [
            "Se a empresa se recusa a fazer a anotação, a CLT permite que o empregado reclame ao órgão do Ministério do Trabalho, pessoalmente ou pelo sindicato (art. 36). A empresa é chamada a se explicar ou a fazer a anotação.",
            "Quando há discussão sobre o contrato, ou quando também faltam verbas, FGTS ou horas extras, o caminho é a Justiça do Trabalho. No mesmo processo se pede a anotação da saída e o que ficou sem pagar, e a lei manda o juiz determinar desde logo as anotações sobre as quais não houver controvérsia (art. 39, § 2º).",
          ],
        },
      ],
    },
    relatedActions: ["demissao-sem-justa-causa", "horas-extras"],
    updatedAt: "2026-12-15",
  },

  // ============================================================
  // 2. ALTA DO INSS E A EMPRESA NÃO ACEITA DE VOLTA
  // Conferido em 15/12/2026: CLT, arts. 471 e 476; Lei 8.213/1991, arts. 60 § 3º e 118;
  // Decreto 3.048/1999, art. 78 § 7º; INSS (prorrogação nos 15 dias finais);
  // TST, Tema 88, RR-1000988-62.2023.5.02.0601, acórdão de 24/03/2025 (tese lida no inteiro teor).
  // ============================================================
  {
    id: "alta-do-inss-empresa-nao-aceita-de-volta",
    nicheId: "trabalhista",
    slug: "alta-do-inss-empresa-nao-aceita-de-volta",
    title: "INSS Deu Alta e a Empresa Não Aceita de Volta: O Que Fazer",
    metaTitle: "INSS deu alta e a empresa não aceita de volta",
    metaDescription:
      "O INSS deu alta, mas o médico da empresa disse que você está inapto? Entenda o limbo previdenciário, o que o TST decidiu e o que guardar como prova.",
    keywords: [
      "inss deu alta e empresa não aceita de volta",
      "limbo previdenciário",
      "alta do inss médico da empresa inapto",
      "empresa não aceita retorno após auxílio doença",
      "fiquei sem salário e sem inss",
    ],
    excerpt:
      "O INSS diz que a pessoa pode trabalhar, a empresa diz que não, e ela fica sem benefício e sem salário. Veja o que o TST decidiu e o que fazer nos primeiros dias.",
    content: {
      intro:
        "Em resumo: quando o INSS encerra o auxílio-doença, o contrato de trabalho volta a valer e a pessoa deve se apresentar à empresa. Se a empresa impede o retorno e deixa de pagar, o Tribunal Superior do Trabalho considera essa conduta ilícita (Tema 88, julgado em março de 2025). Por isso o mais importante nos primeiros dias é se apresentar ao trabalho e ter prova disso. Se a pessoa não melhorou, também é preciso cuidar dos prazos no INSS, que são curtos.",
      whatIs:
        "Essa situação é chamada de limbo previdenciário: o INSS diz que a pessoa está apta e corta o benefício, o médico da empresa diz que ela está inapta e não deixa voltar, e ninguém paga. Durante o auxílio-doença, a CLT trata o empregado como licenciado (art. 476). Quando o benefício termina, termina também a licença, e a discussão passa a ser quem responde pelos dias parados.",
      whenYouHaveRight: [
        "Quando o INSS deu alta, a pessoa se apresentou e a empresa não deixou voltar",
        "Quando o exame de retorno deu inapto e a empresa mandou esperar em casa sem salário",
        "Quando a empresa manda fazer novo pedido no INSS e não paga enquanto a resposta não vem",
        "Quando a pessoa pode fazer outra atividade e a empresa não oferece adaptação nem explica o motivo",
        "Quando o INSS deu alta, mas os laudos mostram que a incapacidade continua",
      ],
      documents: [
        "Carta do INSS com a data do fim do benefício e o laudo da perícia (Meu INSS)",
        "Prova de que a pessoa se apresentou: mensagem, e-mail, protocolo ou testemunha, com a data",
        "Atestado de saúde ocupacional do exame de retorno, com o resultado",
        "Resposta da empresa recusando o retorno ou mandando aguardar",
        "Laudos, exames e relatórios médicos recentes",
        "Contracheques e extrato bancário que mostrem os meses sem pagamento",
        "Comunicação de Acidente de Trabalho (CAT), se a doença ou o acidente tem ligação com o trabalho",
      ],
      deadlines:
        "No INSS, quem ainda não melhorou pode pedir a prorrogação nos 15 dias que antecedem a data marcada para o fim do benefício. Depois da decisão, o recurso tem prazo de 30 dias (Decreto 3.048/1999, art. 78, § 7º). Na Justiça do Trabalho, podem ser cobrados os últimos 5 anos, até 2 anos depois do fim do contrato (CLT, art. 11).",
      faq: [
        {
          question: "O INSS deu alta e o médico da empresa disse que estou inapto. Quem paga?",
          answer:
            "O TST considera ilícita a conduta da empresa que impede o retorno ao trabalho e deixa o empregado sem remuneração depois da alta do INSS (Tema 88). A cobrança dos salários do período depende de mostrar que a pessoa se apresentou e foi a empresa que não a recebeu. Cada caso é decidido pelas provas.",
        },
        {
          question: "Preciso ir à empresa mesmo sem condição de trabalhar?",
          answer:
            "Convém se apresentar, levar os laudos e pedir por escrito uma definição. Se a pessoa simplesmente não aparece depois da alta, a empresa pode alegar que ela não quis voltar, e a discussão fica mais difícil. Apresentar-se não significa aceitar uma função que prejudique a saúde.",
        },
        {
          question: "A empresa pode me demitir logo depois da alta?",
          answer:
            "Depende do motivo do afastamento. Quem sofreu acidente do trabalho ou teve doença ligada ao trabalho tem o contrato mantido por, no mínimo, 12 meses depois do fim do auxílio-doença acidentário (Lei 8.213/1991, art. 118). Nos outros casos não existe essa proteção automática, mas a dispensa pode ser discutida conforme as circunstâncias.",
        },
        {
          question: "Cabe indenização por dano moral?",
          answer:
            "No Tema 88, o TST decidiu que impedir o retorno e inviabilizar a remuneração depois da alta configura dano moral sem necessidade de provar o sofrimento, com direito a indenização. É preciso provar os fatos: a alta, a apresentação ao trabalho e a recusa da empresa. O valor é definido pelo juiz em cada caso.",
        },
        {
          question: "Devo entrar contra o INSS ou contra a empresa?",
          answer:
            "São discussões diferentes e às vezes cabem as duas. Se a pessoa continua incapaz, discute-se a alta com o INSS, e isso corre na Justiça Federal ou, quando há acidente do trabalho, na Justiça Estadual. Se ela pode trabalhar e a empresa não a recebe, discute-se com a empresa, na Justiça do Trabalho. É importante que o que se diz em um processo não contradiga o outro.",
        },
        {
          question: "Posso pedir um novo auxílio-doença?",
          answer:
            "Pode, principalmente com laudo novo ou piora do quadro. Mas o novo pedido não substitui a apresentação à empresa, e o tempo de espera pela resposta é justamente o período em que muita gente fica sem receber de ninguém.",
        },
      ],
      sections: [
        {
          title: "O que fazer nos primeiros dias depois da alta",
          paragraphs: [
            "Primeiro, baixe no Meu INSS a carta de decisão e o laudo da perícia e confira a data do fim do benefício. Segundo, apresente-se à empresa no primeiro dia útil depois dessa data e peça o exame de retorno. Terceiro, guarde prova de tudo: a mensagem avisando que está à disposição, o resultado do exame e a resposta da empresa.",
            "Se a resposta vier só por telefone ou de boca, mande em seguida uma mensagem resumindo o que foi dito, com data. É uma medida simples e costuma ser a prova que falta nesses casos.",
          ],
        },
        {
          title: "O que o TST decidiu",
          paragraphs: [
            "Em 24 de março de 2025, no Tema 88 dos recursos repetitivos (processo RR-1000988-62.2023.5.02.0601), o Tribunal Superior do Trabalho fixou que é ilícita a conduta do empregador que impede o retorno do empregado e inviabiliza o recebimento da remuneração depois da alta previdenciária, e que disso decorre indenização por dano moral.",
            "A decisão não dispensa a prova dos fatos. Quando o trabalhador não mostra que tentou voltar, ou quando ele mesmo preferiu esperar uma nova decisão do INSS sem se apresentar, o resultado pode ser outro.",
          ],
        },
        {
          title: "Quando o problema é a alta do INSS",
          paragraphs: [
            "Se os médicos que acompanham a pessoa dizem que ela ainda não pode trabalhar, a discussão é com o INSS. Dá para pedir a prorrogação antes do fim do benefício, recorrer em 30 dias ou entrar com ação, em que o juiz nomeia um perito que não é do INSS.",
            "Nesse caminho pesam laudos recentes que descrevam a limitação para a função que a pessoa exerce, e não só o nome da doença.",
          ],
        },
      ],
    },
    relatedActions: ["acidente-trabalho", "demissao-sem-justa-causa"],
    updatedAt: "2026-12-15",
  },

  // ============================================================
  // 3. BPC BLOQUEADO, SUSPENSO OU CORTADO
  // Conferido em 15/12/2026: Lei 8.742/1993, arts. 21, 21-A e 21-B; Decreto 6.214/2007,
  // arts. 42, 47-A a 47-E e 48, na redação do Decreto 12.534, de 25/06/2025.
  // ============================================================
  {
    id: "bpc-suspenso-ou-bloqueado",
    nicheId: "previdenciario",
    slug: "bpc-suspenso-bloqueado-ou-cortado-o-que-fazer",
    title: "BPC Bloqueado, Suspenso ou Cortado: O Que Fazer e Quais os Prazos",
    metaTitle: "BPC bloqueado ou suspenso: o que fazer e prazos",
    metaDescription:
      "O BPC foi bloqueado, suspenso ou cortado? Veja a diferença entre os três, os prazos de 30, 45 e 90 dias e como apresentar defesa ao INSS.",
    keywords: [
      "bpc bloqueado",
      "bpc suspenso",
      "bpc cortado o que fazer",
      "bpc loas suspenso como resolver",
      "bpc suspenso cadunico",
      "defesa bpc inss prazo",
    ],
    excerpt:
      "Bloqueio, suspensão e cessação do BPC são coisas diferentes e cada uma tem prazo próprio. Veja o que fazer em cada caso e o que levar ao INSS.",
    content: {
      intro:
        "Em resumo: antes de acabar com o BPC, o INSS tem de avisar e dar prazo para a pessoa resolver a pendência. O bloqueio se desfaz com o contato com o INSS. A suspensão interrompe o pagamento, e a partir dela correm 30 dias para apresentar defesa ou regularizar o que faltou. Passado esse prazo sem resposta, o benefício é cessado. Quem percebeu que o dinheiro não caiu deve consultar o motivo no Meu INSS ou pelo telefone 135 no mesmo dia.",
      whatIs:
        "O BPC (Benefício de Prestação Continuada) é revisto periodicamente para verificar se a pessoa continua cumprindo as condições, como renda, cadastro e, no caso da pessoa com deficiência, o impedimento de longo prazo (Lei 8.742/1993, art. 21). Quando o INSS encontra uma pendência, ele notifica. As regras atuais dessa notificação, da defesa e da suspensão estão no Decreto 6.214/2007, alterado em junho de 2025.",
      whenYouHaveRight: [
        "Quando o pagamento foi bloqueado porque o INSS não conseguiu confirmar que a pessoa recebeu o aviso",
        "Quando o benefício foi suspenso por CadÚnico desatualizado há mais de 24 meses e a família já pode atualizar",
        "Quando o INSS apontou renda acima do limite com base em dado antigo, errado ou de quem não mora na casa",
        "Quando a pessoa com deficiência não foi à reavaliação porque não recebeu o aviso ou estava internada",
        "Quando a pessoa com deficiência trabalhou, o emprego terminou e ela precisa voltar a receber",
        "Quando o BPC foi cessado sem que a defesa apresentada fosse analisada",
      ],
      documents: [
        "Notificação do INSS ou a tela do Meu INSS com o motivo do bloqueio ou da suspensão",
        "Folha resumo do CadÚnico atualizada (CRAS), com a data da atualização",
        "RG e CPF de todas as pessoas que moram na casa",
        "Comprovantes de renda atuais de quem trabalha ou recebe benefício",
        "Laudos e relatórios médicos recentes, no caso de pessoa com deficiência",
        "Carteira de trabalho com a data de saída, se o motivo foi emprego que já terminou",
        "Protocolo da defesa ou do agendamento feito no INSS",
      ],
      deadlines:
        "Depois de ciente da notificação, a pessoa tem 30 dias para apresentar defesa (renda, cadastro inconsistente ou suspeita de irregularidade), 30 dias para agendar a reavaliação da deficiência, 45 ou 90 dias para atualizar o CadÚnico, conforme o porte do município, e 90 dias para o registro biométrico (Decreto 6.214/2007, art. 47-D). Se o benefício já foi suspenso, correm mais 30 dias antes da cessação (arts. 47-E, § 3º, e 48, VI).",
      faq: [
        {
          question: "Qual a diferença entre BPC bloqueado, suspenso e cessado?",
          answer:
            "Bloqueado: o valor existe, mas não pode ser movimentado até a pessoa falar com o INSS. Suspenso: o INSS parou de mandar o pagamento ao banco e abriu prazo para a defesa ou a regularização. Cessado: o benefício acabou, e voltar a receber exige recurso, novo pedido ou ação na Justiça.",
        },
        {
          question: "Meu BPC foi bloqueado. O que faço primeiro?",
          answer:
            "Entre em contato com o INSS pelo Meu INSS, pelo 135 ou na agência e peça o desbloqueio. No mesmo contato o INSS deve informar qual é a pendência e o prazo para resolvê-la (Decreto 6.214/2007, art. 47-C). Sem esse contato em 30 dias do bloqueio, o benefício é suspenso.",
        },
        {
          question: "Se eu apresentar defesa, volto a receber enquanto o INSS analisa?",
          answer:
            "O decreto prevê que, apresentada a defesa dentro dos 30 dias que correm depois da suspensão, o valor é reativado imediatamente, nos casos em que a suspensão ocorreu por falta de defesa ou de contato com o INSS (art. 47-E, § 4º). Se a defesa não mostrar que as condições continuam cumpridas, o benefício pode ser cessado depois da análise.",
        },
        {
          question: "O BPC foi suspenso por causa do CadÚnico. Como resolver?",
          answer:
            "Procure o CRAS ou o posto do Cadastro Único do município, atualize os dados de todas as pessoas da casa e guarde o comprovante. O prazo é de 45 dias nos municípios de pequeno porte e de 90 dias nos de médio e grande porte, e a lei permite atualizar até o fim do prazo de suspensão sem prejuízo do pagamento (Lei 8.742/1993, art. 21-B).",
        },
        {
          question: "Comecei a trabalhar e o BPC foi suspenso. Perdi o benefício?",
          answer:
            "Para a pessoa com deficiência que passa a trabalhar, inclusive como MEI, a lei prevê suspensão, não o fim do benefício. Terminado o trabalho e, se for o caso, o seguro-desemprego, ela pode pedir a volta do pagamento sem nova perícia, respeitado o período de revisão (Lei 8.742/1993, art. 21-A). Convém pedir em até 90 dias: depois disso, o pagamento volta a partir do pedido, e não da data em que o trabalho terminou.",
        },
        {
          question: "O BPC já foi cessado. Ainda dá para fazer alguma coisa?",
          answer:
            "Dá para discutir a decisão em recurso no próprio INSS ou na Justiça, e também é possível fazer novo pedido se as condições estiverem cumpridas. A escolha depende do motivo escrito na decisão: cadastro, renda ou avaliação da deficiência pedem provas diferentes. O novo pedido, em regra, não recupera os meses parados.",
        },
      ],
      sections: [
        {
          title: "Como descobrir o motivo",
          paragraphs: [
            "O motivo da suspensão deve ficar disponível nos canais de atendimento do INSS (Decreto 6.214/2007, art. 47-E, § 2º). Consulte o Meu INSS, com a conta gov.br do beneficiário, ou ligue para o 135. Anote o número do protocolo e a data da consulta.",
            "Desconfie de mensagem de WhatsApp ou ligação que peça senha, foto do cartão ou pagamento para liberar o BPC. A senha do gov.br não deve ser passada a ninguém.",
          ],
        },
        {
          title: "Os motivos mais comuns e o que fazer em cada um",
          paragraphs: [
            "Cadastro desatualizado: atualizar o CadÚnico e guardar o comprovante. Renda acima do limite: conferir quais pessoas e quais valores o INSS considerou e apresentar defesa com os comprovantes atuais. Reavaliação da deficiência: agendar dentro do prazo e levar laudos recentes; quem não comparece e não reagenda em até 7 dias pode ter o benefício cessado.",
            "Falta de saque: no BPC pago por cartão magnético, mais de 60 dias sem sacar leva à suspensão. Nesse caso há 120 dias para pedir a reativação, e os valores do período são pagos, salvo os meses em que o benefício comprovadamente não era devido.",
          ],
        },
        {
          title: "O que escrever na defesa",
          paragraphs: [
            "A defesa deve responder ao motivo que o INSS apontou, e só a ele. Se o problema é a renda, diga quem mora na casa, quanto cada um recebe hoje e junte os comprovantes. Se uma pessoa saiu da casa ou perdeu o emprego, diga quando e prove. Se o problema é a deficiência, junte relatórios que descrevam as limitações no dia a dia, não só o diagnóstico.",
            "Guarde cópia de tudo o que foi entregue e o número do protocolo. Se o INSS cessar o benefício mesmo assim, esses documentos são o ponto de partida do recurso ou da ação.",
          ],
        },
      ],
    },
    relatedActions: ["bpc-loas", "auxilio-doenca"],
    relacionadosFixos: ["previdenciario/bpc-loas-negado-o-que-fazer"],
    updatedAt: "2026-12-15",
  },
  // ============================================================
  // LICENÇA-PATERNIDADE E SALÁRIO-PATERNIDADE (Lei 15.371/2026, em vigor em 1º/1/2027)
  // Conferido em 28/12/2026 no Planalto: Lei 15.371/2026 inteira (arts. 2º a 6º, 8º, 10 a 12 e 14, com a nova
  // redação dos arts. 131, 134, 392, 392-A, 392-B, 392-D, 393 e 473 da CLT e dos arts. 71-B e 73-A a 73-H da
  // Lei 8.213/1991); Lei 11.770/2008, art. 1º; Constituição, art. 7º, XIX e XXIX; ADCT, art. 10, § 1º;
  // Decreto 13.219/2026 (salário mínimo de 2027).
  // Atualizado em 29/12/2026: Decreto 13.213/2026 inteiro (arts. 1º a 4º, com os novos arts. 103-A a 103-R, 120, 167, 173 e 214 do
  // Decreto 3.048/1999 e os arts. 137 e 182-I a 182-L do Decreto 10.854/2021), conferido no Planalto.
  // ============================================================
  {
    id: "licenca-paternidade",
    nicheId: "trabalhista",
    slug: "licenca-paternidade",
    title: "Licença-Paternidade em 2027: 10 Dias, Salário-Paternidade e Estabilidade",
    metaTitle: "Licença-paternidade 2027: 10 dias e salário-paternidade",
    metaDescription:
      "Lei 15.371/2026: licença-paternidade de 10 dias a partir de 1º/1/2027 (15 em 2028, 20 em 2029), salário-paternidade do INSS, estabilidade e aviso à empresa.",
    keywords: [
      "licença paternidade 2027",
      "licença paternidade 10 dias",
      "nova lei licença paternidade",
      "salário paternidade",
      "salário paternidade inss",
      "lei 15.371",
      "licença paternidade estabilidade",
      "licença paternidade empresa cidadã",
      "decreto 13.213",
      "salário paternidade aposentado",
      "salário paternidade intermitente",
    ],
    excerpt:
      "A partir de 1º de janeiro de 2027, a licença-paternidade passa a 10 dias, paga como salário-paternidade da Previdência, com proteção contra demissão até 1 mês depois da licença. Sobe para 15 dias em 2028 e 20 em 2029.",
    content: {
      intro:
        "Em resumo: a Lei 15.371, de 31 de março de 2026, entra em vigor em 1º de janeiro de 2027 e muda a licença-paternidade. Ela passa de 5 para 10 dias em 2027, 15 dias em 2028 e 20 dias em 2029; a etapa dos 20 dias depende do cumprimento da meta fiscal do governo. O pagamento vira um benefício da Previdência, o salário-paternidade: para quem tem carteira assinada em empresa, a empresa paga o salário integral dos dias de licença e depois é reembolsada; empregados domésticos, empregados de MEI, autônomos, MEIs, segurados especiais e desempregados que mantêm a qualidade de segurado recebem direto do INSS. O pai fica protegido contra demissão sem justa causa do início da licença até 1 mês depois do fim e deve avisar a empresa com 30 dias de antecedência. O salário-paternidade foi regulamentado pelo Decreto 13.213, de 23 de dezembro de 2026, que também vale a partir de 1º de janeiro de 2027.",
      whatIs:
        "A licença-paternidade é o direito do pai empregado de se afastar do trabalho, sem perder o emprego nem o salário, quando o filho nasce ou quando adota ou obtém a guarda judicial para adoção de uma criança ou de um adolescente (Lei 15.371/2026, art. 2º). A Constituição prevê esse direito desde 1988 (art. 7º, XIX), mas, sem lei própria, valia a regra provisória de 5 dias pagos pela empresa (Ato das Disposições Constitucionais Transitórias, art. 10, § 1º). A partir de 2027 a licença tem lei própria, e o pagamento passa a ser o salário-paternidade, um benefício da Previdência que segue, no que couber, as regras do salário-maternidade (Lei 8.213/1991, art. 73-A).",
      whenYouHaveRight: [
        "Nascimento de filho, inclusive em parto antes da data prevista (Lei 15.371/2026, art. 2º, § 6º, I)",
        "Adoção ou guarda judicial para fins de adoção de criança ou de adolescente (art. 2º)",
        "Morte da mãe: quem assume legalmente os cuidados da criança tem licença por todo o período da licença-maternidade ou pelo tempo que faltava, o que for mais favorável (CLT, art. 392-B)",
        "Criança sem a mãe no registro de nascimento, ou adoção só pelo pai: a licença-paternidade fica igual à licença-maternidade, inclusive na duração e na estabilidade (CLT, art. 392-D)",
        "Filho com deficiência: a licença tem um terço a mais (Lei 15.371/2026, art. 12)",
        "Aposentado que voltou a trabalhar: também tem direito ao salário-paternidade (Decreto 3.048/1999, arts. 103-O e 173, III, na redação do Decreto 13.213/2026)",
        "Internação da mãe ou do bebê por causa do parto: a licença é prorrogada pelo tempo da internação e volta a correr a partir da alta (CLT, art. 392, § 8º; Lei 8.213/1991, art. 73-G)",
        "Empresa que participa do Programa Empresa Cidadã: mais 15 dias além do prazo da lei, se o pai pedir em até 2 dias úteis após o parto (Lei 11.770/2008, art. 1º)",
      ],
      documents: [
        "Atestado médico com a data provável do parto, para o aviso à empresa (Lei 15.371/2026, art. 3º, § 1º, I)",
        "Na adoção, certidão da Vara da Infância e da Juventude com a previsão do termo de guarda (art. 3º, § 1º, II)",
        "Certidão de nascimento do filho, ou termo judicial de guarda em que você conste como adotante ou guardião, entregue depois do nascimento ou da guarda (art. 3º, § 3º)",
        "Documento de identidade com CPF e a Carteira de Trabalho Digital",
        "Comprovante de internação hospitalar da mãe ou do bebê, se a licença precisar ser prorrogada",
        "Na Empresa Cidadã, comprovante de participação em atividade de orientação sobre paternidade responsável (Lei 11.770/2008, art. 1º, § 1º, II)",
        "Para quem recebe direto do INSS: extrato do CNIS, guias do MEI ou carnês de contribuição",
      ],
      deadlines:
        "O aviso à empresa deve ser feito com pelo menos 30 dias de antecedência, com o atestado da data provável do parto ou a certidão da Vara da Infância (Lei 15.371/2026, art. 3º). No parto antes da hora, o afastamento é imediato, e o aviso deve ser feito assim que possível, com o documento entregue depois (art. 3º, § 2º). A licença conta da data do nascimento, da adoção ou da guarda (art. 2º, § 1º). Quem quiser emendar as férias logo depois da licença precisa pedir com 30 dias de antecedência da data esperada para o parto ou para a guarda (CLT, art. 134, § 4º). Na Empresa Cidadã, os 15 dias a mais devem ser pedidos em até 2 dias úteis após o parto (Lei 11.770/2008, art. 1º, § 1º, II). Para cobrar direitos na Justiça do Trabalho, o prazo é de até 2 anos depois do fim do contrato (Constituição, art. 7º, XXIX).",
      faq: [
        {
          question: "Quantos dias de licença-paternidade em 2027?",
          answer:
            "10 dias, a partir de 1º de janeiro de 2027. A licença sobe para 15 dias em 1º de janeiro de 2028 e para 20 dias em 1º de janeiro de 2029 (Lei 15.371/2026, art. 11). A etapa dos 20 dias só vale se a meta fiscal da lei de diretrizes orçamentárias for cumprida; se não for, fica para depois (art. 11, §§ 1º e 2º). Até 31 de dezembro de 2026, eram 5 dias.",
        },
        {
          question: "Quem paga a licença-paternidade a partir de 2027?",
          answer:
            "A Previdência, por meio do salário-paternidade. Para o empregado com carteira, o valor é a remuneração integral, proporcional aos dias de licença; a empresa paga e depois é reembolsada (Lei 8.213/1991, art. 73-D). O trabalhador avulso e o empregado de MEI recebem direto do INSS (art. 73-D, § 3º), e o empregado doméstico também, no valor do último salário de contribuição (art. 73-E, I).",
        },
        {
          question: "Autônomo, MEI e desempregado têm direito ao salário-paternidade?",
          answer:
            "Sim, se forem segurados do INSS. O contribuinte individual (autônomo e MEI) e o facultativo recebem 1/12 da soma dos 12 últimos salários de contribuição, apurados em até 15 meses; o desempregado que mantém a qualidade de segurado segue a mesma conta; o empregado doméstico recebe o valor do último salário de contribuição; o segurado especial recebe um salário mínimo. O valor é sempre proporcional aos dias de licença e não fica abaixo do salário mínimo proporcional (Lei 8.213/1991, art. 73-E). Esses segurados recebem direto do INSS.",
        },
        {
          question: "Posso ser demitido depois da licença-paternidade?",
          answer:
            "Não sem justa causa, do início da licença até 1 mês depois do fim dela (Lei 15.371/2026, art. 4º). Se o pai avisou a empresa e foi demitido antes de começar a licença, perdendo o direito a ela, a empresa deve indenizar em dobro esse período de proteção (art. 4º, parágrafo único).",
        },
        {
          question: "Preciso avisar a empresa antes?",
          answer:
            "Sim, com pelo menos 30 dias de antecedência, levando o atestado médico com a data provável do parto ou, na adoção, a certidão da Vara da Infância (Lei 15.371/2026, art. 3º). Se o bebê nascer antes da hora, o afastamento é imediato e o aviso é feito assim que possível, com o documento entregue depois.",
        },
        {
          question: "A mãe e o pai podem receber ao mesmo tempo?",
          answer:
            "Sim. A lei permite receber o salário-paternidade e o salário-maternidade ao mesmo tempo pelo nascimento, adoção ou guarda da mesma criança (Lei 8.213/1991, art. 73-F).",
        },
        {
          question: "E se o bebê ou a mãe ficar internado?",
          answer:
            "Se a internação tiver ligação com o parto, a licença é prorrogada pelo tempo da internação e volta a correr a partir da alta da mãe ou do bebê, o que ocorrer por último (CLT, art. 392, § 8º; Lei 8.213/1991, art. 73-G).",
        },
        {
          question: "Posso trabalhar durante a licença?",
          answer:
            "Não. Durante o afastamento, o pai não pode exercer atividade remunerada e deve participar dos cuidados e da convivência com a criança (Lei 15.371/2026, art. 2º, § 2º). O salário-paternidade depende do afastamento: sem ele, o pedido é negado, e se o pai trabalhar durante o período, o pagamento é suspenso (Lei 8.213/1991, art. 73-C; Decreto 3.048/1999, art. 103-B). Quem já tinha mais de um emprego antes da licença pode mantê-los, mas precisa se afastar de todos ao mesmo tempo (Decreto 10.854/2021, art. 182-J).",
        },
        {
          question: "A empresa do Programa Empresa Cidadã dá mais dias?",
          answer:
            "Sim. A empresa que participa do Programa Empresa Cidadã prorroga a licença-paternidade por 15 dias além do prazo da lei (Lei 11.770/2008, art. 1º, II, na redação da Lei 15.371/2026): em 2027, são 25 dias no total. O pai precisa pedir em até 2 dias úteis após o parto e comprovar que participou de atividade de orientação sobre paternidade responsável (art. 1º, § 1º, II).",
        },
        {
          question: "Aposentado que voltou a trabalhar tem direito ao salário-paternidade?",
          answer:
            "Sim. A partir de 1º de janeiro de 2027, o Regulamento da Previdência Social garante o salário-paternidade ao aposentado que voltou à atividade (Decreto 3.048/1999, arts. 103-O e 173, III, na redação do Decreto 13.213/2026).",
        },
        {
          question: "Empregado intermitente recebe salário-paternidade?",
          answer:
            "Sim, direto do INSS. O valor é a média das remunerações dos 12 meses anteriores ao nascimento, à adoção ou à guarda; quem tem mais de um contrato intermitente recebe um só benefício, com a média calculada sobre todos eles (Decreto 3.048/1999, art. 103-H).",
        },
        {
          question: "Posso receber salário-paternidade e auxílio-doença ao mesmo tempo?",
          answer:
            "Não. Se o pai ficar incapaz para o trabalho durante o salário-paternidade, o auxílio por incapacidade fica suspenso enquanto durar o pagamento, ou começa no dia seguinte ao fim do salário-paternidade (Decreto 3.048/1999, arts. 103-R e 167, X).",
        },
        {
          question: "Salário-paternidade dá direito ao 13º?",
          answer:
            "Sim. O Regulamento da Previdência Social incluiu o salário-paternidade entre os benefícios que dão direito ao abono anual, o 13º da Previdência (Decreto 3.048/1999, art. 120). Sobre o benefício também é descontada a contribuição do segurado ao INSS (art. 214, § 2º).",
        },
      ],
      sections: [
        {
          title: "O que muda em 1º de janeiro de 2027",
          paragraphs: [
            "Até 31 de dezembro de 2026, a licença-paternidade era de 5 dias, pagos pela empresa como salário comum. Com a Lei 15.371/2026, ela passa a ter duração própria, que cresce em três etapas: 10 dias a partir de 1º de janeiro de 2027, 15 dias a partir de 1º de janeiro de 2028 e 20 dias a partir de 1º de janeiro de 2029 (art. 11). A última etapa só entra em vigor se o governo cumprir a meta fiscal prevista na lei de diretrizes orçamentárias; se não cumprir, ela fica para o segundo ano seguinte ao do cumprimento da meta (art. 11, §§ 1º e 2º).",
            "O dinheiro da licença também muda de origem. Em vez de salário pago pela empresa, passa a ser o salário-paternidade, um benefício da Previdência Social. Para o empregado com carteira, o contracheque continua parecido: a empresa paga o salário integral dos dias de licença, mas é reembolsada pela Previdência (Lei 8.213/1991, art. 73-D, § 1º). Microempresas e empresas de pequeno porte também têm direito ao reembolso (art. 73-D, § 2º).",
            "Nas empresas do Programa Empresa Cidadã, a licença continua tendo 15 dias a mais, agora somados ao prazo da lei: em 2027, são 25 dias no total (Lei 11.770/2008, art. 1º, II, na redação da Lei 15.371/2026).",
          ],
        },
        {
          title: "Quanto o pai recebe de salário-paternidade",
          paragraphs: [
            "O valor depende do tipo de segurado. Empregado com carteira e trabalhador avulso recebem a remuneração integral, proporcional aos dias de licença (Lei 8.213/1991, art. 73-D). O empregado doméstico recebe o valor do último salário de contribuição; o segurado especial, como o pequeno produtor rural e o pescador artesanal, recebe um salário mínimo; o contribuinte individual, que inclui o autônomo e o MEI, e o segurado facultativo recebem 1/12 da soma dos 12 últimos salários de contribuição, apurados em até 15 meses (art. 73-E). O desempregado que ainda mantém a qualidade de segurado segue a mesma conta do contribuinte individual (art. 73-E, § 1º).",
            "Em todos os casos, o valor é proporcional aos dias de licença e não pode ficar abaixo de um salário mínimo proporcional (art. 73-E, § 2º); a partir de 1º de janeiro de 2027, o salário mínimo é de R$ 1.743,00 (Decreto 13.219/2026). O trabalhador avulso, o empregado de MEI, o doméstico e os segurados que não são empregados de empresa recebem direto do INSS (arts. 73-D, § 3º, e 73-E). O regulamento saiu em 23 de dezembro de 2026, no Decreto 13.213/2026, e confirma quem paga: a empresa paga o empregado e é reembolsada, e o INSS paga direto o doméstico, o empregado de MEI, o avulso, o intermitente e o empregado de jornada parcial que ganha menos que o salário mínimo (Decreto 3.048/1999, arts. 103-E, 103-F, 103-H, 103-I e 103-J). Como o salário-paternidade segue, no que couber, as regras do salário-maternidade (Lei 8.213/1991, art. 73-A, § 1º), quem recebe do INSS faz o pedido pelos canais do próprio INSS (Meu INSS ou telefone 135), com a certidão de nascimento, o termo de adoção ou o termo de guarda judicial para adoção (art. 73-A, § 2º; Decreto 3.048/1999, art. 103-A, parágrafo único).",
          ],
        },
        {
          title: "Estabilidade e outros direitos do pai empregado",
          paragraphs: [
            "Do início da licença até 1 mês depois do fim, o pai não pode ser demitido sem justa causa (Lei 15.371/2026, art. 4º). Se ele já tinha avisado a empresa e foi demitido antes de começar a licença, perdendo o direito a ela, a empresa deve pagar em dobro esse período de proteção (art. 4º, parágrafo único). A lei também proíbe tratar o empregado de forma diferente por causa da situação familiar ou da gravidez da esposa ou companheira (art. 5º, que remete ao art. 373-A da CLT).",
            "Os dias de licença não contam como falta para as férias (CLT, art. 131, II) e são ausência permitida por lei (CLT, art. 473, III). Durante a licença, o pai tem direito ao salário integral e, quando ele é variável, à média dos últimos 6 meses (CLT, art. 393). Em troca, não pode trabalhar em outra atividade remunerada e deve participar dos cuidados com a criança (Lei 15.371/2026, art. 2º, § 2º).",
          ],
        },
        {
          title: "Passo a passo para o pai com carteira assinada",
          paragraphs: [
            "1. Assim que tiver o atestado com a data provável do parto, avise a empresa por escrito, com pelo menos 30 dias de antecedência, e guarde uma cópia com a data. Na adoção, o aviso vai com a certidão da Vara da Infância. 2. Se quiser emendar as férias com a licença, faça o pedido no mesmo aviso, também com 30 dias de antecedência. 3. Se a empresa participa do Programa Empresa Cidadã, peça os 15 dias a mais em até 2 dias úteis após o parto.",
            "4. Se o bebê nascer antes da hora, o afastamento começa na hora: avise a empresa o quanto antes e entregue o documento depois. 5. Entregue a certidão de nascimento ou o termo de guarda. 6. Se a mãe ou o bebê ficar internado por causa do parto, entregue o comprovante da internação para a licença ser prorrogada até a alta. 7. Confira no contracheque o pagamento dos dias de licença e lembre que a proteção contra demissão vai até 1 mês depois do fim da licença.",
          ],
        },
        {
          title: "Casos especiais",
          paragraphs: [
            "Se a mãe morrer, quem assumir legalmente os cuidados da criança e for empregado tem licença por todo o período da licença-maternidade ou pelo tempo que faltava, o que for mais favorável, salvo se a criança morrer ou for abandonada (CLT, art. 392-B). O benefício da Previdência segue a mesma lógica e deve ser pedido até o último dia do benefício original (Lei 8.213/1991, art. 71-B, § 1º).",
            "Quando a mãe não consta no registro de nascimento, ou quando só o pai adota ou obtém a guarda, a licença-paternidade e o salário-paternidade ficam iguais aos da maternidade, inclusive na duração (CLT, art. 392-D; Lei 8.213/1991, art. 73-B, § 3º). Na adoção ou guarda conjunta, um adotante tem a licença-maternidade e o outro a licença-paternidade (CLT, art. 392-A, § 5º). No nascimento ou adoção de criança ou adolescente com deficiência, a licença tem um terço a mais (Lei 15.371/2026, art. 12).",
            "A licença pode ser suspensa, encerrada ou negada quando houver elementos concretos de violência doméstica ou familiar, ou de abandono material, praticados pelo pai contra a criança ou o adolescente (Lei 15.371/2026, art. 2º, § 3º).",
          ],
        },
        {
          title: "O que o Decreto 13.213/2026 acrescentou",
          paragraphs: [
            "O decreto, publicado em 23 de dezembro de 2026 e em vigor a partir de 1º de janeiro de 2027 (art. 4º), levou as regras do salário-paternidade para o Regulamento da Previdência Social (Decreto 3.048/1999, arts. 103-A a 103-R) e as da licença-paternidade para o decreto que reúne normas trabalhistas (Decreto 10.854/2021, arts. 182-I a 182-L). A maior parte repete a lei; os pontos novos ou mais detalhados são estes.",
            "Afastamento: sem ele, o pedido é negado, e se o pai trabalhar durante o período, o pagamento é suspenso (art. 103-B); quem tem mais de um emprego firmado antes da licença pode mantê-los, mas deve se afastar de todos ao mesmo tempo (Decreto 10.854/2021, art. 182-J). Adoção: o segurado ou a segurada que adotar ou obtiver a guarda para adoção tem direito ao benefício, e a adoção de mais de uma criança ao mesmo tempo dá direito a um só salário-paternidade (art. 103-C). Registro com dois pais e sem mãe: um recebe o salário-maternidade, pago direto pelo INSS, e o outro o salário-paternidade (art. 103-Q). Morte do pai: o benefício é pago, pelo período todo ou pelo que faltar, a quem assumir legalmente as responsabilidades com a criança, se essa pessoa for segurada do INSS e apresentar a decisão judicial (art. 103-D).",
            "Quem recebe direto do INSS: além do doméstico, do empregado de MEI e do avulso, o empregado intermitente, que recebe a média das remunerações dos 12 meses anteriores ao nascimento, à adoção ou à guarda (art. 103-H), e o empregado de jornada parcial que ganha menos que o salário mínimo, que recebe um salário mínimo proporcional (art. 103-F). O aposentado que voltou a trabalhar também tem direito ao benefício (arts. 103-O e 173, III).",
            "Acumulação: o salário-paternidade não é pago junto com o salário-maternidade à mesma pessoa pelo mesmo fato, nem a mais de uma pessoa pelo mesmo nascimento ou adoção, salvo as exceções do decreto (art. 103-P), e não se acumula com auxílio por incapacidade, que fica suspenso ou começa depois do fim do salário-paternidade (arts. 103-R e 167, X). O benefício entra no abono anual, o 13º da Previdência (art. 120), e sobre ele é descontada a contribuição do segurado (art. 214, § 2º).",
            "Férias: a empresa pode antecipar as férias do empregado por causa do nascimento, da adoção ou da guarda, mesmo antes de completado o período aquisitivo, com no mínimo 5 dias corridos; se ele pedir demissão antes de completar esse período, as férias antecipadas são descontadas da rescisão (Decreto 10.854/2021, art. 182-K). Violência ou abandono: a suspensão, o fim ou a negativa do benefício dependem de medida protetiva concedida pelo juiz ou de ato da autoridade competente, do Ministério Público ou de decisão judicial que reconheça o abandono material (art. 103-N; Decreto 10.854/2021, art. 182-L).",
          ],
        },
        {
          title: "Se a empresa negar a licença ou demitir",
          paragraphs: [
            "Guarde o aviso com a data, o atestado e as mensagens trocadas com a empresa. A recusa da licença, o desconto dos dias ou a demissão sem justa causa no período de proteção podem ser levados à Justiça do Trabalho, em até 2 anos depois do fim do contrato (Constituição, art. 7º, XXIX). Para quem recebe direto do INSS e teve o salário-paternidade negado, cabe recurso à Junta de Recursos em 30 dias ou ação na Justiça Federal. Nos dois casos, a equipe do escritório pode analisar os documentos pelo WhatsApp e explicar os caminhos possíveis.",
          ],
        },
      ],
    },
    relatedActions: ["demissao-sem-justa-causa", "verbas-rescisorias"],
    relacionadosFixos: ["previdenciario/o-que-muda-em-2027-inss-e-trabalho"],
    updatedAt: "2026-12-29",
  },
  // ============================================================
  // ABONO SALARIAL PIS/PASEP 2027 (ano-base 2025)
  // Conferido em 28/12/2026: Constituição, art. 239, caput e §§ 2º, 3º e 3º-A (EC 135/2024), art. 7º, XXIX, e ADCT,
  // art. 121, no Planalto; Lei 7.998/1990, arts. 9º e 9º-A; Lei Complementar 7/1970, art. 1º, § 1º; Código Civil,
  // arts. 186 e 927; Decreto 13.219/2026 (salário mínimo de 2027); Resolução Codefat/MTE nº 1.032/2025 (DOU de
  // 31/12/2025), arts. 2º a 6º e 15; notícia do MTE de 09/12/2026 (calendário de 2027, limite de R$ 2.874,00, saque
  // até 30/12/2027); página do MTE sobre o abono (limite de 2026, R$ 2.766,00); Súmula 300 do TST no site do tribunal.
  // Valores por mês: 1/12 de R$ 1.743,00 vezes os meses, arredondado para o real seguinte (art. 9º, § 4º).
  // ============================================================
  {
    id: "abono-salarial-pis-pasep",
    nicheId: "trabalhista",
    slug: "abono-salarial-pis-pasep",
    title: "Abono Salarial PIS/Pasep 2027: Quem Tem Direito, Valor e Calendário de Pagamento",
    metaTitle: "Abono salarial PIS 2027: valor, calendário e quem recebe",
    metaDescription:
      "Abono salarial 2027 (ano-base 2025): até R$ 1.743 para quem ganhou em média até R$ 2.874 por mês. Calendário de 15/2 a 16/8/2027 e o que fazer se não receber.",
    keywords: [
      "abono salarial 2027",
      "PIS 2027",
      "calendário PIS 2027",
      "abono salarial quem tem direito",
      "valor do abono salarial 2027",
      "PIS/Pasep 2027",
      "abono salarial ano-base 2025",
      "não recebi o abono salarial",
      "abono salarial empregada doméstica",
    ],
    excerpt:
      "O abono salarial de 2027, do trabalho feito em 2025, começa a ser pago em 15 de fevereiro. Vale até um salário mínimo (R$ 1.743,00), proporcional aos meses trabalhados, para quem ganhou em média até R$ 2.874,00 por mês.",
    content: {
      intro:
        "Em resumo: o abono salarial de 2027 é pago a quem trabalhou com carteira assinada em empresa, ou como servidor público, por pelo menos 30 dias em 2025, ganhou em média até R$ 2.874,00 por mês naquele ano e está cadastrado no PIS/Pasep há pelo menos 5 anos. O valor é proporcional aos meses trabalhados em 2025 e chega a R$ 1.743,00, o salário mínimo de 2027, para quem trabalhou o ano todo. O pagamento começa em 15 de fevereiro de 2027 para os nascidos em janeiro e vai até 16 de agosto, conforme o mês de nascimento, e o dinheiro fica disponível até 30 de dezembro de 2027, segundo o calendário divulgado pelo Ministério do Trabalho e Emprego em 9 de dezembro de 2026.",
      whatIs:
        "O abono salarial é um benefício anual de até um salário mínimo, previsto na Constituição (art. 239, § 3º) e na Lei 7.998/1990 (art. 9º), para o trabalhador de renda mais baixa cujo empregador contribui para o PIS, no caso das empresas, ou para o Pasep, no caso dos órgãos públicos. O dinheiro vem do Fundo de Amparo ao Trabalhador e é pago pela Caixa (PIS) ou pelo Banco do Brasil (Pasep), sem necessidade de pedido: o governo cruza os dados que o empregador informou no eSocial. O abono de cada ano se refere ao trabalho de dois anos antes, o chamado ano-base: o de 2027 usa os dados de 2025.",
      whenYouHaveRight: [
        "Estar cadastrado no PIS/Pasep há pelo menos 5 anos, contados dia a dia desde a admissão no primeiro emprego com empregador que contribui para o programa (Lei 7.998/1990, art. 9º, II, e Resolução Codefat/MTE nº 1.032/2025, art. 3º, § 9º)",
        "Ter trabalhado pelo menos 30 dias em 2025, seguidos ou não, para empresa ou órgão público que contribui para o PIS ou o Pasep (art. 9º, I)",
        "Ter recebido em 2025 remuneração média de até R$ 2.874,00 por mês, o limite do abono de 2027 (Constituição, art. 239, § 3º, na redação da Emenda Constitucional 135/2024)",
        "Ter os dados de 2025 informados corretamente pelo empregador no eSocial (Resolução Codefat/MTE nº 1.032/2025, art. 5º)",
      ],
      documents: [
        "CPF e documento oficial com foto, para sacar na Caixa ou no Banco do Brasil",
        "Aplicativo Carteira de Trabalho Digital ou conta gov.br, para consultar valor e data a partir de 5 de fevereiro de 2027",
        "Carteira de trabalho ou contrato do primeiro emprego, para conferir a data que conta para os 5 anos de cadastro",
        "Se o abono não aparecer: contracheques, termo de rescisão e extrato do FGTS de 2025, que mostram os meses trabalhados e o salário",
      ],
      deadlines:
        "A consulta abre em 5 de fevereiro de 2027 (Resolução Codefat/MTE nº 1.032/2025, art. 6º) e o saque vai até 30 de dezembro de 2027. Se a empresa informar ou corrigir os dados fora do prazo normal, até 20 de junho de 2027, o pagamento sai em 15 de outubro de 2027; depois disso, só no calendário seguinte, sem recurso administrativo (art. 5º, §§ 2º e 3º). Correções feitas pela empresa nos 5 anos-base anteriores também são processadas e pagas (art. 5º, § 4º). Para cobrar da empresa na Justiça do Trabalho, o prazo é de 5 anos, até 2 anos depois do fim do contrato (Constituição, art. 7º, XXIX).",
      faq: [
        {
          question: "Qual o valor do abono salarial em 2027?",
          answer:
            "Depende dos meses trabalhados em 2025. Cada mês vale 1/12 do salário mínimo da data do pagamento, R$ 1.743,00 em 2027; a fração de 15 dias ou mais conta como mês inteiro, e o resultado é arredondado para o real seguinte (Lei 7.998/1990, art. 9º, §§ 2º a 4º). Pela regra da lei, quem trabalhou 12 meses recebe R$ 1.743,00; 6 meses, R$ 872,00; 1 mês, R$ 146,00. O valor exato de cada pessoa aparece na consulta, a partir de 5 de fevereiro.",
        },
        {
          question: "Qual o calendário do PIS 2027?",
          answer:
            "É pelo mês de nascimento: janeiro recebe a partir de 15/02/2027; fevereiro, 15/03; março e abril, 15/04; maio e junho, 17/05; julho e agosto, 15/06; setembro e outubro, 15/07; novembro e dezembro, 16/08/2027. Todos podem sacar até 30/12/2027 (Ministério do Trabalho e Emprego e Resolução Codefat/MTE nº 1.032/2025, art. 15).",
        },
        {
          question: "Quem ganhou mais de R$ 2.874,00 em algum mês perde o abono?",
          answer:
            "Não necessariamente. O limite vale para a média das remunerações dos meses trabalhados em 2025 (Resolução Codefat/MTE nº 1.032/2025, art. 3º, § 6º). Entram na conta salário, gorjetas e outras parcelas pagas pelo trabalho; 13º salário e terço de férias ficam de fora (art. 3º, §§ 4º e 5º).",
        },
        {
          question: "Empregada doméstica tem direito ao abono salarial?",
          answer:
            "Em regra, não. O abono é só para quem trabalhou para empregador que contribui para o PIS ou o Pasep, e o PIS é pago por empresas, que a lei define como pessoas jurídicas (Lei Complementar 7/1970, art. 1º, § 1º); o patrão do empregado doméstico é pessoa física. Quem também trabalhou em empresa em 2025, por pelo menos 30 dias, pode ter direito, se cumprir os outros requisitos.",
        },
        {
          question: "Trabalhei só um mês em 2025. Recebo o abono?",
          answer:
            "Recebe, se trabalhou pelo menos 30 dias no ano, seguidos ou não, e cumpre os outros requisitos (Lei 7.998/1990, art. 9º, I). O valor de um mês em 2027 é R$ 146,00.",
        },
        {
          question: "Como consultar se tenho direito ao abono de 2027?",
          answer:
            "A partir de 5 de fevereiro de 2027, pelo aplicativo Carteira de Trabalho Digital ou pelo portal gov.br, que mostram o valor e a data de pagamento (Resolução Codefat/MTE nº 1.032/2025, art. 6º). Também dá para perguntar no telefone 158, do Ministério do Trabalho, ou numa Superintendência Regional do Trabalho.",
        },
        {
          question: "O abono não apareceu. O que fazer?",
          answer:
            "Confira primeiro os requisitos de 2025. Se você cumpre todos, o motivo mais comum é a empresa não ter informado seus dados no eSocial, ou ter informado errado. Peça a correção à empresa: as informações enviadas até 20 de junho de 2027 entram no pagamento de 15 de outubro de 2027 (Resolução Codefat/MTE nº 1.032/2025, art. 5º, § 2º). Se a empresa não corrigir e você perder o abono por isso, dá para cobrar dela o valor na Justiça do Trabalho, que julga as ações dos empregados contra os empregadores sobre o cadastramento no PIS (Súmula 300 do TST), com base no dever de reparar o dano causado por omissão (Código Civil, arts. 186 e 927).",
        },
        {
          question: "Servidor público recebe o abono salarial?",
          answer:
            "Recebe pelo Pasep, pago pelo Banco do Brasil, com os mesmos requisitos: 5 anos de cadastro, pelo menos 30 dias de trabalho no ano-base e remuneração média dentro do limite (Lei 7.998/1990, arts. 9º e 9º-A, § 1º).",
        },
        {
          question: "Abono salarial é o mesmo que as cotas do PIS?",
          answer:
            "Não. O abono é o benefício anual de até um salário mínimo. As cotas do PIS/Pasep são o saldo das contas individuais que recebiam depósitos até a Constituição de 1988, que preservou esse patrimônio (art. 239, § 2º); as contas não reclamadas por mais de 20 anos podem ser encerradas depois de aviso no Diário Oficial (ADCT, art. 121, incluído pela Emenda Constitucional 126/2022).",
        },
      ],
      sections: [
        {
          title: "Quem tem direito ao abono salarial de 2027",
          paragraphs: [
            "São quatro requisitos ao mesmo tempo, todos olhando para 2025, o ano-base do abono de 2027: estar cadastrado no PIS/Pasep há pelo menos 5 anos; ter trabalhado pelo menos 30 dias no ano, seguidos ou não, para empresa ou órgão público que contribui para o PIS ou o Pasep; ter recebido remuneração média de até R$ 2.874,00 por mês; e ter os dados informados corretamente pelo empregador no eSocial (Lei 7.998/1990, art. 9º; Constituição, art. 239, § 3º; Resolução Codefat/MTE nº 1.032/2025, arts. 3º e 5º).",
            "Os 5 anos de cadastro são contados dia a dia, a partir da admissão no primeiro emprego com empregador que contribui para o programa, e precisam estar completos no ano-base (Resolução Codefat/MTE nº 1.032/2025, arts. 2º e 3º, § 9º). Quem teve o primeiro emprego com carteira assinada em 2021 ou depois ainda não completa os 5 anos em 2025 e fica fora do abono de 2027.",
          ],
        },
        {
          title: "Quanto você recebe: valor por meses trabalhados em 2025",
          paragraphs: [
            "O abono vale 1/12 do salário mínimo da data do pagamento para cada mês trabalhado no ano-base. A fração de 15 dias ou mais conta como mês inteiro, e o valor final é arredondado para o real seguinte (Lei 7.998/1990, art. 9º, §§ 2º a 4º).",
            "Com o salário mínimo de R$ 1.743,00 (Decreto 13.219/2026), a regra da lei dá: 1 mês, R$ 146,00; 2 meses, R$ 291,00; 3 meses, R$ 436,00; 4 meses, R$ 581,00; 5 meses, R$ 727,00; 6 meses, R$ 872,00; 7 meses, R$ 1.017,00; 8 meses, R$ 1.162,00; 9 meses, R$ 1.308,00; 10 meses, R$ 1.453,00; 11 meses, R$ 1.598,00; 12 meses, R$ 1.743,00. O valor oficial de cada trabalhador aparece na consulta a partir de 5 de fevereiro de 2027.",
            "Quem tem conta individual antiga no PIS-Pasep tem os rendimentos dessa conta computados no valor do abono (Lei 7.998/1990, art. 9º, § 1º).",
          ],
        },
        {
          title: "Calendário de pagamento do abono 2027",
          paragraphs: [
            "O calendário divulgado pelo Ministério do Trabalho e Emprego segue o mês de nascimento: janeiro, a partir de 15 de fevereiro de 2027; fevereiro, 15 de março; março e abril, 15 de abril; maio e junho, 17 de maio; julho e agosto, 15 de junho; setembro e outubro, 15 de julho; novembro e dezembro, 16 de agosto. O dinheiro fica disponível até 30 de dezembro de 2027. A regra está na Resolução Codefat/MTE nº 1.032/2025 (art. 15): dia 15 de cada período ou o primeiro dia útil seguinte.",
            "Na Caixa (PIS), o pagamento sai de preferência por crédito em conta corrente, poupança, Conta Digital ou no CAIXA Tem; quem não tem conta saca em agências, lotéricas, caixas eletrônicos e correspondentes CAIXA Aqui. No Banco do Brasil (Pasep), o crédito vai para a conta no banco, por TED ou PIX para contas de outros bancos, ou é pago no caixa da agência para quem não tem chave PIX, segundo o Ministério do Trabalho.",
          ],
        },
        {
          title: "Como é calculado o limite de R$ 2.874,00",
          paragraphs: [
            "Antes da Emenda Constitucional 135/2024, o limite era de dois salários mínimos de remuneração mensal. A emenda fixou o limite em duas vezes o salário mínimo do ano-base do abono de 2025 e passou a corrigi-lo, a partir de 2026, pela inflação medida pelo INPC do segundo ano anterior ao pagamento, e não mais pelo salário mínimo (Constituição, art. 239, § 3º). Por isso o limite do abono de 2026 foi de R$ 2.766,00 e o de 2027 é de R$ 2.874,00, segundo o Ministério do Trabalho.",
            "Como o limite passou a seguir a inflação, e não o salário mínimo, ele pode valer menos salários mínimos com o passar dos anos. A Constituição garante que ele não fique abaixo de 1,5 salário mínimo do período trabalhado (art. 239, § 3º-A).",
            "Para saber se você está dentro do limite, some as remunerações dos meses trabalhados em 2025 e divida pelo número desses meses (Resolução Codefat/MTE nº 1.032/2025, art. 3º, § 6º). Entram salário, horas extras, adicionais e gorjetas; ficam de fora o 13º salário e o terço de férias (art. 3º, §§ 4º e 5º). Exemplo: quem trabalhou 10 meses em 2025 e recebeu R$ 28.000,00 nesses meses, sem contar 13º e terço de férias, teve média de R$ 2.800,00 e está dentro do limite.",
          ],
        },
        {
          title: "Se o abono não aparecer: eSocial, correção e Justiça do Trabalho",
          paragraphs: [
            "O governo identifica quem tem direito pelo que o empregador declarou no eSocial (Resolução Codefat/MTE nº 1.032/2025, art. 5º). Se a empresa não informou o vínculo, informou o salário errado ou deixou de enviar os dados, o abono não aparece. O primeiro passo é pedir a correção à empresa; o Ministério do Trabalho atende pelo telefone 158 e nas Superintendências Regionais do Trabalho.",
            "A resolução dá prazos: as informações enviadas até 20 de junho de 2027 entram no pagamento de 15 de outubro de 2027; depois disso, só no calendário seguinte, sem recurso administrativo; e as correções dos 5 anos-base anteriores também são processadas e pagas (art. 5º, §§ 2º a 4º). Ou seja, um abono perdido por erro da empresa em anos anteriores ainda pode ser recebido se ela corrigir o eSocial.",
            "Se a empresa se recusar a corrigir, ou se o abono já tiver sido perdido, o trabalhador pode cobrar dela o valor na Justiça do Trabalho, que julga as ações dos empregados contra os empregadores sobre o cadastramento no PIS (Súmula 300 do TST). O fundamento é o dever de reparar o dano causado por omissão (Código Civil, arts. 186 e 927), e o prazo é de 5 anos, até 2 anos depois do fim do contrato (Constituição, art. 7º, XXIX). Contracheques, termo de rescisão e extrato do FGTS ajudam a provar os meses trabalhados e o salário.",
          ],
        },
      ],
    },
    relatedActions: ["verbas-rescisorias", "demissao-sem-justa-causa"],
    relacionadosFixos: ["previdenciario/o-que-muda-em-2027-inss-e-trabalho"],
    updatedAt: "2026-12-28",
  },
  // ============================================================
  // O QUE MUDA EM 2027 (29/12/2026): artigo que junta as mudanças do ano com as datas.
  // Conferido no Planalto em 29/12/2026: Constituição, art. 201, § 2º; Lei 8.213/1991, art. 41-A; Lei 8.742/1993,
  // art. 20, § 3º; Decreto 3.048/1999, arts. 103, 103-O e 173 (Decreto 13.213/2026). Já conferidos nesta fila:
  // Decreto 13.219/2026 (item 53), Lei 15.371/2026 e Decreto 13.213/2026 (artigo da licença-paternidade), LC 238/2026
  // e a página da PGFN (item 90), Emenda 103/2019, arts. 15, 16 e 18 (itens 5 e 54), Emenda 141/2026 (artigo da 6x1)
  // e o calendário do abono do MTE de 09/12/2026 (artigo do abono).
  // Item 183 (29/12/2026): seção do MEI em 2027 conferida no Planalto no item 182: LC 238/2026, arts. 1º, 2º e 10;
  // LC 123/2006, arts. 18-A, § 11, e 18-C; LC 214/2025, arts. 517 e 544, III, e o Anexo VII dos valores fixos do MEI.
  // Item 185 (29/12/2026): Portaria Conjunta RFB/PGFN 740/2026 lida no DOU (arts. 2º, 4º, 10 e 11); 20/2/2027 é sábado, e o DAS
  // de janeiro vence em 22/2 (Resolução CGSN 140/2018, art. 40).
  // ============================================================
  {
    id: "o-que-muda-em-2027",
    nicheId: "previdenciario",
    slug: "o-que-muda-em-2027-inss-e-trabalho",
    title: "O Que Muda em 2027 no INSS, no Trabalho e para o MEI",
    metaTitle: "O que muda em 2027 no INSS, no trabalho e para o MEI",
    metaDescription:
      "Salário mínimo de R$ 1.743, licença-paternidade de 10 dias, perdão das dívidas do MEI, aposentadoria com 94 e 104 pontos e jornada de 40 horas: datas de 2027.",
    keywords: [
      "o que muda em 2027",
      "o que muda no inss em 2027",
      "mudanças 2027 trabalhador",
      "novidades inss 2027",
      "salário mínimo 2027",
      "licença paternidade 2027",
      "perdão dívidas mei 2027",
      "aposentadoria 2027 pontos",
      "jornada 40 horas 2027",
      "abono pis 2027",
      "bpc 2027",
      "limite mei 2027",
      "das mei 2027",
    ],
    excerpt:
      "Em 1º de janeiro de 2027 entram o salário mínimo de R$ 1.743,00, a licença-paternidade de 10 dias paga como salário-paternidade, o perdão das dívidas do MEI com o INSS e as novas exigências das regras de transição da aposentadoria. Em 16 de dezembro, a jornada máxima cai para 40 horas por semana.",
    content: {
      intro:
        "Em resumo: 2027 começa com várias mudanças ao mesmo tempo. Em 1º de janeiro, o salário mínimo passa a R$ 1.743,00 (Decreto 13.219/2026), e com ele o piso das aposentadorias, pensões e auxílios do INSS, o BPC/LOAS e o valor máximo do abono salarial; a licença-paternidade passa a 10 dias, paga como salário-paternidade (Lei 15.371/2026 e Decreto 13.213/2026); as contribuições do MEI ao INSS vencidas até 13 de outubro de 2026 são perdoadas sem pedido (Lei Complementar 238/2026); e as regras de transição da aposentadoria passam a exigir 94 pontos da mulher e 104 do homem (Emenda Constitucional 103/2019). Em 15 de fevereiro começa o pagamento do abono salarial PIS/Pasep. Em 16 de dezembro de 2027, a jornada máxima cai de 42 para 40 horas por semana (Emenda Constitucional 141/2026). O teto do INSS e as tabelas de contribuição e do seguro-desemprego de 2027 saem em janeiro.",
      whatIs:
        "Não é uma lei só: são normas publicadas ao longo de 2026, cada uma com a sua data de início. Algumas valem para todos de uma vez, como o salário mínimo. Outras dependem da situação de cada pessoa, como as regras de transição da aposentadoria, que mudam a cada 1º de janeiro e só se aplicam a quem já contribuía para o INSS antes da Reforma da Previdência, em 13/11/2019. Abaixo está cada mudança com a norma, a data e quem ela atinge; no fim da página ficam os artigos e as perguntas do site que explicam cada assunto em detalhe.",
      whenYouHaveRight: [
        "Aposentadoria, pensão ou auxílio do INSS no valor do salário mínimo: passa a R$ 1.743,00 em 1º/1/2027",
        "BPC/LOAS: R$ 1.743,00, para família com renda de até R$ 435,75 por pessoa",
        "Pai com carteira assinada: licença-paternidade de 10 dias a partir de 1º/1/2027",
        "Pai segurado do INSS, inclusive o aposentado que voltou a trabalhar: salário-paternidade a partir de 1º/1/2027",
        "MEI com contribuição ao INSS vencida até 13/10/2026: perdão automático, desde que pague em dia os DAS de janeiro a junho de 2027",
        "MEI: limite de faturamento de R$ 110 mil em 2027 e até 2 empregados; a contribuição ao INSS passa a R$ 87,15",
        "Quem já contribuía antes de 13/11/2019: na regra de pontos, 94 (mulher) e 104 (homem); na regra da idade mínima, 60 e 65 anos; nas duas, 30 e 35 anos de contribuição",
        "Quem trabalhou com carteira assinada em 2025 e ganhou em média até R$ 2.874,00 por mês: abono PIS/Pasep a partir de 15/2/2027",
        "Empregados em geral: jornada de até 42 horas por semana, e de até 40 horas a partir de 16/12/2027",
      ],
      documents: [
        "Extrato do CNIS, no Meu INSS, para conferir o tempo de contribuição e os pontos",
        "Certidão de nascimento, termo de adoção ou de guarda, para a licença e o salário-paternidade",
        "Comprovantes de pagamento dos DAS do MEI de 2027",
        "Extrato da dívida no Regularize (código de receita 1537), para conferir o perdão do MEI",
        "Carteira de Trabalho Digital, para conferir os meses de 2025 que contam para o abono",
      ],
      deadlines:
        "1º/1/2027: salário mínimo de R$ 1.743,00, licença-paternidade de 10 dias, perdão das dívidas do MEI, limite do MEI de R$ 110 mil e novas exigências das regras de transição. Até 10/1/2027: data que a PGFN indica para o extrato do MEI aparecer zerado no Regularize. Janeiro: portaria com o teto do INSS e as faixas de contribuição de 2027. De 25/1 a 5/2/2027: pagamento do benefício de janeiro do INSS, o primeiro com os valores de 2027 (de 1º a 5/2 para quem recebe acima do salário mínimo). 15/2/2027: começa o pagamento do abono PIS/Pasep, para os nascidos em janeiro. De 22/2 a 20/7/2027: vencem os DAS de janeiro a junho, no dia 20 de cada mês ou no dia útil seguinte, que o MEI precisa pagar em dia para manter o perdão. 16/12/2027: a jornada máxima passa a 40 horas por semana.",
      faq: [
        {
          question: "Qual é o salário mínimo de 2027?",
          answer:
            "R$ 1.743,00, a partir de 1º de janeiro de 2027 (Decreto 13.219/2026, art. 1º). Em 2026 era R$ 1.621,00. É também o menor valor das aposentadorias, pensões e auxílios do INSS e o valor do BPC/LOAS. No INSS, o valor novo vem no benefício de janeiro, pago a partir de 25 de janeiro.",
        },
        {
          question: "O que muda na licença-paternidade em 2027?",
          answer:
            "Ela passa de 5 para 10 dias a partir de 1º de janeiro de 2027 e é paga como salário-paternidade, um benefício da Previdência (Lei 15.371/2026 e Decreto 13.213/2026). Sobe para 15 dias em 2028 e para 20 dias em 2029; esta última etapa depende do cumprimento da meta fiscal.",
        },
        {
          question: "O MEI precisa pedir o perdão das dívidas?",
          answer:
            "Não. Segundo a PGFN, a baixa das contribuições do MEI ao INSS vencidas até 13/10/2026 é automática a partir de 1º/1/2027, sem pedido e sem taxa (Lei Complementar 238/2026). Para não perder o perdão, quem continua MEI precisa pagar em dia os DAS de janeiro a junho de 2027.",
        },
        {
          question: "Qual é o limite de faturamento do MEI em 2027?",
          answer:
            "R$ 110 mil por ano em 2027 e R$ 140 mil a partir de 2028; em 2026, R$ 81 mil. Quem abrir o MEI em 2027 tem limite de R$ 9.166,67 por mês de atividade no ano. O MEI também pode ter até 2 empregados a partir de 1º/1/2027 (Lei Complementar 238/2026, arts. 1º, 2º e 10).",
        },
        {
          question: "Quantos pontos são necessários para se aposentar em 2027?",
          answer:
            "94 pontos para a mulher e 104 para o homem, somando a idade e o tempo de contribuição, com pelo menos 30 e 35 anos de contribuição (Emenda Constitucional 103/2019, art. 15). A regra vale para quem já contribuía antes de 13/11/2019.",
        },
        {
          question: "Quando a jornada de trabalho cai para 40 horas?",
          answer:
            "Em 16 de dezembro de 2027 (Emenda Constitucional 141/2026). Desde 16/12/2026, o limite é de 42 horas por semana, com 2 dias de descanso semanal remunerado.",
        },
        {
          question: "Quando sai o teto do INSS de 2027?",
          answer:
            "O teto e as faixas de contribuição costumam sair em janeiro, em portaria do Ministério da Previdência Social e do Ministério da Fazenda. Os valores entram nesta página quando forem publicados.",
        },
      ],
      sections: [
        {
          title: "1º de janeiro: salário mínimo de R$ 1.743,00",
          paragraphs: [
            "O salário mínimo passa de R$ 1.621,00 para R$ 1.743,00 em 1º de janeiro de 2027 (Decreto 13.219/2026, art. 1º). Nenhum benefício do INSS que substitua o salário, como aposentadoria, pensão por morte e auxílio por incapacidade, pode ser menor que o salário mínimo (Constituição, art. 201, § 2º); por isso, quem recebe o piso passa a receber R$ 1.743,00. Quem recebe mais que o mínimo tem o reajuste anual na mesma data, pelo INPC do IBGE, proporcional ao tempo de benefício no último ano (Lei 8.213/1991, art. 41-A); o índice sai em janeiro. O valor novo chega no benefício de janeiro: segundo o calendário de pagamentos que o INSS divulgou em 8 de dezembro de 2026, ele é pago de 25 de janeiro a 5 de fevereiro para quem recebe até um salário mínimo, conforme o final do benefício, e de 1º a 5 de fevereiro para quem recebe acima.",
            "O BPC/LOAS, que paga um salário mínimo por mês ao idoso com 65 anos ou mais e à pessoa com deficiência de família de baixa renda, também passa a R$ 1.743,00. O limite de renda para ter direito é de 1/4 do salário mínimo por pessoa da família (Lei 8.742/1993, art. 20, § 3º): R$ 435,75 em 2027.",
          ],
        },
        {
          title: "1º de janeiro: licença-paternidade de 10 dias e salário-paternidade",
          paragraphs: [
            "A Lei 15.371/2026 entra em vigor em 1º de janeiro de 2027. A licença-paternidade passa de 5 para 10 dias em 2027, 15 dias em 2028 e 20 dias em 2029, e a etapa dos 20 dias depende do cumprimento da meta fiscal (art. 11). O pagamento vira um benefício da Previdência, o salário-paternidade, regulamentado pelo Decreto 13.213/2026: para quem tem carteira assinada em empresa, a empresa paga e depois é reembolsada; o doméstico, o empregado de MEI, o avulso, o autônomo, o MEI, o segurado especial e quem está desempregado mas mantém a qualidade de segurado recebem direto do INSS. O pai fica protegido contra demissão sem justa causa do início da licença até 1 mês depois do fim e deve avisar a empresa com 30 dias de antecedência.",
            "Quem volta a trabalhar já aposentado também passa a ter direito ao salário-paternidade (Decreto 3.048/1999, arts. 103-O e 173, III, incluídos pelo Decreto 13.213/2026). A aposentada que volta a trabalhar já tinha direito ao salário-maternidade (arts. 103 e 173, II).",
          ],
        },
        {
          title: "1º de janeiro: perdão das dívidas do MEI com o INSS",
          paragraphs: [
            "A Lei Complementar 238/2026 perdoa as contribuições do MEI ao INSS vencidas até 13 de outubro de 2026, com multa e juros (art. 5º). A Receita Federal e a Procuradoria-Geral da Fazenda Nacional (PGFN) dão baixa nessas dívidas sem pedido a partir de 1º de janeiro de 2027, e o perdão vale só para a parte do INSS do DAS: o ICMS e o ISS continuam devidos (Portaria Conjunta RFB/PGFN 740/2026, arts. 2º e 4º). Quem continua MEI precisa pagar em dia os DAS de janeiro a junho de 2027 para não perder o perdão. Eles vencem no dia 20 de cada mês, de fevereiro a julho, ou no dia útil seguinte quando o dia 20 cai em fim de semana ou feriado: o de janeiro, por exemplo, vence em 22 de fevereiro (Lei Complementar 238/2026, art. 5º, § 4º, e art. 10 da portaria). Quem já pagou não recebe de volta (Lei Complementar 238/2026, art. 5º, § 3º), e quem discute a dívida na Justiça precisa desistir da ação (art. 6º).",
            "A lei não diz se os meses perdoados contam como contribuição para a aposentadoria. A Receita e a PGFN vão mandar ao INSS a lista das dívidas perdoadas (art. 11 da portaria), e a PGFN informa que esse efeito será definido pelo INSS. A PGFN também orienta esperar até 10 de janeiro de 2027 para ver o extrato zerado no Regularize. Não é preciso pagar taxa nem contratar ninguém para receber o perdão: desconfie de mensagem que cobre por isso.",
          ],
        },
        {
          title: "1º de janeiro: limite de R$ 110 mil, 2 empregados e DAS novo para o MEI",
          paragraphs: [
            "Em 2027, o limite de faturamento do MEI sobe de R$ 81 mil para R$ 110 mil por ano, e para R$ 140 mil a partir de 2028; quem abrir o MEI em 2027 tem limite de R$ 9.166,67 por mês de atividade no ano (Lei Complementar 238/2026, arts. 1º, 2º e 10). O MEI também pode ter até 2 empregados, que recebam um salário mínimo ou o piso da categoria; até 2026, o limite é de 1 (Lei Complementar 123/2006, art. 18-C, na redação da Lei Complementar 238/2026).",
            "A contribuição do MEI ao INSS, de 5% do salário mínimo, passa de R$ 81,05 para R$ 87,15 a partir da contribuição de janeiro, que vence em fevereiro (Lei Complementar 123/2006, art. 18-A, § 11). Com a reforma tributária, o DAS passa a ter também a CBS e o IBS, que somam R$ 1,00 por mês em 2027 e 2028; o ICMS (R$ 1,00) e o ISS (R$ 5,00) mantêm os valores (Lei Complementar 214/2025, art. 517 e Anexo VII). Os valores de cada plano de contribuição do autônomo e do MEI estão no artigo sobre o INSS do autônomo e do MEI em 2027, entre os artigos relacionados.",
          ],
        },
        {
          title: "1º de janeiro: regras de transição da aposentadoria",
          paragraphs: [
            "Para quem já contribuía antes de 13/11/2019, a regra de pontos, que soma a idade e o tempo de contribuição, passa a exigir 94 pontos da mulher e 104 do homem, com pelo menos 30 e 35 anos de contribuição (Emenda Constitucional 103/2019, art. 15). Na regra da idade mínima, a idade sobe para 60 anos (mulher) e 65 anos (homem), também com 30 e 35 anos de contribuição (art. 16). Em 2026 eram 93 e 103 pontos e 59 anos e 6 meses ou 64 anos e 6 meses. Com os 65 anos de 2027, a idade mínima do homem para de subir; a da mulher continua subindo 6 meses por ano até chegar a 62 anos.",
            "A aposentadoria por idade de quem já contribuía antes da reforma continua aos 62 anos para a mulher e 65 para o homem, com 15 anos de contribuição (art. 18). Antes de pedir, vale conferir no extrato do CNIS se todo o tempo de contribuição está lá: período sem registro pode ser incluído com documentos.",
          ],
        },
        {
          title: "15 de fevereiro: abono salarial PIS/Pasep",
          paragraphs: [
            "O abono de 2027 usa os dados de 2025: tem direito quem trabalhou com carteira assinada em empresa, ou como servidor público, por pelo menos 30 dias naquele ano, ganhou em média até R$ 2.874,00 por mês e está inscrito no PIS/Pasep há pelo menos 5 anos. O valor é proporcional aos meses trabalhados em 2025 e chega a R$ 1.743,00 para quem trabalhou o ano todo. O pagamento começa em 15 de fevereiro de 2027 para os nascidos em janeiro e vai até 16 de agosto, conforme o mês de nascimento, e o dinheiro fica disponível até 30 de dezembro de 2027, segundo o calendário divulgado pelo Ministério do Trabalho e Emprego em 9 de dezembro de 2026.",
          ],
        },
        {
          title: "16 de dezembro: jornada de 40 horas por semana",
          paragraphs: [
            "Desde 16 de dezembro de 2026, a jornada normal de trabalho tem limite de 42 horas por semana e o descanso semanal remunerado é de 2 dias, um deles preferencialmente no domingo: na prática, é o fim da escala 6x1 como regra (Emenda Constitucional 141/2026). Em 16 de dezembro de 2027, o limite cai para 40 horas semanais. A redução não pode diminuir o salário nem os pisos e vale para os contratos em vigor, inclusive de trabalhadores rurais e domésticos.",
          ],
        },
        {
          title: "O que ainda não saiu",
          paragraphs: [
            "O teto do INSS, as faixas de contribuição de empregados, domésticos e avulsos e o limite de renda do auxílio-reclusão de 2027 costumam sair em janeiro, em portaria do Ministério da Previdência Social e do Ministério da Fazenda. A tabela das parcelas do seguro-desemprego também é atualizada no começo do ano. Os valores entram nesta página quando forem publicados.",
            "Se o INSS negar o salário-paternidade, se a empresa recusar a licença ou se houver dúvida sobre qual regra de aposentadoria usar em 2027, a equipe do escritório pode analisar os documentos pelo WhatsApp e explicar os caminhos possíveis.",
          ],
        },
      ],
      titulos: { quando: "Quem é atingido", documentos: "Documentos para conferir", prazos: "Calendário de 2027" },
    },
    relatedActions: ["bpc-loas", "auxilio-doenca"],
    relacionadosFixos: [
      "trabalhista/licenca-paternidade",
      "previdenciario/calendario-inss-2027",
      "previdenciario/contribuicao-inss-autonomo-mei",
      "previdenciario/aposentadoria-2026-regras",
      "previdenciario/bpc-loas",
      "trabalhista/abono-salarial-pis-pasep",
      "trabalhista/fim-da-escala-6x1-jornada-40-horas",
    ],
    perguntasFixas: [
      "perdao-das-dividas-do-mei",
      "mei-tem-direito-aposentadoria",
      "posso-trabalhar-recebendo-aposentadoria",
      "o-que-e-bpc-loas-quem-tem-direito",
    ],
    updatedAt: "2026-12-29",
  },
  // ============================================================
  // CALENDÁRIO DO INSS 2027 (29/12/2026): a tabela oficial de pagamentos, mês a mês.
  // Conferido em 29/12/2026 no gov.br/inss ("Calendário de pagamentos do INSS de 2027 está disponível", publicado em
  // 08/12/2026, imagem calendario_2027.jpeg) e na Agência Gov da mesma data (texto do INSS: final do benefício,
  // Extrato de Pagamento e Central 135 de segunda a sábado, das 7h às 22h). As 130 datas foram conferidas contra os
  // dias úteis (item108_edita.py). Salário mínimo, Constituição art. 201 § 2º e Lei 8.213 art. 41-A: artigo de 2027.
  // ============================================================
  {
    id: "calendario-inss-2027",
    nicheId: "previdenciario",
    slug: "calendario-inss-2027",
    title: "Calendário do INSS 2027: Datas de Pagamento por Final do Benefício",
    metaTitle: "Calendário do INSS 2027: datas por final do benefício",
    metaDescription:
      "Tabela oficial do INSS para 2027: até um salário mínimo, o benefício de janeiro cai de 25/1 a 5/2; acima do piso, de 1º a 5/2. Veja as datas de todos os meses.",
    keywords: [
      "calendário INSS 2027",
      "calendário de pagamento INSS 2027",
      "tabela de pagamento INSS 2027",
      "pagamento INSS janeiro 2027",
      "pagamento INSS dezembro 2026",
      "final do benefício INSS",
      "quando cai o INSS",
      "data de pagamento aposentadoria 2027",
      "calendário BPC 2027",
      "INSS acima do salário mínimo 2027",
    ],
    excerpt:
      "O INSS divulgou em 8/12/2026 a tabela de pagamentos de 2027. Quem recebe até um salário mínimo recebe o benefício de janeiro de 25/1 a 5/2; quem recebe acima do piso, de 1º a 5/2. Veja as datas de cada mês e como achar o seu final.",
    content: {
      intro:
        "Em resumo: a data em que o benefício do INSS cai na conta depende do último número do cartão, antes do traço, e de quanto a pessoa recebe. Em 2027, quem recebe até um salário mínimo recebe o benefício de janeiro entre 25 de janeiro e 5 de fevereiro; quem recebe acima do piso, entre 1º e 5 de fevereiro. As tabelas abaixo são as do calendário oficial que o INSS divulgou em 8 de dezembro de 2026.",
      whatIs:
        "O calendário de pagamentos é a tabela anual do INSS com o dia em que cada benefício é depositado em cada mês: aposentadorias, pensões, auxílios e o BPC/LOAS. São duas tabelas. Quem recebe até um salário mínimo recebe nos últimos dias úteis do mês ou nos primeiros do mês seguinte, conforme o final do benefício. Quem recebe acima do piso recebe nos primeiros dias úteis do mês seguinte. A data vale para o benefício do mês: o de janeiro de 2027, por exemplo, é pago entre 25 de janeiro e 5 de fevereiro.",
      whenYouHaveRight: [
        "Pegue o número do benefício: ele está no cartão, na carta de concessão e no Meu INSS",
        "Veja o último número antes do traço, sem o dígito que vem depois do hífen: no benefício 010.123.456-8, o final é 6",
        "Quem recebe até um salário mínimo procura o seu final nas tabelas de até um salário mínimo, do final 1 ao final 0",
        "Quem recebe acima do salário mínimo procura nas tabelas de acima do piso, em que os finais vêm em pares: 1 e 6, 2 e 7, 3 e 8, 4 e 9, 5 e 0",
        "O BPC/LOAS paga um salário mínimo e por isso segue as tabelas de até um salário mínimo",
      ],
      documents: [
        "Meu INSS, pelo site ou pelo aplicativo, na opção \"Extrato de Pagamento\"",
        "Calendário de 2027 em PDF, no site ou no aplicativo Meu INSS",
        "Central de Atendimento 135, de segunda a sábado, das 7h às 22h",
        "Cartão do benefício ou carta de concessão, para saber o número do benefício",
      ],
      deadlines:
        "Benefício de dezembro de 2026: até um salário mínimo, finais 1 a 5 de 22 a 30/12/2026 e finais 6 a 0 de 4 a 8/1/2027; acima do piso, de 4 a 8/1/2027. Benefício de janeiro de 2027, o primeiro com o salário mínimo de R$ 1.743,00: até um salário mínimo, de 25/1 a 5/2/2027; acima do piso, de 1º a 5/2/2027. Benefício de dezembro de 2027: até um salário mínimo, de 23/12/2027 a 7/1/2028; acima do piso, de 3 a 7/1/2028.",
      faq: [
        {
          question: "Quando cai o pagamento do INSS de janeiro de 2027?",
          answer:
            "Para quem recebe até um salário mínimo, de 25 de janeiro a 5 de fevereiro de 2027, conforme o final do benefício: final 1 em 25/1 e final 0 em 5/2. Para quem recebe acima do piso, de 1º a 5 de fevereiro. As datas são as da tabela de pagamentos de 2027 divulgada pelo INSS em 8/12/2026.",
        },
        {
          question: "Como saber o final do meu benefício?",
          answer:
            "É o último número antes do traço, sem o dígito que vem depois do hífen. No benefício 010.123.456-8, o final é 6. O número está no cartão do benefício, na carta de concessão e no Meu INSS.",
        },
        {
          question: "Quando cai o benefício de dezembro de 2026?",
          answer:
            "Para quem recebe até um salário mínimo, os finais 1 a 5 recebem de 22 a 30 de dezembro de 2026, e os finais 6 a 0, de 4 a 8 de janeiro de 2027. Quem recebe acima do piso recebe de 4 a 8 de janeiro de 2027.",
        },
        {
          question: "O BPC/LOAS segue qual tabela?",
          answer:
            "A de quem recebe até um salário mínimo, porque o BPC/LOAS paga exatamente um salário mínimo por mês: R$ 1.743,00 a partir do benefício de janeiro de 2027.",
        },
        {
          question: "Quando recebo o benefício com o reajuste de 2027?",
          answer:
            "No benefício de janeiro de 2027. Quem recebe o piso passa a R$ 1.743,00 e recebe de 25 de janeiro a 5 de fevereiro; quem recebe acima do mínimo tem o reajuste pelo INPC (Lei 8.213/1991, art. 41-A) e recebe de 1º a 5 de fevereiro.",
        },
        {
          question: "Onde vejo a data e o valor do meu benefício?",
          answer:
            "No Meu INSS, pelo site ou pelo aplicativo, na opção \"Extrato de Pagamento\". A Central de Atendimento 135 também informa, de segunda a sábado, das 7h às 22h.",
        },
      ],
      sections: [
        {
          title: "Até um salário mínimo: benefícios de dezembro de 2026 a junho de 2027",
          paragraphs: [
            "Cada coluna é o mês do benefício, e cada linha, o último número do cartão antes do traço. Os finais 1 a 5 recebem no fim do próprio mês; os finais 6 a 0, no começo do mês seguinte. O benefício de dezembro de 2026 do final 6, por exemplo, cai em 4 de janeiro de 2027.",
          ],
          tabela: {
            colunas: ["Final", "Dez 2026", "Jan 2027", "Fev 2027", "Mar 2027", "Abr 2027", "Mai 2027", "Jun 2027"],
            linhas: [
              ["1", "22/dez", "25/jan", "22/fev", "24/mar", "26/abr", "24/mai", "24/jun"],
              ["2", "23/dez", "26/jan", "23/fev", "25/mar", "27/abr", "25/mai", "25/jun"],
              ["3", "28/dez", "27/jan", "24/fev", "29/mar", "28/abr", "26/mai", "28/jun"],
              ["4", "29/dez", "28/jan", "25/fev", "30/mar", "29/abr", "28/mai", "29/jun"],
              ["5", "30/dez", "29/jan", "26/fev", "31/mar", "30/abr", "31/mai", "30/jun"],
              ["6", "4/jan", "1/fev", "1/mar", "1/abr", "3/mai", "1/jun", "1/jul"],
              ["7", "5/jan", "2/fev", "2/mar", "2/abr", "4/mai", "2/jun", "2/jul"],
              ["8", "6/jan", "3/fev", "3/mar", "5/abr", "5/mai", "3/jun", "5/jul"],
              ["9", "7/jan", "4/fev", "4/mar", "6/abr", "6/mai", "4/jun", "6/jul"],
              ["0", "8/jan", "5/fev", "5/mar", "7/abr", "7/mai", "7/jun", "7/jul"],
            ],
          },
        },
        {
          title: "Até um salário mínimo: benefícios de julho a dezembro de 2027",
          paragraphs: [
            "O benefício de dezembro de 2027 dos finais 6 a 0 é pago em janeiro de 2028, de 3 a 7 de janeiro.",
          ],
          tabela: {
            colunas: ["Final", "Jul 2027", "Ago 2027", "Set 2027", "Out 2027", "Nov 2027", "Dez 2027"],
            linhas: [
              ["1", "26/jul", "25/ago", "24/set", "25/out", "24/nov", "23/dez"],
              ["2", "27/jul", "26/ago", "27/set", "26/out", "25/nov", "27/dez"],
              ["3", "28/jul", "27/ago", "28/set", "27/out", "26/nov", "28/dez"],
              ["4", "29/jul", "30/ago", "29/set", "28/out", "29/nov", "29/dez"],
              ["5", "30/jul", "31/ago", "30/set", "29/out", "30/nov", "30/dez"],
              ["6", "2/ago", "1/set", "1/out", "1/nov", "1/dez", "3/jan"],
              ["7", "3/ago", "2/set", "4/out", "3/nov", "2/dez", "4/jan"],
              ["8", "4/ago", "3/set", "5/out", "4/nov", "3/dez", "5/jan"],
              ["9", "5/ago", "6/set", "6/out", "5/nov", "6/dez", "6/jan"],
              ["0", "6/ago", "8/set", "7/out", "8/nov", "7/dez", "7/jan"],
            ],
          },
        },
        {
          title: "Acima do salário mínimo: benefícios de dezembro de 2026 a junho de 2027",
          paragraphs: [
            "Quem recebe mais que o salário mínimo recebe nos primeiros dias úteis do mês seguinte ao do benefício, e cada data serve para dois finais.",
          ],
          tabela: {
            colunas: ["Finais", "Dez 2026", "Jan 2027", "Fev 2027", "Mar 2027", "Abr 2027", "Mai 2027", "Jun 2027"],
            linhas: [
              ["1 e 6", "4/jan", "1/fev", "1/mar", "1/abr", "3/mai", "1/jun", "1/jul"],
              ["2 e 7", "5/jan", "2/fev", "2/mar", "2/abr", "4/mai", "2/jun", "2/jul"],
              ["3 e 8", "6/jan", "3/fev", "3/mar", "5/abr", "5/mai", "3/jun", "5/jul"],
              ["4 e 9", "7/jan", "4/fev", "4/mar", "6/abr", "6/mai", "4/jun", "6/jul"],
              ["5 e 0", "8/jan", "5/fev", "5/mar", "7/abr", "7/mai", "7/jun", "7/jul"],
            ],
          },
        },
        {
          title: "Acima do salário mínimo: benefícios de julho a dezembro de 2027",
          paragraphs: [
            "O benefício de dezembro de 2027 de quem recebe acima do piso é pago de 3 a 7 de janeiro de 2028.",
          ],
          tabela: {
            colunas: ["Finais", "Jul 2027", "Ago 2027", "Set 2027", "Out 2027", "Nov 2027", "Dez 2027"],
            linhas: [
              ["1 e 6", "2/ago", "1/set", "1/out", "1/nov", "1/dez", "3/jan"],
              ["2 e 7", "3/ago", "2/set", "4/out", "3/nov", "2/dez", "4/jan"],
              ["3 e 8", "4/ago", "3/set", "5/out", "4/nov", "3/dez", "5/jan"],
              ["4 e 9", "5/ago", "6/set", "6/out", "5/nov", "6/dez", "6/jan"],
              ["5 e 0", "6/ago", "8/set", "7/out", "8/nov", "7/dez", "7/jan"],
            ],
          },
        },
        {
          title: "Janeiro de 2027: o primeiro pagamento com o novo salário mínimo",
          paragraphs: [
            "O salário mínimo passa a R$ 1.743,00 em 1º de janeiro de 2027 (Decreto 13.219/2026, art. 1º). Como nenhum benefício que substitui o salário pode ser menor que o mínimo (Constituição, art. 201, § 2º), quem recebe o piso passa a receber R$ 1.743,00 no benefício de janeiro, pago de 25 de janeiro a 5 de fevereiro. O BPC/LOAS também passa a R$ 1.743,00.",
            "Quem recebe acima do mínimo tem o reajuste anual na mesma data, pelo INPC do IBGE, proporcional ao tempo de benefício no último ano (Lei 8.213/1991, art. 41-A). O índice sai em janeiro, e o valor novo vem no benefício de janeiro, pago de 1º a 5 de fevereiro. O benefício de dezembro de 2026, pago entre 22 de dezembro e 8 de janeiro, ainda é calculado com os valores de 2026.",
          ],
        },
        {
          title: "Se o benefício não cair na data",
          paragraphs: [
            "O primeiro passo é abrir o Meu INSS, na opção \"Extrato de Pagamento\", onde ficam as informações dos pagamentos de cada mês, ou ligar para a Central 135. Se houver aviso de suspensão ou de corte do benefício, guarde a carta ou a mensagem do INSS com o motivo.",
            "Se o INSS suspendeu ou cortou o benefício e a pessoa não concorda com o motivo, a equipe do escritório pode analisar os documentos pelo WhatsApp e explicar os caminhos possíveis.",
          ],
        },
      ],
      titulos: { quando: "Como achar a sua data", documentos: "Onde conferir a data e o valor", prazos: "Datas mais procuradas" },
    },
    relatedActions: ["bpc-loas", "auxilio-doenca"],
    relacionadosFixos: [
      "previdenciario/o-que-muda-em-2027-inss-e-trabalho",
      "previdenciario/bpc-loas",
      "previdenciario/aposentadoria-2026-regras",
    ],
    perguntasFixas: ["o-que-e-bpc-loas-quem-tem-direito", "posso-trabalhar-recebendo-aposentadoria"],
    updatedAt: "2026-12-29",
  },

  // ============================================================
  // AVISO PRÉVIO (29/12/2026, item 126 do SEO-LOOP): trabalhado, indenizado, proporcional e pedido de demissão.
  // Conferido em 29/12/2026 no Planalto: Constituição, art. 7º, XXI e XXIX; CLT, arts. 391-A, 477 (§§ 6º e 8º),
  // 484-A e 487 a 491; Lei 12.506/2011, art. 1º; Lei Complementar 150/2015, arts. 23 e 24.
  // "Só do empregado": TST, ementas de 2023 a 2025 de várias Turmas (TribuJus, 29/12/2026), sem citar processo no texto.
  // A tabela soma 3 dias por ano completo (Lei 12.506/2011, parágrafo único), até 90.
  // ============================================================
  {
    id: "aviso-previo",
    nicheId: "trabalhista",
    slug: "aviso-previo",
    title: "Aviso Prévio: Trabalhado, Indenizado e Tabela do Proporcional",
    metaTitle: "Aviso prévio: trabalhado, indenizado e tabela de dias",
    metaDescription:
      "Aviso prévio: 30 dias mais 3 por ano de empresa, até 90. Veja a tabela, a diferença entre trabalhado e indenizado, a redução de 2 horas e o pedido de demissão.",
    keywords: [
      "aviso prévio",
      "aviso prévio proporcional",
      "tabela aviso prévio proporcional",
      "aviso prévio trabalhado",
      "aviso prévio indenizado",
      "aviso prévio pedido de demissão",
      "redução de 2 horas aviso prévio",
      "aviso prévio 90 dias",
      "aviso prévio gestante",
      "quantos dias de aviso prévio",
    ],
    excerpt:
      "Quantos dias de aviso prévio você tem, quando ele é trabalhado ou indenizado, como funciona a redução de 2 horas e o que muda no pedido de demissão e no acordo.",
    content: {
      intro:
        "Em resumo: o aviso prévio é o tempo de antecedência que a empresa e o empregado precisam dar antes de encerrar um contrato sem data para terminar. Quem é dispensado sem justa causa tem 30 dias de aviso, mais 3 dias por ano completo na mesma empresa, até o limite de 90 dias (Lei 12.506/2011). A empresa escolhe se a pessoa trabalha nesse período, com 2 horas a menos por dia ou 7 dias corridos de folga, ou se paga os dias sem exigir trabalho, o chamado aviso indenizado. Quem pede demissão também deve avisar, com 30 dias de antecedência.",
      whatIs:
        "O aviso prévio está garantido na Constituição, que prevê no mínimo 30 dias, proporcionais ao tempo de serviço (art. 7º, XXI), e é regulado pela CLT nos artigos 487 a 491. Ele existe para que nenhum dos lados seja pego de surpresa: quem sai ganha tempo para procurar outro emprego, e a empresa ganha tempo para organizar a substituição. Vale nos contratos sem prazo certo, que são a grande maioria. O período do aviso conta como tempo de serviço mesmo quando não é trabalhado (CLT, art. 487, § 1º), e por isso entra na conta do 13º e das férias proporcionais da rescisão.",
      whenYouHaveRight: [
        "Na dispensa sem justa causa, a empresa deve 30 dias de aviso, mais 3 dias por ano completo de casa, até 90",
        "Na rescisão indireta, quando a falta grave é da empresa, o aviso também é devido (CLT, art. 487, § 4º)",
        "No acordo para sair (CLT, art. 484-A), o aviso indenizado é pago pela metade",
        "No pedido de demissão, é o empregado quem deve avisar a empresa com 30 dias de antecedência",
        "Na dispensa por justa causa não há aviso prévio, e no contrato de experiência que termina na data combinada também não, porque o fim já estava marcado",
        "Empregadas e empregados domésticos seguem as mesmas regras de 30 dias mais 3 por ano, até 90 (Lei Complementar 150/2015, art. 23)",
      ],
      documents: [
        "Comunicado do aviso prévio, com a data em que foi entregue e se ele será trabalhado ou indenizado",
        "Carteira de trabalho digital, para conferir a data de admissão e a data de saída",
        "Termo de rescisão (TRCT), que mostra quantos dias de aviso foram pagos",
        "Contracheques dos últimos meses, principalmente se havia horas extras todo mês, porque elas entram no aviso indenizado (CLT, art. 487, § 5º)",
        "Mensagens, e-mails ou registros de ponto que mostrem se a jornada foi reduzida durante o aviso",
        "Extrato do FGTS e comprovante de pagamento das verbas rescisórias",
      ],
      deadlines:
        "A empresa tem até 10 dias, contados do fim do contrato, para pagar as verbas rescisórias e entregar os documentos da rescisão (CLT, art. 477, § 6º). Se atrasar, deve ao empregado uma multa no valor de um salário, a não ser que o atraso tenha sido causado pelo próprio trabalhador (art. 477, § 8º). Para cobrar na Justiça do Trabalho, o prazo é de 2 anos depois do fim do contrato, com direito a pedir os valores dos últimos 5 anos (Constituição, art. 7º, XXIX).",
      faq: [
        {
          question: "Quantos dias de aviso prévio eu tenho?",
          answer:
            "Quem tem até 1 ano na empresa tem 30 dias. A cada ano completo de serviço somam-se 3 dias, até o máximo de 90 dias no total, alcançado com 20 anos de casa (Lei 12.506/2011). Com 5 anos completos, por exemplo, o aviso é de 45 dias.",
        },
        {
          question: "Quem pede demissão precisa cumprir aviso prévio?",
          answer:
            "Precisa. O aviso de quem pede demissão é de 30 dias (CLT, art. 487, II). Se a pessoa sair antes sem acordo, a empresa pode descontar os dias que faltaram (art. 487, § 2º). Os dias a mais por tempo de casa não entram nessa conta, porque o Tribunal Superior do Trabalho entende que eles são um direito só do empregado.",
        },
        {
          question: "Como funciona a redução de 2 horas no aviso trabalhado?",
          answer:
            "Quando a empresa dispensa e pede que o aviso seja trabalhado, a jornada diminui 2 horas por dia, sem desconto no salário. O empregado pode trocar essa redução por 7 dias corridos de folga, também sem desconto (CLT, art. 488). A redução não existe quando é o empregado quem pede demissão.",
        },
        {
          question: "Fiquei grávida durante o aviso prévio. Tenho estabilidade?",
          answer:
            "Tem. A CLT garante a estabilidade da gestante quando a gravidez é confirmada durante o contrato, inclusive no período do aviso prévio, trabalhado ou indenizado (art. 391-A). A mesma regra vale para quem recebeu a guarda provisória de uma criança para adoção.",
        },
        {
          question: "A empresa pode voltar atrás depois de dar o aviso?",
          answer:
            "Pode propor, mas o empregado decide se aceita. Quem deu o aviso pode reconsiderar antes do fim do prazo, e a outra parte é livre para aceitar ou não. Se aceitar, ou se o trabalho continuar depois do fim do prazo, o contrato segue normalmente, como se o aviso não tivesse existido (CLT, art. 489).",
        },
        {
          question: "O que acontece se houver falta grave durante o aviso?",
          answer:
            "Se o empregado comete, durante o aviso, uma falta que a lei considera justa causa, ele perde o restante do prazo (CLT, art. 491). Se a falta grave é da empresa, ela deve pagar a remuneração do período do aviso, sem prejuízo de outras indenizações devidas (art. 490).",
        },
        {
          question: "O aviso prévio indenizado conta para o 13º e as férias?",
          answer:
            "Conta. Os dias do aviso, mesmo sem trabalho, são somados ao tempo de serviço (CLT, art. 487, § 1º), o que pode aumentar o 13º e as férias proporcionais pagos na rescisão. As horas extras feitas com frequência também entram no valor do aviso indenizado (art. 487, § 5º).",
        },
      ],
      sections: [
        {
          title: "Tabela do aviso prévio proporcional",
          paragraphs: [
            "A conta usa os anos completos na mesma empresa: 30 dias de base e mais 3 dias a cada ano, até chegar a 90 dias, o que acontece com 20 anos de casa (Lei 12.506/2011, art. 1º). Ano incompleto não soma: quem tem 4 anos e 10 meses conta 4 anos e tem 42 dias de aviso.",
            "Os dias a mais valem para o aviso que a empresa deve. Quando é o empregado quem pede demissão, o aviso dele continua sendo de 30 dias.",
          ],
          tabela: {
            colunas: ["Tempo na empresa", "Dias de aviso prévio"],
            linhas: [
              ["Menos de 1 ano", "30 dias"],
              ["1 ano", "33 dias"],
              ["2 anos", "36 dias"],
              ["3 anos", "39 dias"],
              ["4 anos", "42 dias"],
              ["5 anos", "45 dias"],
              ["6 anos", "48 dias"],
              ["7 anos", "51 dias"],
              ["8 anos", "54 dias"],
              ["9 anos", "57 dias"],
              ["10 anos", "60 dias"],
              ["11 anos", "63 dias"],
              ["12 anos", "66 dias"],
              ["13 anos", "69 dias"],
              ["14 anos", "72 dias"],
              ["15 anos", "75 dias"],
              ["16 anos", "78 dias"],
              ["17 anos", "81 dias"],
              ["18 anos", "84 dias"],
              ["19 anos", "87 dias"],
              ["20 anos ou mais", "90 dias"],
            ],
          },
        },
        {
          title: "Aviso trabalhado ou indenizado: o que muda",
          paragraphs: [
            "No aviso trabalhado, a pessoa continua indo ao trabalho até o fim do prazo. Quando a dispensa parte da empresa, ela trabalha 2 horas a menos por dia, sem desconto no salário, ou, se preferir, cumpre o horário normal e falta 7 dias corridos, também sem desconto (CLT, art. 488).",
            "No aviso indenizado, o trabalho termina no mesmo dia e a empresa paga os dias de aviso na rescisão. Esses dias continuam contando como tempo de serviço (art. 487, § 1º). Nos dois casos, se sair um reajuste coletivo de salário durante o aviso, o empregado tem direito a ele, mesmo que já tenha recebido o valor do período (art. 487, § 6º).",
          ],
        },
        {
          title: "Pedido de demissão e acordo com a empresa",
          paragraphs: [
            "Quem pede demissão deve avisar com 30 dias de antecedência (CLT, art. 487, II). Se sair sem cumprir, a empresa pode descontar o salário desses dias (art. 487, § 2º), mas também pode dispensar o cumprimento. No Tribunal Superior do Trabalho, o entendimento firmado é que os 3 dias por ano da Lei 12.506/2011 são um direito só do empregado; por isso, quem pede demissão deve 30 dias, mesmo com muitos anos de casa.",
            "No acordo previsto no artigo 484-A da CLT, empresa e empregado encerram o contrato juntos. O aviso prévio, se for indenizado, é pago pela metade, assim como a multa do FGTS; o trabalhador pode sacar até 80% do saldo do FGTS, mas não recebe o seguro-desemprego.",
          ],
        },
        {
          title: "Empregada e empregado doméstico",
          paragraphs: [
            "A Lei Complementar 150/2015 traz as mesmas regras para quem trabalha em casa de família: 30 dias para quem tem até 1 ano com o mesmo empregador, mais 3 dias por ano de serviço, até 90 dias (art. 23). Quando é o empregador quem dispensa, a jornada cai 2 horas por dia ou o empregado falta 7 dias corridos, sem desconto (art. 24). A lei do doméstico diz com todas as letras que o acréscimo de 3 dias por ano é devido ao empregado (art. 23, § 2º).",
          ],
        },
        {
          title: "Quando vale pedir uma análise",
          paragraphs: [
            "Vale conferir a rescisão quando a empresa contou menos dias de aviso do que o tempo de casa permite, não pagou o aviso, exigiu o horário cheio sem a redução, deixou de somar as horas extras habituais ou passou dos 10 dias para pagar. A equipe do escritório pode analisar os documentos pelo WhatsApp e explicar os caminhos possíveis.",
          ],
        },
      ],
      titulos: { quando: "Quando há aviso prévio", documentos: "Documentos para conferir o aviso", prazos: "Prazo para pagar e para cobrar" },
    },
    relatedActions: ["verbas-rescissorias", "demissao-sem-justa-causa"],
    relacionadosFixos: [
      "trabalhista/verbas-rescisorias-o-que-voce-tem-direito",
      "trabalhista/pedido-demissao-vs-rescisao-acordo",
      "trabalhista/contrato-temporario-direitos",
      "trabalhista/demissao-sem-justa-causa",
    ],
    perguntasFixas: ["o-que-sao-verbas-rescisorias", "como-calcular-rescisao-trabalhista"],
    updatedAt: "2026-12-29",
  },
  // ============================================================
  // 13º SALÁRIO (29/12/2026, item 127 do SEO-LOOP): quem tem direito, conta, parcelas, rescisão, justa causa e INSS.
  // Conferido em 29/12/2026 no Planalto: Constituição, art. 7º, VIII, XXIX e § 1º (redação da EC 141/2026);
  // Lei 4.090/1962, arts. 1º a 3º; Lei 4.749/1965, arts. 1º a 3º; Decreto 10.854/2021, arts. 76 a 82 (ele revogou o
  // Decreto 57.155/1965); Lei 8.036/1990, arts. 15 e 18, § 1º; Lei 8.213/1991, art. 40; Decreto 3.048/1999, art. 120;
  // Decreto 13.213/2026 (salário-paternidade no abono anual a partir de 1º/1/2027); Decreto 11.947/2024 (abono
  // antecipado em 2024); CLT, arts. 476, 477, § 6º, 484-A e 487, § 1º.
  // ============================================================
  {
    id: "decimo-terceiro-salario",
    nicheId: "trabalhista",
    slug: "decimo-terceiro-salario",
    title: "13º Salário: Quem Tem Direito, Parcelas, Proporcional e Justa Causa",
    metaTitle: "13º salário: parcelas, proporcional e quem tem direito",
    metaDescription:
      "13º salário: 1/12 do salário por mês trabalhado, 1ª parcela até 30/11 e 2ª até 20/12. Veja o proporcional na demissão, a justa causa e o 13º do INSS.",
    keywords: [
      "13º salário",
      "décimo terceiro salário",
      "13º salário proporcional",
      "13º salário na rescisão",
      "13º salário justa causa",
      "13º salário pedido de demissão",
      "primeira parcela do 13º",
      "segunda parcela do 13º",
      "13º do INSS abono anual",
      "como calcular 13º salário",
    ],
    excerpt:
      "Quem tem direito ao 13º, como se calcula por mês trabalhado, os prazos das duas parcelas, o que acontece na demissão e na justa causa e como funciona o 13º do INSS.",
    content: {
      intro:
        "Em resumo: o 13º salário é pago a todo empregado e vale 1/12 da remuneração de dezembro por mês trabalhado no ano, contando como mês inteiro a fração de 15 dias ou mais (Lei 4.090/1962). A primeira parcela, de metade do salário, é paga entre fevereiro e novembro, e a segunda até 20 de dezembro (Lei 4.749/1965). Quem sai da empresa recebe o 13º proporcional na rescisão, salvo na dispensa por justa causa. Aposentados, pensionistas e quem recebeu no ano certos benefícios do INSS têm o abono anual, que funciona como um 13º.",
      whatIs:
        "O 13º salário, chamado na lei de gratificação de Natal, é um direito previsto na Constituição (art. 7º, VIII) e garantido também à empregada e ao empregado doméstico (art. 7º, § 1º). O valor é calculado sobre a remuneração de dezembro: cada mês trabalhado no ano vale 1/12, e a fração igual ou maior que 15 dias conta como mês inteiro (Lei 4.090/1962, art. 1º, §§ 1º e 2º). Faltas legais e justificadas não diminuem o valor (art. 2º). Sobre o 13º também incide o depósito de 8% do FGTS (Lei 8.036/1990, art. 15).",
      whenYouHaveRight: [
        "Todo empregado, urbano ou rural, e também a empregada e o empregado doméstico",
        "Quem trabalha sem carteira assinada também tem direito, mas precisa provar o vínculo de emprego",
        "Quem foi dispensado sem justa causa ou pediu demissão recebe o 13º proporcional na rescisão",
        "No acordo do art. 484-A da CLT, o 13º proporcional é pago por inteiro",
        "No fim de contrato com prazo certo, inclusive o de safra, e na saída por aposentadoria, o 13º também é pago proporcionalmente (Lei 4.090/1962, art. 1º, § 3º)",
        "Quem é dispensado por justa causa não recebe o 13º proporcional daquele ano (Decreto 10.854/2021, art. 82)",
        "Quem recebe do INSS aposentadoria, pensão por morte, auxílio-doença, auxílio-acidente, auxílio-reclusão ou salário-maternidade tem o abono anual (Lei 8.213/1991, art. 40; Decreto 3.048/1999, art. 120)",
      ],
      documents: [
        "Contracheques do ano, para conferir a primeira parcela e os descontos",
        "Carteira de trabalho digital, com a data de admissão e, se for o caso, a de saída",
        "Termo de rescisão (TRCT), que mostra quantos avos de 13º foram pagos na saída",
        "Extrato do FGTS, para ver se o depósito de 8% sobre o 13º foi feito",
        "Comprovante do adiantamento, se ele foi pago junto com as férias",
        "Para quem recebe do INSS: o extrato de pagamento do Meu INSS, onde aparece o abono anual",
      ],
      deadlines:
        "A primeira parcela deve ser paga em algum mês entre fevereiro e novembro, e a segunda até 20 de dezembro (Lei 4.749/1965, arts. 1º e 2º). Quem quiser receber a primeira parcela junto com as férias precisa pedir no mês de janeiro (art. 2º, § 2º). Na rescisão, o 13º proporcional entra nas verbas que a empresa tem 10 dias para pagar (CLT, art. 477, § 6º). Para cobrar na Justiça do Trabalho, o prazo é de 2 anos depois do fim do contrato, e a ação alcança os valores dos 5 anos anteriores a ela (Constituição, art. 7º, XXIX).",
      faq: [
        {
          question: "Como calcular o 13º salário?",
          answer:
            "Divida a remuneração de dezembro por 12 e multiplique pelo número de meses trabalhados no ano, contando como mês inteiro aquele em que a pessoa trabalhou 15 dias ou mais (Lei 4.090/1962, art. 1º). Quem trabalhou o ano todo recebe uma remuneração inteira, somadas as duas parcelas. Para quem ganha comissão ou outro valor variável, a parte variável é calculada pela média do ano, com acerto até 10 de janeiro (Decreto 10.854/2021, art. 77).",
        },
        {
          question: "Quando cai a primeira e a segunda parcela?",
          answer:
            "A primeira, de metade do salário do mês anterior, pode ser paga em qualquer mês entre fevereiro e novembro, e a empresa não precisa pagar todos os empregados no mesmo mês. A segunda vence em 20 de dezembro, com o desconto do que já foi adiantado (Lei 4.749/1965, arts. 1º e 2º).",
        },
        {
          question: "Quem pede demissão recebe 13º?",
          answer:
            "Recebe. O 13º proporcional é devido em qualquer saída, menos na dispensa por justa causa (Decreto 10.854/2021, art. 82). Ele é calculado sobre a remuneração do mês da rescisão, por mês trabalhado no ano.",
        },
        {
          question: "Quem é demitido por justa causa perde o 13º?",
          answer:
            "Perde o 13º proporcional do ano em que saiu (Decreto 10.854/2021, art. 82). O 13º de um ano anterior que ficou sem pagamento continua sendo devido. Se a justa causa for revertida na Justiça do Trabalho, o 13º proporcional passa a ser devido.",
        },
        {
          question: "Quem está afastado pelo INSS recebe 13º?",
          answer:
            "Em regra, recebe de duas fontes. A empresa paga o 13º pelos meses trabalhados no ano, porque durante o benefício o empregado fica em licença não remunerada (CLT, art. 476), e o INSS paga o abono anual pelo período do benefício, calculado da mesma forma que o 13º (Lei 8.213/1991, art. 40). Quando o afastamento vem de acidente do trabalho, a conta tem regras próprias e vale conferir os valores.",
        },
        {
          question: "Aposentado recebe 13º? Quando o INSS paga?",
          answer:
            "Recebe o abono anual, que é o 13º do INSS, assim como quem recebeu no ano pensão por morte, auxílio-doença, auxílio-acidente, auxílio-reclusão ou salário-maternidade (Decreto 3.048/1999, art. 120). A partir de 1º de janeiro de 2027, o salário-paternidade também entra na lista (Decreto 13.213/2026). Pela regra do decreto, a primeira parcela sai com o benefício de agosto e a segunda com o de novembro. Em alguns anos, o governo antecipou o pagamento por decreto, como em 2024 (Decreto 11.947/2024).",
        },
        {
          question: "O BPC/LOAS tem 13º?",
          answer:
            "Não. O BPC não está na lista de benefícios com abono anual (Lei 8.213/1991, art. 40, e Decreto 3.048/1999, art. 120). Por isso, quem recebe só o BPC não tem 13º.",
        },
        {
          question: "O 13º tem FGTS?",
          answer:
            "Tem. A empresa deve depositar 8% do valor do 13º no FGTS, como faz com o salário (Lei 8.036/1990, art. 15). Na dispensa sem justa causa, esses depósitos também entram na base da multa de 40%, que é calculada sobre todos os depósitos do contrato (art. 18, § 1º).",
        },
      ],
      sections: [
        {
          title: "Como calcular o 13º, com exemplo",
          paragraphs: [
            "A conta é a remuneração de dezembro dividida por 12, vezes o número de meses trabalhados no ano. Quem foi contratado em 10 de março, por exemplo, trabalhou 22 dias em março, que contam como mês inteiro, e tem direito a 10/12 em dezembro, de março a dezembro. Com remuneração de R$ 3.000, isso dá R$ 2.500 brutos.",
            "A base é a remuneração, e não só o salário-base (Lei 4.090/1962, art. 1º, § 1º). Para quem tem parte variável, como comissões, o decreto manda somar os valores variáveis do ano e tirar a média, com revisão até 10 de janeiro (Decreto 10.854/2021, art. 77).",
          ],
        },
        {
          title: "As duas parcelas",
          paragraphs: [
            "A primeira parcela é um adiantamento de metade do salário recebido no mês anterior e pode ser paga de fevereiro a novembro. A empresa escolhe o mês e não precisa pagar todos ao mesmo tempo (Lei 4.749/1965, art. 2º). Quem prefere receber com as férias deve pedir em janeiro (art. 2º, § 2º).",
            "A segunda parcela vence em 20 de dezembro e corresponde ao valor total menos o adiantamento (art. 1º).",
          ],
        },
        {
          title: "13º na demissão e na justa causa",
          paragraphs: [
            "Na saída, a empresa paga o 13º proporcional junto com as outras verbas, calculado sobre a remuneração do mês da rescisão (Lei 4.090/1962, art. 3º). Se a primeira parcela já foi adiantada, ela é descontada do valor devido (Lei 4.749/1965, art. 3º). Os dias de aviso prévio, mesmo indenizado, contam como tempo de serviço (CLT, art. 487, § 1º) e podem aumentar os avos do 13º.",
            "A tabela resume o 13º proporcional em cada forma de saída. Só a dispensa por justa causa tira o 13º do ano (Decreto 10.854/2021, art. 82), e no acordo do art. 484-A da CLT ele é pago por inteiro, sem o corte pela metade que vale para o aviso indenizado e a multa do FGTS.",
          ],
          tabela: {
            colunas: ["Como o contrato terminou", "13º proporcional"],
            linhas: [
              ["Dispensa sem justa causa", "Sim"],
              ["Pedido de demissão", "Sim"],
              ["Acordo (art. 484-A da CLT)", "Sim, por inteiro"],
              ["Fim do contrato com prazo certo", "Sim"],
              ["Saída por aposentadoria", "Sim"],
              ["Dispensa por justa causa", "Não"],
            ],
          },
        },
        {
          title: "13º de quem recebe do INSS",
          paragraphs: [
            "Quem recebe aposentadoria, pensão por morte, auxílio-doença, auxílio-acidente, auxílio-reclusão ou salário-maternidade tem direito ao abono anual, calculado como o 13º sobre o valor do benefício de dezembro (Lei 8.213/1991, art. 40; Decreto 3.048/1999, art. 120). A partir de 1º de janeiro de 2027, o salário-paternidade também entra nessa lista (Decreto 13.213/2026).",
            "Pela regra do decreto, a primeira parcela, de até metade do benefício, é paga junto com o benefício de agosto, e a segunda, com o de novembro (Decreto 3.048/1999, art. 120, § 1º). O BPC/LOAS não tem abono anual.",
          ],
        },
        {
          title: "Quando vale pedir uma análise",
          paragraphs: [
            "Vale conferir quando a primeira parcela não veio até novembro, a segunda passou de 20 de dezembro, a rescisão pagou menos avos do que o tempo trabalhado, a justa causa tirou o 13º sem motivo claro ou o FGTS sobre o 13º não aparece no extrato. A equipe do escritório pode analisar os documentos pelo WhatsApp e explicar os caminhos possíveis.",
          ],
        },
      ],
      titulos: { quando: "Quem tem direito ao 13º", documentos: "Documentos para conferir o 13º", prazos: "Prazos de pagamento e para cobrar" },
    },
    relatedActions: ["verbas-rescissorias", "demissao-sem-justa-causa"],
    relacionadosFixos: [
      "trabalhista/verbas-rescisorias-o-que-voce-tem-direito",
      "trabalhista/aviso-previo",
      "trabalhista/contrato-temporario-direitos",
      "trabalhista/ferias-nao-pagas-como-receber",
    ],
    perguntasFixas: ["o-que-sao-verbas-rescisorias", "como-calcular-rescisao-trabalhista"],
    updatedAt: "2026-12-29",
  },
  // ============================================================
  // INSS DO AUTÔNOMO E DO MEI (29/12/2026, item 182 do SEO-LOOP): quanto pagar em 2027, prazos, atraso e os planos de 11% e 5%.
  // Conferido em 29/12/2026 no Planalto: Lei 8.212/1991, arts. 21, 22, III, 28, III e IV e §§ 3º e 5º, 30, II e § 4º, e 45-A;
  // Lei 8.213/1991, arts. 15, 25, 27, II, e 55, § 4º; Lei 10.666/2003, art. 4º; Lei Complementar 123/2006, arts. 18-A
  // (§§ 1º, 3º, V, 11, 12, 15 e 15-B) e 18-C; Lei Complementar 238/2026, arts. 1º, 2º, 5º e 10; Lei Complementar 214/2025,
  // arts. 517 e 544, III, e o Anexo VII que ela dá à LC 123 (valores fixos do MEI em 2027 e 2028); Decreto 3.048/1999,
  // arts. 11 e 199-A. Na Receita Federal: Resolução CGSN 140/2018, arts. 40 e 104, § 2º (DAS até o dia 20).
  // Salário mínimo de 2027 (Decreto 13.219/2026) e teto de 2026 (Portaria Interministerial MPS/MF 13/2026): valores-vigentes.ts.
  // Item 185: Portaria Conjunta RFB/PGFN 740/2026, art. 10, lida no DOU (perdão do MEI: DAS de janeiro a junho de 2027).
  // Item 187: "carnê do INSS" é o nome popular da GPS, a guia do contribuinte individual e do facultativo (serviço "Emitir GPS" do gov.br,
  // lido em 29/12/2026); 15/2/2027, vencimento da guia de janeiro, é segunda-feira.
  // Só as perguntas fixas (perguntasSoFixas): as 27 perguntas da aposta do item 72 não ganham link novo até 15/01/2027.
  // ============================================================
  {
    id: "contribuicao-inss-autonomo-mei",
    nicheId: "previdenciario",
    slug: "contribuicao-inss-autonomo-mei",
    title: "INSS do Autônomo e do MEI em 2027: Quanto Pagar, Prazos e os Planos de 20%, 11% e 5%",
    metaTitle: "INSS do autônomo e do MEI em 2027: valores e prazos",
    metaDescription:
      "Autônomo paga 20% (mínimo de R$ 348,60 em 2027) ou 11% (R$ 191,73); MEI e dona de casa de baixa renda, 5% (R$ 87,15). Prazos e o que cada plano não dá.",
    keywords: [
      "contribuição INSS autônomo 2027",
      "quanto o autônomo paga de INSS",
      "INSS do MEI 2027",
      "valor do DAS MEI 2027",
      "plano simplificado INSS 11%",
      "contribuinte individual 20%",
      "contribuição facultativa INSS",
      "facultativo baixa renda 5%",
      "complementação INSS de 11% para 20%",
      "INSS atrasado conta para carência",
      "valor do carnê do INSS 2027",
      "GPS autônomo 2027",
    ],
    excerpt:
      "Quanto o autônomo, o MEI e quem contribui por conta própria pagam ao INSS em 2027, os prazos, o que acontece com a guia atrasada e o que os planos de 11% e de 5% não garantem.",
    content: {
      intro:
        "Em resumo: o autônomo (contribuinte individual) e quem contribui sem trabalhar (segurado facultativo) pagam 20% sobre o que receberam ou declararam no mês, do salário mínimo ao teto do INSS, até o dia 15 do mês seguinte (Lei 8.212/1991, arts. 21 e 30, II). Quem trabalha por conta própria sem prestar serviço a empresa e o facultativo podem optar por 11% do salário mínimo; o MEI paga 5% do salário mínimo dentro do DAS; e quem não tem renda própria e cuida só da casa, em família de baixa renda inscrita no CadÚnico, também pode pagar 5% (art. 21, § 2º). Com o salário mínimo de R$ 1.743,00 (Decreto 13.219/2026), as contribuições de janeiro de 2027 em diante ficam em R$ 348,60 (20%), R$ 191,73 (11%) e R$ 87,15 (5%). Os planos de 11% e de 5% não contam para a aposentadoria por tempo de contribuição, a não ser que a pessoa pague a diferença até 20%, com juros.",
      whatIs:
        "Quem paga o INSS por conta própria está em um de dois grupos. O contribuinte individual é quem trabalha sem carteira assinada, por conta própria ou prestando serviço a empresas sem vínculo de emprego, e o MEI também faz parte dele: para esse grupo, contribuir é obrigação que vem do trabalho. O segurado facultativo é quem tem mais de 16 anos e não exerce atividade que o obrigue a contribuir, como a pessoa que cuida só da própria casa, o estudante, o síndico não remunerado e quem deixou de trabalhar, e escolhe pagar para ter proteção e contar tempo (Decreto 3.048/1999, art. 11). A contribuição é calculada sobre o salário de contribuição: para o contribuinte individual, o que ele recebeu no mês; para o facultativo, o valor que declarar; nos dois casos, entre o salário mínimo e o teto do INSS (Lei 8.212/1991, art. 28, III e IV, e §§ 3º e 5º).",
      whenYouHaveRight: [
        "Autônomo que trabalha por conta própria: 20% sobre o que recebeu no mês ou, no plano simplificado, 11% do salário mínimo (Lei 8.212/1991, art. 21, caput e § 2º, I)",
        "Autônomo que presta serviço a empresa: a empresa desconta 11% do pagamento e recolhe até o dia 20 do mês seguinte, porque ele pode abater dos 20% parte do que a empresa já paga, até 9% (Lei 10.666/2003, art. 4º; Lei 8.212/1991, arts. 22, III, e 30, § 4º)",
        "MEI: 5% do salário mínimo, pagos no DAS até o dia 20 do mês seguinte (Lei 8.212/1991, art. 21, § 2º, II, a; Resolução CGSN 140/2018, arts. 40 e 104, § 2º)",
        "Facultativo, como o estudante, quem cuida da casa ou quem deixou de trabalhar: 20% sobre o valor que declarar ou, no plano simplificado, 11% do salário mínimo",
        "Facultativo sem renda própria que cuida só da própria casa, em família inscrita no CadÚnico com renda de até 2 salários mínimos por mês: 5% do salário mínimo (Lei 8.212/1991, art. 21, § 2º, II, b, e § 4º)",
      ],
      documents: [
        "Extrato do CNIS, no Meu INSS, para ver quais meses aparecem pagos e quais têm pendência",
        "Guias pagas e comprovantes: a GPS do autônomo e do facultativo e o DAS do MEI",
        "Recibos e notas fiscais de serviços prestados a empresas, que mostram o desconto de 11%",
        "Para quem paga 5% como facultativo de baixa renda: o comprovante da inscrição da família no CadÚnico",
        "Para o MEI: o certificado do MEI (CCMEI) e o extrato de pagamentos do DAS no PGMEI",
      ],
      deadlines:
        "O autônomo e o facultativo pagam a GPS, a guia que muita gente ainda chama de carnê do INSS, até o dia 15 do mês seguinte ao da contribuição (Lei 8.212/1991, art. 30, II). Quando o autônomo presta serviço a empresa, quem recolhe é a empresa, até o dia 20 do mês seguinte (Lei 10.666/2003, art. 4º). O DAS do MEI vence no dia 20 do mês seguinte e, se não houver expediente bancário nesse dia, no dia útil seguinte (Resolução CGSN 140/2018, arts. 40 e 104, § 2º). Quem para de contribuir não fica sem proteção na hora: o contribuinte individual que deixa de trabalhar mantém a qualidade de segurado por 12 meses, ou por 24 se já pagou mais de 120 contribuições sem perder essa qualidade, e o facultativo mantém por 6 meses (Lei 8.213/1991, art. 15, II, VI e § 1º).",
      faq: [
        {
          question: "Quanto o autônomo paga de INSS em 2027?",
          answer:
            "No plano comum, 20% do que recebeu no mês, a partir de R$ 348,60 (20% do salário mínimo de R$ 1.743,00) e até 20% do teto, que sai em janeiro. Quem trabalha por conta própria sem prestar serviço a empresa pode optar pelo plano simplificado, de 11% do salário mínimo (R$ 191,73), que não conta para a aposentadoria por tempo de contribuição sem complementação (Lei 8.212/1991, art. 21). Os valores novos começam na contribuição de janeiro de 2027.",
        },
        {
          question: "Qual é o valor do carnê do INSS em 2027?",
          answer:
            "Depende do plano. A partir da contribuição de janeiro de 2027: R$ 348,60 no plano comum, de 20% sobre o salário mínimo (quem recebe ou declara mais paga 20% sobre o valor maior, até o teto); R$ 191,73 no plano simplificado, de 11%; e R$ 87,15 no plano de 5% do facultativo de baixa renda. A guia, a GPS, vence no dia 15 do mês seguinte: a de janeiro, em 15 de fevereiro de 2027. A de dezembro de 2026, paga em janeiro, ainda usa o salário mínimo de R$ 1.621,00 (Lei 8.212/1991, arts. 21 e 30, II). O MEI não usa a GPS: a parte do INSS, de R$ 87,15, vem no DAS.",
        },
        {
          question: "Quanto o MEI paga de INSS em 2027?",
          answer:
            "5% do salário mínimo, dentro do DAS: R$ 87,15 a partir da contribuição de janeiro de 2027, que vence em fevereiro. A de dezembro de 2026, paga em janeiro, ainda é de R$ 81,05 (Lei 8.212/1991, art. 21, § 2º, II, a; Lei Complementar 123/2006, art. 18-A, § 11).",
        },
        {
          question: "Quem paga 11% ou 5% pode se aposentar?",
          answer:
            "Pode se aposentar por idade e tem os outros benefícios do INSS, em regra no valor de um salário mínimo. Esses meses não contam para a aposentadoria por tempo de contribuição das regras de transição nem para a contagem em regime de servidor público, a não ser que a pessoa pague a diferença até 20%, com juros (Lei 8.213/1991, art. 55, § 4º; Lei 8.212/1991, art. 21, § 3º).",
        },
        {
          question: "Dona de casa pode pagar 5% de INSS?",
          answer:
            "Pode, se não tiver renda própria, cuidar só da própria casa e a família estiver inscrita no CadÚnico com renda de até 2 salários mínimos por mês (R$ 3.486,00 em 2027). Receber Bolsa Família não impede (Lei 8.212/1991, art. 21, § 2º, II, b, e § 4º; Decreto 3.048/1999, art. 199-A, § 6º). Fora dessas condições, a contribuição do facultativo é de 11% ou de 20%.",
        },
        {
          question: "Paguei o INSS atrasado. Conta para a carência?",
          answer:
            "Depende. Para o autônomo e o facultativo, só contam para a carência as contribuições pagas a partir da primeira feita em dia; as atrasadas de meses anteriores a ela ficam de fora (Lei 8.213/1991, art. 27, II). O facultativo também não pode pagar meses anteriores à inscrição (Decreto 3.048/1999, art. 11, § 3º). Antes de pagar guias antigas para completar tempo, confira o extrato do CNIS e as regras do benefício que vai pedir.",
        },
        {
          question: "Se eu parar de pagar, perco o INSS na hora?",
          answer:
            "Não. O autônomo que deixa de trabalhar mantém a qualidade de segurado por 12 meses, ou por 24 se já tinha pago mais de 120 contribuições sem perder essa qualidade; o facultativo, por 6 meses. Nesse período, conserva todos os direitos perante o INSS (Lei 8.213/1991, art. 15, II, VI e §§ 1º e 3º).",
        },
        {
          question: "O MEI pode ter empregado em 2027?",
          answer:
            "Pode ter até 2 empregados a partir de 1º de janeiro de 2027, desde que recebam um salário mínimo ou o piso da categoria; até 2026, o limite é de 1 empregado (Lei Complementar 123/2006, art. 18-C, na redação da Lei Complementar 238/2026).",
        },
      ],
      sections: [
        {
          title: "Quanto cada um paga em 2027",
          paragraphs: [
            "Os valores acompanham o salário mínimo, que passa a R$ 1.743,00 em 1º de janeiro de 2027 (Decreto 13.219/2026). Como a contribuição é do mês a que se refere, a de dezembro de 2026, paga até 15 de janeiro, ainda usa o salário mínimo de R$ 1.621,00: R$ 324,20 nos 20%, R$ 178,31 nos 11% e R$ 81,05 nos 5%. Os novos valores começam na contribuição de janeiro de 2027, que vence em fevereiro.",
            "O autônomo paga sobre o que de fato recebeu no mês, até o teto; o facultativo escolhe o valor, dentro dos mesmos limites. O teto de 2027 sai em janeiro, em portaria do governo; o de 2026 é de R$ 8.475,55, o que dá contribuição máxima de R$ 1.695,11 por mês no plano de 20% (Portaria Interministerial MPS/MF 13/2026).",
          ],
          tabela: {
            colunas: ["Quem paga", "Alíquota", "Sobre quanto", "Valor de janeiro de 2027 em diante"],
            linhas: [
              ["Autônomo ou facultativo, plano comum", "20%", "O que recebeu ou declarou, do salário mínimo ao teto", "A partir de R$ 348,60"],
              ["Autônomo sem serviço a empresa ou facultativo, plano simplificado", "11%", "Salário mínimo", "R$ 191,73"],
              ["Autônomo que presta serviço a empresa", "11%, descontados pela empresa", "O valor pago pelo serviço, até o teto", "11% do valor recebido"],
              ["MEI", "5%", "Salário mínimo, dentro do DAS", "R$ 87,15"],
              ["Facultativo de baixa renda que cuida só da casa", "5%", "Salário mínimo", "R$ 87,15"],
            ],
          },
        },
        {
          title: "O que os planos de 11% e de 5% não garantem",
          paragraphs: [
            "Quem paga 11% ou 5% contribui sobre o salário mínimo e tem os benefícios do INSS, como aposentadoria por idade, auxílio-doença, salário-maternidade e pensão para a família, em regra no valor de um salário mínimo.",
            "Esses meses não contam para a aposentadoria por tempo de contribuição, que hoje só existe nas regras de transição da reforma de 2019, nem para levar o tempo a um regime próprio de servidor público (contagem recíproca). Para usá-los nesses casos, é preciso complementar cada mês, pagando a diferença até 20% do salário mínimo da época, com juros: 9% para quem pagou 11% e 15% para quem pagou 5% (Lei 8.212/1991, art. 21, §§ 3º e 5º; Lei 8.213/1991, art. 55, § 4º; Decreto 3.048/1999, art. 199-A, §§ 2º e 3º). A regra vale também para o MEI (Lei Complementar 123/2006, art. 18-A, § 12).",
            "Os 5% do facultativo de baixa renda têm condições: não ter renda própria, se dedicar só ao trabalho doméstico na própria casa e a família estar inscrita no CadÚnico, com renda mensal de até 2 salários mínimos, R$ 3.486,00 em 2027 (Lei 8.212/1991, art. 21, § 2º, II, b, e § 4º). O facultativo que tem renda própria não pode usar os 5%, a não ser que essa renda venha só de auxílio assistencial eventual e temporário ou de programa social de transferência de renda, como o Bolsa Família (Decreto 3.048/1999, art. 199-A, § 6º).",
          ],
        },
        {
          title: "Guia atrasada e meses sem pagamento",
          paragraphs: [
            "O autônomo e o facultativo podem pagar a guia vencida com juros e multa, mas ela pode não contar para a carência, que é o número mínimo de contribuições exigido para cada benefício: 12 para o auxílio-doença e 180 para a aposentadoria por idade, por exemplo. Para a carência, só valem as contribuições pagas a partir da primeira feita em dia; as atrasadas de meses anteriores a ela ficam de fora (Lei 8.213/1991, arts. 25 e 27, II). Para o MEI, a lei diz que o mês com o DAS em atraso não conta para a carência (Lei Complementar 123/2006, art. 18-A, § 15). E o facultativo só fica protegido a partir da inscrição e do primeiro pagamento, sem poder pagar meses anteriores à inscrição (Decreto 3.048/1999, art. 11, § 3º).",
            "Quem trabalhou por conta própria e não pagou pode regularizar. Os períodos mais recentes são cobrados como contribuição em atraso; os antigos, já alcançados pela decadência, só contam como tempo de contribuição se o autônomo provar o trabalho e indenizar o INSS, com valor de 20% sobre a média dos 80% maiores salários de contribuição desde julho de 1994, mais juros de 0,5% ao mês, limitados a 50%, e multa de 10% (Lei 8.212/1991, art. 45-A).",
            "O MEI que fica 12 meses seguidos sem recolhimentos ou declarações pode ter a inscrição cancelada automaticamente (Lei Complementar 123/2006, art. 18-A, § 15-B).",
          ],
        },
        {
          title: "O que muda para o MEI em 2027",
          paragraphs: [
            "A parte do INSS no DAS sobe de R$ 81,05 para R$ 87,15 a partir da contribuição de janeiro de 2027, que vence em fevereiro, porque acompanha o salário mínimo (Lei Complementar 123/2006, art. 18-A, § 11). O limite de faturamento do MEI passa de R$ 81 mil para R$ 110 mil em 2027 e para R$ 140 mil a partir de 2028, e o MEI pode ter até 2 empregados, que recebam um salário mínimo ou o piso da categoria (Lei Complementar 238/2026, arts. 1º, 2º e 10).",
            "Com a reforma tributária, o DAS passa a ter também a CBS e o IBS, que somam R$ 1,00 por mês em 2027 e 2028; o ICMS (R$ 1,00) e o ISS (R$ 5,00) mantêm os valores (Lei Complementar 123/2006, art. 18-A, § 3º, V, e Anexo VII, na redação da Lei Complementar 214/2025).",
            "A mesma Lei Complementar 238/2026 perdoou as contribuições do MEI ao INSS vencidas até 13 de outubro de 2026, desde que o MEI mantenha em dia os DAS de janeiro a junho de 2027 (art. 5º, § 4º, e Portaria Conjunta RFB/PGFN 740/2026, art. 10). Os detalhes estão na pergunta sobre o perdão das dívidas do MEI, nas perguntas relacionadas, logo abaixo.",
          ],
        },
        {
          title: "Quando vale pedir uma análise",
          paragraphs: [
            "Vale conferir quando o CNIS mostra como pendentes meses que foram pagos, quando o INSS recusa os 5% de quem cuida da casa, quando há anos de trabalho por conta própria sem contribuição ou quando a pessoa pagou 11% ou 5% e quer se aposentar por tempo de contribuição. A equipe do escritório pode analisar os documentos pelo WhatsApp e explicar os caminhos possíveis.",
          ],
        },
      ],
      titulos: { quando: "Quem paga e quanto", documentos: "Documentos para conferir as contribuições", prazos: "Prazos de pagamento e de proteção" },
    },
    relatedActions: ["aposentadoria", "auxilio-doenca"],
    relacionadosFixos: [
      "previdenciario/qualidade-de-segurado-carencia",
      "previdenciario/o-que-muda-em-2027-inss-e-trabalho",
      "previdenciario/aposentadoria-2026-regras",
      "previdenciario/salario-maternidade",
    ],
    perguntasFixas: ["perdao-das-dividas-do-mei", "posso-trabalhar-recebendo-aposentadoria"],
    perguntasSoFixas: true,
    // Fora dos relacionados automáticos até o veredito das apostas (15/01/2027): sem isso entrava em bpc-loas-negado-o-que-fazer
    // (aposta de 29/12, no lugar da pericia-inss) e na pergunta inss-juazeiro-bahia (aposta do item 72).
    foraDasSugestoes: true,
    updatedAt: "2026-12-29",
  },
  // ============================================================
  // CONTRATO TEMPORÁRIO (29/12/2026, item 188 do SEO-LOOP): direitos do trabalhador temporário, o que recebe no fim do
  // contrato, prazo de 180 + 90 dias, efetivação e volta à mesma empresa. Assunto de janeiro, quando acabam os contratos
  // de fim de ano do comércio.
  // Conferido em 29/12/2026 no Planalto: Lei 6.019/1974, arts. 2º e § 1º, 4º, 9º, §§ 1º e 2º, 10, §§ 1º, 2º e 4º a 7º,
  // 11 e parágrafo único, 12, a e § 1º, 16, 18 e 19; Decreto 10.854/2021, arts. 43, IV, V e parágrafo único, 60 a 64, 66,
  // 67 e 70; Lei 8.036/1990, arts. 18, § 1º, 20, I e IX, e 20-A, § 2º, II; Decreto 99.684/1990 (regulamento do FGTS),
  // arts. 9º e 14; Lei 4.090/1962, arts. 1º e 3º; Lei 7.998/1990, art. 3º; CLT, arts. 479 e 487; Constituição, art. 7º,
  // XVI, XVII e XXIX. No TST: Súmula 328 (terço também nas férias proporcionais).
  // Gravidez e acidente durante o contrato ficam só como caso para análise: o texto não afirma estabilidade.
  // Até o veredito das apostas (15/01/2027, item 184): só as perguntas fixas e fora dos relacionados automáticos.
  // ============================================================
  {
    id: "contrato-temporario-direitos",
    nicheId: "trabalhista",
    slug: "contrato-temporario-direitos",
    title: "Contrato Temporário: Direitos, Prazo de 180 Dias e o Que Receber Quando Acaba",
    metaTitle: "Contrato temporário: direitos e o que receber no fim",
    metaDescription:
      "No fim do contrato temporário: saldo de salário, 13º e férias proporcionais com 1/3 e saque do FGTS, sem multa de 40% nem seguro-desemprego. Prazo e efetivação.",
    keywords: [
      "contrato temporário direitos",
      "trabalho temporário direitos",
      "direitos do trabalhador temporário",
      "contrato temporário de fim de ano",
      "temporário tem direito a seguro-desemprego",
      "temporário tem direito a 13º",
      "temporário tem direito a férias",
      "temporário saca FGTS",
      "multa de 40% contrato temporário",
      "contrato temporário 180 dias",
      "temporário pode ser efetivado",
      "Lei 6.019 trabalho temporário",
    ],
    excerpt:
      "O que o trabalhador temporário recebe quando o contrato acaba, quanto tempo ele pode durar, quando a efetivação é permitida e quem paga se a agência não pagar.",
    content: {
      intro:
        "Em resumo: o trabalhador temporário é contratado por uma agência, a empresa de trabalho temporário, para trabalhar em outra empresa, como as lojas no fim de ano, por até 180 dias, com uma prorrogação de até 90 (Lei 6.019/1974, art. 10, §§ 1º e 2º). Durante o contrato, tem salário igual ao dos empregados da mesma categoria da empresa, carteira assinada como temporário, FGTS e INSS (Decreto 10.854/2021, art. 60). Quando o contrato acaba na data combinada, recebe o saldo de salário, as férias proporcionais com o terço e o 13º proporcional, e pode sacar o FGTS, salvo quem aderiu ao saque-aniversário. Não há aviso prévio, multa de 40% do FGTS nem seguro-desemprego, porque não houve dispensa sem justa causa; se a agência encerra o contrato antes da data, a conta muda.",
      whatIs:
        "O trabalho temporário envolve três partes. A agência, que a lei chama de empresa de trabalho temporário e que precisa de registro no Ministério do Trabalho, contrata o trabalhador e assina a carteira; a empresa onde o serviço é feito, chamada de tomadora ou cliente, recebe o trabalhador por um contrato escrito com a agência, que informa o motivo e o prazo (Lei 6.019/1974, arts. 4º e 9º). A lei só permite o temporário em dois casos: para substituir um empregado afastado, por férias ou licença, por exemplo, ou para atender a um aumento de serviço que a empresa não esperava ou que se repete em certas épocas, como o fim de ano no comércio (Lei 6.019/1974, art. 2º; Decreto 10.854/2021, art. 43, IV e V). Não vale para serviço contínuo, para a abertura de filial nem para substituir quem está em greve (Lei 6.019/1974, art. 2º, § 1º; Decreto 10.854/2021, art. 43, parágrafo único). Quem foi contratado direto pela loja, sem agência, não é temporário dessa lei: o contrato com data para acabar, nesse caso, é o de experiência ou o por prazo determinado da CLT, que têm regras próprias e não se confundem com o temporário (Decreto 10.854/2021, art. 70).",
      whenYouHaveRight: [
        "Salário igual ao dos empregados da mesma categoria na empresa tomadora, calculado por hora e nunca abaixo do salário mínimo (Lei 6.019/1974, art. 12, a; Decreto 10.854/2021, art. 60, I)",
        "Carteira de trabalho assinada pela agência, com a anotação de trabalhador temporário (Lei 6.019/1974, art. 12, § 1º; Decreto 10.854/2021, art. 60, VI)",
        "Jornada de até 8 horas por dia, salvo quando a empresa tomadora usa uma jornada específica, e horas extras com pelo menos 50% a mais (Decreto 10.854/2021, art. 61; Constituição, art. 7º, XVI)",
        "Adicional noturno de pelo menos 20% e descanso semanal remunerado (Decreto 10.854/2021, arts. 62 e 63)",
        "FGTS depositado todo mês, contribuição ao INSS, com os benefícios da Previdência, e seguro contra acidente de trabalho (Decreto 10.854/2021, art. 60, III a V)",
        "O mesmo atendimento médico, ambulatorial e de refeição que a empresa tomadora oferece aos próprios empregados no local, e condições de segurança e higiene garantidas por ela (Lei 6.019/1974, art. 9º, §§ 1º e 2º)",
        "Nenhuma cobrança da agência: ela não pode cobrar valor algum do trabalhador, nem pela intermediação da vaga, e só pode fazer os descontos previstos em lei (Lei 6.019/1974, art. 18)",
      ],
      documents: [
        "Contrato de trabalho temporário assinado, que precisa ser escrito e trazer os direitos do trabalhador (Lei 6.019/1974, art. 11)",
        "Carteira de trabalho digital, com a anotação do contrato temporário e as datas de início e de fim",
        "Contracheques e registros de ponto, inclusive das horas extras e do trabalho à noite",
        "Extrato do FGTS no aplicativo do FGTS, para conferir os depósitos de cada mês",
        "Termo de rescisão e comprovante do pagamento das verbas do fim do contrato",
        "Crachá, escala, mensagens ou fotos que mostrem em qual empresa e em que função o serviço foi feito",
      ],
      deadlines:
        "O contrato temporário pode durar até 180 dias com o mesmo empregador e ser prorrogado uma vez, por até 90 dias, se continuar o motivo que justificou a contratação (Lei 6.019/1974, art. 10, §§ 1º e 2º; Decreto 10.854/2021, art. 66). Depois de cumprir esse período, o trabalhador só pode voltar à mesma empresa em novo contrato temporário 90 dias após o fim do anterior; a volta antes disso cria vínculo de emprego direto com a empresa tomadora (Lei 6.019/1974, art. 10, §§ 5º e 6º; Decreto 10.854/2021, art. 67). Para cobrar na Justiça do Trabalho o que não foi pago, o prazo é de 2 anos depois do fim do contrato, alcançando os últimos 5 anos (Constituição, art. 7º, XXIX; Lei 6.019/1974, art. 19).",
      faq: [
        {
          question: "Temporário tem direito a seguro-desemprego?",
          answer:
            "No fim do contrato na data combinada, não. A lei dá o seguro-desemprego a quem é dispensado sem justa causa (Lei 7.998/1990, art. 3º), e o fim do contrato no prazo não é uma dispensa: a lei do FGTS trata as duas situações em incisos separados (Lei 8.036/1990, art. 20, I e IX). Se a agência encerra o contrato antes da data, sem justa causa, o pedido pode ser feito por quem tem os meses de salário exigidos: 12 nos últimos 18 meses no primeiro pedido, 9 nos últimos 12 no segundo e cada um dos 6 meses anteriores nos demais, contando os salários de outros empregos dentro desse período (Lei 7.998/1990, art. 3º, I).",
        },
        {
          question: "Temporário recebe 13º salário?",
          answer:
            "Recebe, proporcional aos meses trabalhados no ano: um doze avos por mês, contando como mês inteiro a fração de 15 dias ou mais. A lei do 13º manda pagá-lo de forma proporcional quando termina um contrato com prazo, mesmo antes de dezembro (Lei 4.090/1962, art. 1º, §§ 1º a 3º). Quem trabalhou de 1º de novembro de 2026 a 31 de janeiro de 2027, por exemplo, tem direito a 2/12 do 13º de 2026 e a 1/12 do 13º de 2027.",
        },
        {
          question: "Temporário tem direito a férias?",
          answer:
            "Tem direito às férias proporcionais: um doze avos do último salário por mês trabalhado, contando como mês inteiro a fração de 15 dias ou mais. Elas são pagas no fim normal do contrato, na dispensa sem justa causa e também no pedido de demissão (Decreto 10.854/2021, art. 60, II e parágrafo único). O valor leva o acréscimo de um terço, que vale também para as férias proporcionais (Constituição, art. 7º, XVII; Súmula 328 do TST).",
        },
        {
          question: "O temporário pode sacar o FGTS quando o contrato acaba?",
          answer:
            "Pode. O fim normal do contrato com prazo, inclusive o do temporário, é uma das situações de saque do FGTS (Lei 8.036/1990, art. 20, IX). A exceção é quem aderiu ao saque-aniversário: nessa modalidade, o fim do contrato não libera o saldo da conta (Lei 8.036/1990, art. 20-A, § 2º, II).",
        },
        {
          question: "Contrato temporário tem multa de 40% do FGTS?",
          answer:
            "No fim do contrato na data combinada, não: a multa de 40% é paga na despedida sem justa causa (Lei 8.036/1990, art. 18, § 1º). Se a agência encerra o contrato antes da data, sem justa causa, o regulamento do FGTS equipara essa saída à despedida sem justa causa, e a multa passa a ser devida (Decreto 99.684/1990, arts. 9º, § 1º, e 14).",
        },
        {
          question: "Temporário tem direito a aviso prévio?",
          answer:
            "No fim do contrato na data combinada, não. O aviso prévio da CLT é para o contrato sem prazo (art. 487), e o temporário já começa com data para acabar. A indenização de metade dos salários que faltariam até o fim do prazo, que a CLT prevê quando o empregador encerra antes da hora um contrato com prazo (art. 479), também não se aplica ao temporário (Decreto 10.854/2021, art. 64, II).",
        },
        {
          question: "A empresa pode me efetivar depois do contrato temporário?",
          answer:
            "Pode. É nula a cláusula que proíbe a empresa tomadora de contratar o trabalhador ao fim do contrato temporário (Lei 6.019/1974, art. 11, parágrafo único). Se a empresa contratar, não pode fazer contrato de experiência com quem já trabalhou lá como temporário (Lei 6.019/1974, art. 10, § 4º; Decreto 10.854/2021, art. 64, I).",
        },
        {
          question: "Quem paga se a agência não pagar?",
          answer:
            "A empresa onde o trabalho foi feito responde de forma subsidiária pelas obrigações trabalhistas do período: se a agência não pagar, a cobrança pode chegar a ela (Lei 6.019/1974, art. 10, § 7º). Se a agência falir, a empresa tomadora responde junto, de forma solidária, pelo salário e pelas contribuições ao INSS do tempo em que o trabalhador esteve sob suas ordens (art. 16).",
        },
      ],
      sections: [
        {
          title: "O que o temporário recebe quando o contrato acaba",
          paragraphs: [
            "A conta depende de como o contrato terminou. No fim normal, na data combinada, as duas partes já sabiam quando ele acabaria, e por isso não entram as verbas ligadas à dispensa: aviso prévio, multa de 40% do FGTS e seguro-desemprego. Quando a agência encerra o contrato antes da data, sem justa causa, a saída passa a ser tratada como dispensa.",
            "As férias e o 13º contam por mês trabalhado, e a fração de 15 dias ou mais vale como mês inteiro (Decreto 10.854/2021, art. 60, parágrafo único; Lei 4.090/1962, art. 1º, § 2º). Um contrato de 1º de novembro a 31 de janeiro, por exemplo, soma 3/12 de férias, com o terço.",
          ],
          tabela: {
            colunas: ["Verba", "Fim na data combinada", "Agência encerra antes, sem justa causa"],
            linhas: [
              ["Saldo de salário", "Sim", "Sim"],
              ["Férias proporcionais com um terço", "Sim", "Sim"],
              ["13º salário proporcional", "Sim", "Sim"],
              ["Saque do saldo do FGTS", "Sim, salvo no saque-aniversário", "Sim, salvo no saque-aniversário"],
              ["Multa de 40% do FGTS", "Não", "Sim"],
              ["Seguro-desemprego", "Não", "Pode ser pedido, se cumprir os requisitos"],
            ],
          },
        },
        {
          title: "Quando o contrato temporário é irregular",
          paragraphs: [
            "O contrato temporário tem limites, e passar deles muda a situação do trabalhador. Alguns exemplos: o temporário usado para serviço contínuo ou para a abertura de uma filial, o contrato que passa do prazo de 180 dias e da prorrogação, a falta de contrato escrito, o salário menor que o dos empregados da mesma categoria e a volta à mesma empresa como temporário antes de 90 dias (Lei 6.019/1974, arts. 2º, 10 e 11; Decreto 10.854/2021, art. 43, parágrafo único).",
            "No último caso, a própria lei diz que a contratação cria vínculo de emprego direto com a empresa tomadora (Lei 6.019/1974, art. 10, § 6º). Nos outros, o caso pode levar ao reconhecimento do vínculo com a empresa tomadora ou à cobrança das diferenças, e precisa ser analisado com os documentos do contrato.",
          ],
        },
        {
          title: "Quando vale pedir uma análise",
          paragraphs: [
            "Vale conferir quando a agência não pagou as verbas do fim do contrato ou pagou menos, quando o salário era menor que o dos empregados da mesma categoria, quando o contrato passou do prazo, quando a empresa chamou o trabalhador de volta como temporário antes de 90 dias ou quando o serviço era permanente. Gravidez, acidente de trabalho ou afastamento pelo INSS durante o contrato também pedem a leitura dos documentos, porque a resposta depende das datas e de como o contrato foi feito. O prazo para cobrar na Justiça do Trabalho é de 2 anos depois do fim do contrato (Constituição, art. 7º, XXIX).",
          ],
        },
      ],
      titulos: { quando: "Direitos durante o contrato", documentos: "Documentos para conferir o que foi pago", prazos: "Prazo do contrato e prazo para cobrar" },
    },
    relatedActions: ["verbas-rescisorias", "demissao-sem-justa-causa"],
    relacionadosFixos: [
      "trabalhista/decimo-terceiro-salario",
      "trabalhista/ferias-nao-pagas-como-receber",
      "trabalhista/empresa-nao-depositou-fgts-o-que-fazer",
      "trabalhista/empresa-faliu-nao-pagou-o-que-fazer",
    ],
    perguntasFixas: ["o-que-e-justica-gratuita", "quanto-tempo-demora-processo-judicial"],
    perguntasSoFixas: true,
    // Fora dos relacionados automáticos até o veredito das apostas (15/01/2027, item 184), como o artigo do item 182:
    // as 16 perguntas trabalhistas estão todas na aposta do item 72, e as páginas trabalhistas das apostas de 28 e 29/12
    // não podem ganhar nem perder link.
    foraDasSugestoes: true,
    updatedAt: "2026-12-29",
  },
  // ============================================================
  // FÉRIAS COLETIVAS (29/12/2026, item 190 do SEO-LOOP): regras, quem tem menos de 1 ano, aviso, pagamento e abono.
  // Assunto de fim de ano e de janeiro que o site não tinha.
  // Conferido em 29/12/2026 no Planalto: CLT, arts. 130, 134, 136, 137, 139 (caput e §§ 1º a 3º), 140, 143, § 2º, e 145
  // (o art. 141 foi revogado pela Lei 13.874/2019); Lei Complementar 123/2006, art. 51, V; Constituição, art. 7º, XVII e
  // XXIX. No STF: ADPF 501, julgada no Plenário virtual de 1º/7 a 5/8/2022, declarou inconstitucional a Súmula 450 do TST
  // (decisão de julgamento lida no portal do STF).
  // Dias de férias coletivas além do direito de quem tem menos de 1 ano: a CLT não trata; o texto só manda conferir.
  // Até o veredito das apostas (15/01/2027, item 184): sem perguntas e fora dos relacionados automáticos, como o do item 188.
  // ============================================================
  {
    id: "ferias-coletivas",
    nicheId: "trabalhista",
    slug: "ferias-coletivas",
    title: "Férias Coletivas: Regras, Quem Tem Menos de 1 Ano e Quando a Empresa Paga",
    metaTitle: "Férias coletivas: regras e quem tem menos de 1 ano",
    metaDescription:
      "Férias coletivas: até 2 períodos de 10 dias ou mais, aviso 15 dias antes, pagamento com o terço 2 dias antes e o que muda com menos de 1 ano de empresa.",
    keywords: [
      "férias coletivas",
      "férias coletivas regras",
      "férias coletivas CLT",
      "férias coletivas como funciona",
      "férias coletivas menos de 1 ano",
      "férias coletivas de fim de ano",
      "férias coletivas descontam das férias",
      "férias coletivas são obrigatórias",
      "férias coletivas pagamento",
      "férias coletivas quantos dias",
      "férias coletivas abono",
    ],
    excerpt:
      "Como funcionam as férias coletivas de fim de ano: o que a empresa precisa avisar e pagar, como ficam as férias de quem tem menos de 1 ano e o que fazer se o pagamento atrasar.",
    content: {
      intro:
        "Em resumo: a empresa pode dar férias coletivas a todos os empregados ou só a alguns estabelecimentos ou setores, em até dois períodos por ano, nenhum com menos de 10 dias corridos (CLT, art. 139). Ela precisa avisar o Ministério do Trabalho e o sindicato com pelo menos 15 dias de antecedência e afixar o aviso no local de trabalho; a microempresa e a empresa de pequeno porte estão dispensadas só do aviso ao Ministério (Lei Complementar 123/2006, art. 51, V). As férias coletivas são férias como as outras: os dias contam no direito a férias do empregado e são pagos com o terço até 2 dias antes do início (CLT, art. 145). Quem tem menos de 12 meses de empresa tira férias proporcionais e começa um novo período aquisitivo (CLT, art. 140).",
      whatIs:
        "Férias coletivas são as férias dadas ao mesmo tempo a todos os empregados da empresa ou de um estabelecimento ou setor, como acontece no fim de ano em fábricas, lojas e escritórios (CLT, art. 139). Elas seguem as regras das férias comuns: os dias contam no direito a férias de cada empregado, o pagamento sai antes do início, com o terço, e o empregado não precisa concordar com a data, porque a época das férias é escolhida pelo empregador (CLT, art. 136). O que muda é a forma: o aviso vai ao Ministério do Trabalho e ao sindicato, a divisão segue uma regra própria e quem ainda não completou um ano de empresa sai junto, com férias proporcionais.",
      whenYouHaveRight: [
        "Férias para todos os empregados ou para estabelecimentos ou setores inteiros da empresa (CLT, art. 139)",
        "No máximo 2 períodos por ano, nenhum com menos de 10 dias corridos (CLT, art. 139, § 1º)",
        "Comunicação ao Ministério do Trabalho com pelo menos 15 dias de antecedência, com as datas e os setores (CLT, art. 139, § 2º); a microempresa e a empresa de pequeno porte estão dispensadas desse aviso (Lei Complementar 123/2006, art. 51, V)",
        "No mesmo prazo, cópia do aviso ao sindicato da categoria e aviso afixado no local de trabalho (CLT, art. 139, § 3º)",
        "Pagamento das férias, com o terço, até 2 dias antes do início (CLT, art. 145; Constituição, art. 7º, XVII)",
        "Férias proporcionais para quem tem menos de 12 meses de empresa, com um novo período aquisitivo a partir daí (CLT, art. 140)",
      ],
      documents: [
        "Aviso das férias coletivas, afixado no local de trabalho ou enviado pela empresa",
        "Recibo de férias, com as datas de início e de fim e o valor pago",
        "Contracheques do mês das férias e do mês seguinte",
        "Carteira de trabalho digital, para conferir a data de admissão e contar o período aquisitivo",
        "Convenção ou acordo coletivo da categoria, que pode tratar do abono nas férias coletivas",
      ],
      deadlines:
        "A empresa avisa o Ministério do Trabalho e o sindicato com pelo menos 15 dias de antecedência (CLT, art. 139, §§ 2º e 3º) e paga as férias até 2 dias antes do início (art. 145). As férias de cada período aquisitivo devem ser dadas nos 12 meses seguintes; depois desse prazo, a remuneração é paga em dobro (arts. 134 e 137). O prazo para cobrar na Justiça do Trabalho é de 5 anos, limitado a 2 anos depois do fim do contrato (Constituição, art. 7º, XXIX).",
      faq: [
        {
          question: "A empresa pode dar férias coletivas sem o empregado concordar?",
          answer:
            "Pode. A época das férias é definida pelo empregador (CLT, art. 136), e as férias coletivas podem abranger toda a empresa ou só alguns estabelecimentos ou setores (art. 139). O que a lei exige é o aviso com 15 dias de antecedência ao Ministério do Trabalho e ao sindicato, com o aviso afixado no local de trabalho (art. 139, §§ 2º e 3º).",
        },
        {
          question: "Férias coletivas descontam das minhas férias?",
          answer:
            "Sim. Férias coletivas são férias: os dias contam no direito a férias do período aquisitivo e são pagos com o terço (Constituição, art. 7º, XVII). Quem tem 30 dias de direito e recebe 20 de férias coletivas fica com 10 dias para tirar depois.",
        },
        {
          question: "Quem tem menos de 1 ano de empresa entra nas férias coletivas?",
          answer:
            "Entra. Quem foi contratado há menos de 12 meses tira, nas férias coletivas, as férias proporcionais ao tempo de empresa, e a partir daí começa um novo período aquisitivo (CLT, art. 140).",
        },
        {
          question: "Quando a empresa tem que pagar as férias coletivas?",
          answer:
            "Até 2 dias antes do início, com o terço (CLT, art. 145; Constituição, art. 7º, XVII). Se só o pagamento atrasar, o STF decidiu em 2022 que isso não gera o pagamento em dobro: declarou inconstitucional a Súmula 450 do TST (ADPF 501). O pagamento em dobro da CLT continua valendo quando as férias são dadas depois do prazo de 12 meses que a empresa tem para concedê-las (art. 137).",
        },
        {
          question: "Posso vender 10 dias das férias coletivas?",
          answer:
            "Nas férias coletivas, a venda de um terço das férias, o chamado abono, precisa estar em acordo coletivo entre a empresa e o sindicato; havendo esse acordo, ela não depende de pedido de cada empregado (CLT, art. 143, § 2º).",
        },
        {
          question: "Quantos dias podem ter as férias coletivas?",
          answer:
            "Podem ser divididas em até 2 períodos no ano, e nenhum pode ter menos de 10 dias corridos (CLT, art. 139, § 1º). Para cada empregado, os dias de férias coletivas contam no direito a férias dele, que é de 30 dias para quem teve até 5 faltas no período aquisitivo e menor para quem faltou mais (art. 130).",
        },
        {
          question: "Microempresa precisa avisar o Ministério do Trabalho das férias coletivas?",
          answer:
            "Não. A microempresa e a empresa de pequeno porte estão dispensadas de comunicar as férias coletivas ao Ministério do Trabalho (Lei Complementar 123/2006, art. 51, V). A dispensa é só desse aviso: a lei complementar não trata do aviso ao sindicato nem do aviso no local de trabalho.",
        },
      ],
      sections: [
        {
          title: "Quem tem menos de 1 ano de empresa",
          paragraphs: [
            "Quem foi contratado há menos de 12 meses também sai nas férias coletivas, com férias proporcionais ao tempo de empresa, e começa então um novo período aquisitivo (CLT, art. 140). Daí em diante, as próximas férias desse empregado seguem esse novo período, e não mais a data de admissão.",
            "Quando as férias coletivas são mais longas que os dias a que o empregado tem direito, a CLT não diz como ficam os dias que sobram. Vale conferir no contracheque se esses dias foram pagos normalmente e, se houve desconto, pedir uma análise.",
          ],
        },
        {
          title: "Pagamento atrasado e férias fora do prazo",
          paragraphs: [
            "Quando a empresa atrasa só o pagamento das férias, o STF decidiu em 2022 que o atraso não gera o pagamento em dobro: declarou inconstitucional a Súmula 450 do TST, que mandava pagar em dobro nesse caso (ADPF 501). O valor atrasado continua devido e pode ser cobrado.",
            "O dobro previsto na CLT continua valendo para as férias dadas depois dos 12 meses que a empresa tinha para concedê-las (arts. 134 e 137). Se esse prazo venceu sem férias, o empregado pode pedir à Justiça do Trabalho que marque a data delas (art. 137, § 1º).",
          ],
        },
        {
          title: "Quando vale pedir uma análise",
          paragraphs: [
            "Vale conferir quando as férias coletivas não foram pagas até 2 dias antes, quando o terço não veio, quando os dias além do direito de quem tem menos de 1 ano foram descontados do salário, quando a empresa dividiu as férias em períodos de menos de 10 dias ou quando as férias de um período aquisitivo passaram do prazo de 12 meses sem ser dadas.",
          ],
        },
      ],
      titulos: { quando: "O que a empresa precisa cumprir", documentos: "Documentos para conferir as férias", prazos: "Prazos de aviso, de pagamento e para cobrar" },
    },
    relatedActions: ["verbas-rescisorias", "demissao-sem-justa-causa"],
    relacionadosFixos: [
      "trabalhista/ferias-nao-pagas-como-receber",
      "trabalhista/decimo-terceiro-salario",
      "trabalhista/contrato-temporario-direitos",
      "trabalhista/demissao-sem-justa-causa",
    ],
    perguntasFixas: ["o-que-e-justica-gratuita", "quanto-tempo-demora-processo-judicial"],
    perguntasSoFixas: true,
    // Fora dos relacionados automáticos até o veredito das apostas (15/01/2027, item 184), como o artigo do item 188.
    foraDasSugestoes: true,
    updatedAt: "2026-12-29",
  },
  // ============================================================
  // TRABALHO NO FERIADO (29/12/2026, item 194 do SEO-LOOP): quando é pago em dobro, folga compensatória, comércio,
  // doméstica, 12x36 e a lista dos feriados. Assunto que o site não tinha em nenhuma página.
  // Conferido em 29/12/2026 no Planalto: Lei 605/1949, arts. 1º, 6º (caput e § 1º), 7º, §§ 1º e 2º, 8º e 9º (o art. 11 foi
  // revogado pela Lei 9.093/1995); Lei 9.093/1995, arts. 1º e 2º; Lei 662/1949, art. 1º (redação da Lei 10.607/2002);
  // Lei 6.802/1980 (12 de outubro); Lei 14.759/2023 (20 de novembro); CLT, arts. 59-A, 67, 68 e 70; Lei 10.101/2000,
  // art. 6º-A; Lei Complementar 150/2015, arts. 2º, § 8º, 10, § 1º, e 16; Emenda Constitucional 141/2026 (não fala de
  // feriado); Constituição, art. 7º, XXIX. No site do TST: Súmula 146. No DOU: Portaria MGI 11.460/2025 (calendário federal de
  // 2026: Paixão de Cristo como feriado nacional; Carnaval, 24/12 e 31/12 como ponto facultativo). Por isso o texto não diz "9 feriados".
  // Carnaval: só se diz que não está na lista federal e que vale conferir lei local e convenção (sem afirmar se é feriado na cidade).
  // Até o veredito das apostas (15/01/2027, item 184): sem perguntas e fora dos relacionados automáticos, como o do item 188.
  // ============================================================
  {
    id: "trabalho-no-feriado-pagamento-em-dobro",
    nicheId: "trabalhista",
    slug: "trabalho-no-feriado-pagamento-em-dobro",
    title: "Trabalho no Feriado: Quando Recebe em Dobro e Quando Vale a Folga",
    metaTitle: "Trabalhou no feriado? Quando recebe em dobro",
    metaDescription:
      "Trabalho no feriado é pago em dobro se a empresa não der folga em outro dia. Veja os feriados nacionais e as regras do comércio, da doméstica e da 12x36.",
    keywords: [
      "trabalho no feriado",
      "trabalhar no feriado recebe em dobro",
      "feriado trabalhado",
      "feriado pago em dobro",
      "folga compensatória feriado",
      "feriados nacionais",
      "trabalho no feriado comércio",
      "feriado na escala 12x36",
      "doméstica trabalho no feriado",
      "súmula 146 tst",
      "trabalhar no natal e no ano novo",
      "carnaval é feriado",
    ],
    excerpt:
      "Quem trabalha no feriado recebe o dia em dobro, salvo se a empresa der folga em outro dia. Veja quais dias são feriado, as regras do comércio, da doméstica e da escala 12x36 e como conferir o contracheque.",
    content: {
      intro:
        "Em resumo: nos feriados, o trabalho é proibido, salvo nas atividades que não podem parar e nos casos que a lei permite, como o comércio com autorização em convenção coletiva (CLT, art. 70; Lei 605/1949, art. 8º; Lei 10.101/2000, art. 6º-A). Quem trabalha no feriado recebe o dia em dobro, a não ser que a empresa dê outra folga no lugar (Lei 605/1949, art. 9º). O dobro é pago sem prejuízo da remuneração do dia de descanso (Súmula 146 do TST): para quem recebe por mês, o feriado já está pago no salário, e o trabalho nele entra à parte, em dobro. Na escala 12x36, a CLT considera os feriados já compensados na remuneração do mês (art. 59-A, parágrafo único).",
      whatIs:
        "Feriado é o dia que a lei declara de descanso remunerado. São feriados os declarados em lei federal, a data magna do estado, os dias de início e de fim do ano do centenário da cidade e até 4 feriados religiosos fixados em lei municipal, contando a Sexta-Feira da Paixão (Lei 9.093/1995, arts. 1º e 2º). Pela lei federal, os feriados nacionais são 1º de janeiro, 21 de abril, 1º de maio, 7 de setembro, 12 de outubro, 2 de novembro, 15 de novembro, 20 de novembro e 25 de dezembro (Lei 662/1949, art. 1º; Lei 6.802/1980; Lei 14.759/2023); a Sexta-Feira da Paixão, que a Lei 9.093/1995 põe entre os feriados religiosos, aparece como feriado nacional no calendário do governo federal (Portaria MGI 11.460/2025). Nesses dias, o empregado tem direito ao descanso sem perder o salário, e quem precisa trabalhar recebe em dobro ou ganha outra folga.",
      whenYouHaveRight: [
        "Pagamento em dobro do feriado trabalhado, quando a empresa não dá outra folga no lugar (Lei 605/1949, art. 9º; Súmula 146 do TST)",
        "O dobro vem além da remuneração do feriado, que para quem recebe por mês já está no salário (Súmula 146 do TST; Lei 605/1949, art. 7º, § 1º)",
        "No comércio em geral, o trabalho no feriado depende de autorização em convenção coletiva e da lei do município (Lei 10.101/2000, art. 6º-A)",
        "A empregada doméstica que trabalha no feriado sem compensação recebe em dobro (Lei Complementar 150/2015, art. 2º, § 8º)",
        "Faltas justificadas, como doença comprovada, casamento ou acidente do trabalho, não tiram a remuneração do feriado (Lei 605/1949, art. 6º, § 1º)",
      ],
      documents: [
        "Contracheques dos meses com feriado trabalhado",
        "Cartão de ponto ou outro registro de jornada",
        "Escala de trabalho do mês",
        "Convenção coletiva da categoria",
        "Mensagens ou avisos da empresa chamando para trabalhar no feriado",
        "Registro da folga dada no lugar do feriado, se houve",
      ],
      deadlines:
        "O feriado trabalhado e não pago pode ser cobrado na Justiça do Trabalho em até 5 anos, limitado a 2 anos depois do fim do contrato (Constituição, art. 7º, XXIX). Quem ainda trabalha na empresa pode cobrar sem pedir demissão, dentro do mesmo prazo de 5 anos.",
      faq: [
        {
          question: "Quem trabalha no feriado recebe em dobro?",
          answer:
            "Recebe, se a empresa não der outra folga no lugar. A Lei 605/1949 manda pagar o feriado trabalhado em dobro, salvo se o empregador determinar outro dia de folga (art. 9º), e o TST entende que o trabalho em domingo e feriado não compensado é pago em dobro, sem prejuízo da remuneração do repouso (Súmula 146).",
        },
        {
          question: "A empresa pode dar folga em vez de pagar o feriado em dobro?",
          answer:
            "Pode. A lei permite que o empregador troque o pagamento em dobro por outro dia de folga (Lei 605/1949, art. 9º). Se a folga não foi dada, o feriado trabalhado deve aparecer pago em dobro no contracheque.",
        },
        {
          question: "Quais são os feriados nacionais?",
          answer:
            "Pela lei federal: 1º de janeiro, 21 de abril, 1º de maio, 7 de setembro, 12 de outubro, 2 de novembro, 15 de novembro, 20 de novembro (Dia Nacional de Zumbi e da Consciência Negra, desde a Lei 14.759/2023) e 25 de dezembro (Lei 662/1949, art. 1º; Lei 6.802/1980). A Sexta-Feira da Paixão está entre os feriados religiosos da Lei 9.093/1995 e aparece como feriado nacional no calendário do governo federal (Portaria MGI 11.460/2025). Além deles, há a data magna do estado e os feriados religiosos de cada cidade, até 4 contando a Sexta-Feira da Paixão (Lei 9.093/1995).",
        },
        {
          question: "Trabalhei no Natal e no Ano-Novo. O que recebo?",
          answer:
            "25 de dezembro e 1º de janeiro são feriados nacionais (Lei 662/1949, art. 1º). Sem outra folga no lugar, cada um desses dias trabalhados é pago em dobro, além do feriado que já está no salário (Lei 605/1949, art. 9º; Súmula 146 do TST). Os dias 24 e 31 de dezembro não estão na lista de feriados nacionais.",
        },
        {
          question: "Carnaval é feriado?",
          answer:
            "O Carnaval não está na lista dos feriados nacionais da lei (Lei 662/1949, art. 1º), e no calendário do governo federal é ponto facultativo (Portaria MGI 11.460/2025). Para saber se quem trabalha nesses dias tem direito a folga ou a pagamento a mais, vale conferir a lei da cidade e a convenção coletiva da categoria.",
        },
        {
          question: "A loja pode abrir e chamar o empregado no feriado?",
          answer:
            "No comércio em geral, o trabalho em feriado só é permitido com autorização em convenção coletiva de trabalho e respeitada a lei do município (Lei 10.101/2000, art. 6º-A). Quem trabalha recebe o dia em dobro ou ganha outra folga (Lei 605/1949, art. 9º; Súmula 146 do TST), além do que a convenção coletiva garantir.",
        },
        {
          question: "Empregada doméstica que trabalha no feriado recebe em dobro?",
          answer:
            "Sim. A lei das domésticas garante descanso remunerado nos feriados (Lei Complementar 150/2015, art. 16) e manda pagar em dobro o trabalho em domingo ou feriado que não for compensado (art. 2º, § 8º). Na escala 12x36 combinada por escrito, os feriados são considerados compensados na remuneração do mês (art. 10, § 1º).",
        },
        {
          question: "Quem trabalha na escala 12x36 recebe o feriado em dobro?",
          answer:
            "Pela CLT, não: na escala de 12 horas de trabalho por 36 de descanso, a remuneração do mês já abrange o descanso nos feriados, e eles são considerados compensados (art. 59-A, parágrafo único). A convenção coletiva da categoria pode ter regra própria, por isso vale conferir a sua.",
        },
      ],
      sections: [
        {
          title: "Quando a remuneração do feriado pode ser perdida",
          paragraphs: [
            "A remuneração do feriado segue a mesma regra do repouso semanal: ela pode não ser devida a quem, sem motivo justificado, não trabalhou a semana anterior inteira, cumprindo todo o horário (Lei 605/1949, arts. 6º e 8º).",
            "Faltas justificadas não tiram o feriado. A lei cita, entre outras, a doença comprovada por atestado, a ausência de até 3 dias pelo casamento, a falta por acidente do trabalho, os dias em que a própria empresa parou o serviço e as faltas permitidas no art. 473 da CLT (Lei 605/1949, art. 6º, § 1º).",
          ],
        },
        {
          title: "Como conferir se o feriado foi pago",
          paragraphs: [
            "No contracheque, procure o pagamento dos feriados trabalhados e compare com o cartão de ponto e com a escala: cada feriado trabalhado precisa ter sido pago em dobro ou trocado por uma folga em outro dia.",
            "Se a empresa não pagou nem deu folga, o valor pode ser cobrado, e a convenção coletiva da categoria pode trazer regras próprias para o trabalho em feriados, que também valem.",
          ],
        },
        {
          title: "Quando vale pedir uma análise",
          paragraphs: [
            "Vale conferir quando os feriados trabalhados não aparecem no contracheque, quando a empresa diz que já deu folga e a folga não aparece no ponto, quando a loja abre nos feriados sem que a convenção coletiva autorize, ou quando a escala inclui muitos feriados e nenhum deles foi pago em dobro.",
          ],
        },
      ],
      titulos: { quando: "Seus direitos no feriado", documentos: "Documentos para conferir o feriado", prazos: "Prazo para cobrar" },
    },
    relatedActions: ["verbas-rescisorias"],
    relacionadosFixos: [
      "trabalhista/horas-extras",
      "trabalhista/adicional-noturno-calcular-direitos",
      "trabalhista/empregada-domestica-direitos",
      "trabalhista/ferias-coletivas",
    ],
    perguntasFixas: ["o-que-e-justica-gratuita", "quanto-tempo-demora-processo-judicial"],
    perguntasSoFixas: true,
    // Fora dos relacionados automáticos até o veredito das apostas (15/01/2027, item 184), como o artigo do item 188.
    foraDasSugestoes: true,
    updatedAt: "2026-12-29",
  },
  // ============================================================
  // BURNOUT NO TRABALHO (29/12/2026, item 196 do SEO-LOOP): quando é doença do trabalho, quem paga o afastamento, CAT,
  // FGTS, garantia de 12 meses e indenização. Assunto que o site não tinha em nenhuma página.
  // Conferido em 29/12/2026 no Planalto: Lei 8.213/1991, arts. 20 (I, II, §§ 1º e 2º), 21-A, 22 (§§ 1º a 3º), 59, 60
  // (caput e § 3º) e 118; Decreto 3.048/1999, Anexo II, Lista B (redação do Decreto 6.957/2009: "Sensação de Estar
  // Acabado (Síndrome de Burn-Out, Síndrome do Esgotamento Profissional) (Z73.0)", no grupo dos transtornos mentais e do
  // comportamento relacionados com o trabalho; a lista é exemplificativa) e art. 305, § 1º, II (recurso em 30 dias da
  // ciência da decisão); Lei 8.036/1990, art. 15, § 5º; CLT, arts. 157 e 476; Constituição, art. 7º, XXII, XXVIII e XXIX.
  // No site do TST: Súmula 378 (I a III). No DOU: Portaria MTE 1.419/2024 (NR-1, item 1.5.3.1.4, fatores de risco
  // psicossociais) e Portaria MTE 765/2025 (início da vigência adiado até 25/05/2026; nenhum novo adiamento no DOU de 2026).
  // Até o veredito das apostas (15/01/2027, item 184): sem perguntas e fora dos relacionados automáticos, como o do item 188.
  // ============================================================
  {
    id: "burnout-no-trabalho-direitos",
    nicheId: "trabalhista",
    slug: "burnout-no-trabalho-direitos",
    title: "Burnout no Trabalho: Afastamento pelo INSS, Estabilidade e Quando a Empresa Responde",
    metaTitle: "Burnout no trabalho: afastamento, estabilidade e direitos",
    metaDescription:
      "Burnout pode ser doença do trabalho: veja quem paga o afastamento, como fica a CAT, quando há garantia de 12 meses no emprego e quando a empresa responde.",
    keywords: [
      "burnout no trabalho",
      "síndrome de burnout direitos",
      "burnout afastamento inss",
      "burnout é acidente de trabalho",
      "burnout estabilidade no emprego",
      "burnout cat",
      "síndrome do esgotamento profissional",
      "burnout demissão",
      "burnout indenização",
      "riscos psicossociais nr-1",
      "doença do trabalho",
    ],
    excerpt:
      "A síndrome de burnout está na lista oficial de doenças do trabalho. Veja quem paga o afastamento, como ficam a CAT e o FGTS, quando há garantia de 12 meses no emprego e quando a empresa pode ter de indenizar.",
    content: {
      intro:
        "Em resumo: a síndrome de burnout, também chamada de síndrome do esgotamento profissional, está na lista de doenças relacionadas ao trabalho do Regulamento da Previdência Social (Decreto 3.048/1999, Anexo II). Quando ela é adquirida ou desencadeada pelas condições do trabalho, conta como acidente do trabalho (Lei 8.213/1991, art. 20). Com isso, a empresa deve comunicar o caso à Previdência pela CAT (art. 22), o FGTS continua sendo depositado durante o afastamento (Lei 8.036/1990, art. 15, § 5º) e, na volta, o empregado tem garantia de emprego de no mínimo 12 meses depois do fim do auxílio-doença acidentário (Lei 8.213/1991, art. 118). Se a empresa agiu com dolo ou culpa, ela também pode ter de indenizar (Constituição, art. 7º, XXVIII).",
      whatIs:
        "No Regulamento da Previdência, o burnout aparece como \"sensação de estar acabado\" (síndrome de burn-out ou do esgotamento profissional), ligado a fatores como ritmo de trabalho penoso e outras dificuldades físicas e mentais relacionadas com o trabalho (Decreto 3.048/1999, Anexo II, Lista B). O diagnóstico é do médico que acompanha o caso. Para o Direito, o ponto central é a relação com o trabalho: doença do trabalho é a adquirida ou desencadeada em função de condições especiais em que o trabalho é realizado e que com ele se relacione diretamente (Lei 8.213/1991, art. 20, II). A lista do regulamento é exemplificativa, e mesmo uma doença que não esteja nela pode ser considerada acidente do trabalho quando resulta das condições em que o trabalho é feito (art. 20, § 2º).",
      whenYouHaveRight: [
        "Salário pago pela empresa nos primeiros 15 dias de afastamento e, a partir do 16º dia, auxílio-doença do INSS, também chamado de auxílio por incapacidade temporária (Lei 8.213/1991, arts. 59 e 60, § 3º)",
        "Reconhecimento do burnout como doença do trabalho quando ele tem relação com as condições de trabalho, o que torna o afastamento acidentário (Lei 8.213/1991, art. 20)",
        "Emissão da CAT pela empresa; se ela não emitir, o próprio trabalhador, os dependentes, o sindicato, o médico que atendeu ou qualquer autoridade pública podem emitir (Lei 8.213/1991, art. 22, § 2º)",
        "Depósito do FGTS durante o afastamento por acidente do trabalho (Lei 8.036/1990, art. 15, § 5º)",
        "Garantia de emprego de no mínimo 12 meses depois do fim do auxílio-doença acidentário (Lei 8.213/1991, art. 118; Súmula 378 do TST)",
        "Indenização quando a empresa age com dolo ou culpa, sem prejuízo do seguro contra acidentes de trabalho (Constituição, art. 7º, XXVIII)",
      ],
      documents: [
        "Atestados, relatórios e receitas do médico que acompanha o caso",
        "Comunicação de Acidente de Trabalho (CAT), se foi emitida",
        "Decisão do INSS sobre o benefício e o resultado da perícia",
        "Cartões de ponto e contracheques, para mostrar a jornada e as horas extras",
        "Mensagens, e-mails e cobranças de metas que mostrem a pressão no trabalho",
        "Nomes de colegas que acompanharam a situação",
      ],
      deadlines:
        "Contra a decisão do INSS, o recurso deve ser apresentado em 30 dias, contados da ciência da decisão (Decreto 3.048/1999, art. 305, § 1º). Os direitos trabalhistas podem ser cobrados na Justiça do Trabalho em até 5 anos, limitado a 2 anos depois do fim do contrato (Constituição, art. 7º, XXIX).",
      faq: [
        {
          question: "Burnout é considerado doença do trabalho?",
          answer:
            "Pode ser. A síndrome do esgotamento profissional está na lista de doenças relacionadas ao trabalho do Regulamento da Previdência (Decreto 3.048/1999, Anexo II), e a doença do trabalho é considerada acidente do trabalho (Lei 8.213/1991, art. 20). O que precisa ficar demonstrado é a relação entre a doença e as condições de trabalho, com relatórios médicos, documentos e, se for o caso, perícia.",
        },
        {
          question: "Quem paga o afastamento por burnout?",
          answer:
            "Nos primeiros 15 dias consecutivos de afastamento, a empresa paga o salário integral. Do 16º dia em diante, o empregado passa a receber o auxílio-doença do INSS (Lei 8.213/1991, arts. 59 e 60, caput e § 3º).",
        },
        {
          question: "Quem tem burnout tem estabilidade no emprego?",
          answer:
            "Quando o afastamento é acidentário, tem: a garantia de emprego é de no mínimo 12 meses depois do fim do auxílio-doença acidentário (Lei 8.213/1991, art. 118). Para o TST, ela depende de afastamento por mais de 15 dias com o auxílio-doença acidentário, salvo se a doença ligada ao trabalho for constatada depois da demissão (Súmula 378, II), e vale também no contrato por prazo determinado (Súmula 378, III).",
        },
        {
          question: "A empresa não quer emitir a CAT. O que fazer?",
          answer:
            "A CAT pode ser emitida pelo próprio trabalhador, pelos dependentes, pelo sindicato, pelo médico que o atendeu ou por qualquer autoridade pública, e nesse caso não vale o prazo dado à empresa (Lei 8.213/1991, art. 22, § 2º). Isso não livra a empresa da responsabilidade por não ter comunicado (art. 22, § 3º).",
        },
        {
          question: "O INSS concedeu o benefício comum, e não o acidentário. Dá para mudar?",
          answer:
            "Dá para recorrer. A perícia do INSS deve reconhecer a natureza acidentária quando constatar nexo técnico epidemiológico entre o trabalho e a doença (Lei 8.213/1991, art. 21-A), e o segurado pode recorrer da decisão em 30 dias, contados da ciência (Decreto 3.048/1999, art. 305, § 1º). Relatórios médicos que expliquem a relação com o trabalho ajudam nesse pedido.",
        },
        {
          question: "Posso ser demitido durante ou depois do afastamento por burnout?",
          answer:
            "Durante o auxílio-doença, a lei considera o empregado em licença não remunerada (CLT, art. 476). Depois da volta, se o afastamento foi acidentário, há garantia de emprego de no mínimo 12 meses (Lei 8.213/1991, art. 118). Para o TST, a garantia pode ser reconhecida mesmo quando a doença ligada ao trabalho só é constatada depois da demissão (Súmula 378, II), por isso a demissão nesses casos merece análise.",
        },
        {
          question: "A empresa pode ter de indenizar quem teve burnout?",
          answer:
            "Pode, quando agiu com dolo ou culpa (Constituição, art. 7º, XXVIII). Cabe à empresa cumprir as normas de segurança e medicina do trabalho e instruir os empregados para evitar doenças ocupacionais (CLT, art. 157, I e II), e o gerenciamento de riscos dela deve incluir os fatores de risco psicossociais relacionados ao trabalho (NR-1, item 1.5.3.1.4, na redação da Portaria MTE 1.419/2024).",
        },
        {
          question: "O FGTS continua sendo depositado durante o afastamento?",
          answer:
            "No afastamento por acidente do trabalho, que inclui a doença do trabalho reconhecida, sim: o depósito do FGTS é obrigatório (Lei 8.036/1990, art. 15, § 5º).",
        },
      ],
      sections: [
        {
          title: "Como mostrar que o burnout tem relação com o trabalho",
          paragraphs: [
            "A prova costuma juntar o relatório do médico que acompanha o caso, descrevendo o quadro e a relação com o trabalho, com documentos do dia a dia: cartões de ponto, mensagens fora do horário, cobranças de metas e registros de afastamentos anteriores. Colegas que acompanharam a rotina podem ser testemunhas.",
            "No INSS, essa relação é avaliada pela perícia. Na Justiça do Trabalho, quando há discussão sobre a garantia de emprego ou sobre indenização, o juiz pode determinar uma perícia própria.",
          ],
        },
        {
          title: "O que a empresa deve fazer para prevenir",
          paragraphs: [
            "A Constituição garante a redução dos riscos do trabalho por meio de normas de saúde, higiene e segurança (art. 7º, XXII). A CLT manda a empresa cumprir e fazer cumprir essas normas e instruir os empregados sobre as precauções para evitar doenças ocupacionais (art. 157, I e II).",
            "Desde maio de 2026, com a nova redação do capítulo de gerenciamento de riscos da NR-1 (Portaria MTE 1.419/2024, com o início adiado pela Portaria MTE 765/2025), o gerenciamento de riscos ocupacionais da empresa deve abranger também os fatores de risco psicossociais relacionados ao trabalho.",
          ],
        },
        {
          title: "Quando vale pedir uma análise",
          paragraphs: [
            "Vale conferir quando a empresa se recusa a emitir a CAT, quando o INSS concede o benefício comum apesar dos relatórios que ligam o quadro ao trabalho, quando a demissão vem logo depois da volta do afastamento, ou quando há registros de jornadas excessivas e cobranças que contribuíram para a doença.",
          ],
        },
      ],
      titulos: { quando: "Direitos de quem tem burnout ligado ao trabalho", documentos: "Documentos que ajudam a provar", prazos: "Prazos no INSS e na Justiça do Trabalho" },
    },
    relatedActions: ["verbas-rescisorias"],
    relacionadosFixos: [
      "trabalhista/acidente-trabalho",
      "trabalhista/estabilidade-provisoria-emprego",
      "trabalhista/assedio-moral",
      "trabalhista/atestado-medico-trabalho",
    ],
    perguntasFixas: ["o-que-e-justica-gratuita", "quanto-tempo-demora-processo-judicial"],
    perguntasSoFixas: true,
    // Fora dos relacionados automáticos até o veredito das apostas (15/01/2027, item 184), como o artigo do item 188.
    foraDasSugestoes: true,
    updatedAt: "2026-12-29",
  },
  // ============================================================
  // SALÁRIO ATRASADO (29/12/2026, item 198 do SEO-LOOP): prazo do pagamento, correção, débito salarial, mora contumaz,
  // rescisão indireta e prazo para cobrar. O site só tratava do assunto de passagem.
  // Conferido em 29/12/2026 no Planalto: CLT, arts. 459 (caput e § 1º), 465 e 483 (d e § 3º); Decreto-Lei 368/1968,
  // arts. 1º (I a III e parágrafo único), 2º (caput e § 1º), 3º (caput e § 2º) e 4º; Lei Complementar 150/2015, arts. 19
  // e 35 (remuneração do doméstico até o dia 7 do mês seguinte); Constituição, art. 7º, X e XXIX.
  // No site do TST: Súmulas 13 e 381.
  // Até o veredito das apostas (15/01/2027, item 184): sem perguntas e fora dos relacionados automáticos, como o do item 188.
  // ============================================================
  {
    id: "salario-atrasado-o-que-fazer",
    nicheId: "trabalhista",
    slug: "salario-atrasado-o-que-fazer",
    title: "Salário Atrasado: Prazo de Pagamento, Correção e Quando Cabe Rescisão Indireta",
    metaTitle: "Salário atrasado: o que fazer, prazo e rescisão indireta",
    metaDescription:
      "O salário deve ser pago até o 5º dia útil do mês seguinte. Veja o que fazer quando ele atrasa, a correção, a mora contumaz e quando cabe rescisão indireta.",
    keywords: [
      "salário atrasado",
      "salário atrasado o que fazer",
      "empresa atrasando salário",
      "prazo para pagamento de salário",
      "quinto dia útil salário",
      "salário atrasado rescisão indireta",
      "salário atrasado correção monetária",
      "mora contumaz",
      "empresa não pagou o salário",
      "salário atrasado empregada doméstica",
      "denunciar empresa salário atrasado",
    ],
    excerpt:
      "A empresa deve pagar o salário mensal até o 5º dia útil do mês seguinte. Veja o que fazer quando o salário atrasa, como fica a correção, o que é mora contumaz e quando o atraso permite a rescisão indireta.",
    content: {
      intro:
        "Em resumo: quem recebe por mês deve receber o salário até o quinto dia útil do mês seguinte ao trabalhado (CLT, art. 459, § 1º); no trabalho doméstico, o prazo vai até o dia 7 (Lei Complementar 150/2015, art. 35). Depois disso, o valor deve ser pago com correção monetária (Súmula 381 do TST). Atrasar o salário é descumprir o contrato, o que pode justificar a rescisão indireta, em que o trabalhador sai com os direitos de quem foi demitido sem justa causa (CLT, art. 483, d). Abaixo estão os prazos, as regras da mora contumaz e o que fazer em cada situação.",
      whatIs:
        "A lei não permite combinar o salário por período maior que um mês, salvo comissões, percentagens e gratificações, e manda pagar o salário mensal, o mais tardar, até o quinto dia útil do mês seguinte ao vencido (CLT, art. 459). O pagamento deve ser feito em dia útil, no local de trabalho, durante o expediente ou logo depois dele, ou por depósito em conta bancária (CLT, art. 465). A Constituição garante a proteção do salário, na forma da lei, e afirma que a sua retenção dolosa constitui crime (art. 7º, X). A empresa que não paga o salário no prazo e nas condições da lei ou do contrato está em débito salarial (Decreto-Lei 368/1968, art. 1º, parágrafo único).",
      whenYouHaveRight: [
        "Receber o salário mensal até o quinto dia útil do mês seguinte ao trabalhado (CLT, art. 459, § 1º)",
        "Receber o valor pago fora do prazo com correção monetária, contada a partir do dia 1º do mês seguinte ao trabalhado (Súmula 381 do TST)",
        "No trabalho doméstico, receber a remuneração até o dia 7 do mês seguinte (Lei Complementar 150/2015, art. 35)",
        "Pedir a rescisão indireta quando a empresa não cumpre as obrigações do contrato, podendo continuar trabalhando até a decisão (CLT, art. 483, d e § 3º)",
        "Denunciar o débito salarial e a mora contumaz, pessoalmente ou pelo sindicato, ao Ministério do Trabalho (Decreto-Lei 368/1968, art. 3º)",
        "Cobrar os salários atrasados na Justiça do Trabalho, mesmo sem sair do emprego, dentro do prazo da Constituição (art. 7º, XXIX)",
      ],
      documents: [
        "Contracheques e extratos bancários com as datas em que o salário caiu",
        "Carteira de trabalho e contrato de trabalho",
        "Mensagens, e-mails ou comunicados da empresa sobre o atraso",
        "Extrato do FGTS, para saber se os depósitos estão em dia",
        "Cartões de ponto ou escalas, para mostrar que o trabalho continuou",
        "Nomes de colegas que passaram pela mesma situação",
      ],
      deadlines:
        "O salário mensal vence no quinto dia útil do mês seguinte ao trabalhado (CLT, art. 459, § 1º) e, no trabalho doméstico, no dia 7 do mês seguinte (Lei Complementar 150/2015, art. 35). Os salários atrasados podem ser cobrados na Justiça do Trabalho em até 5 anos, limitado a 2 anos depois do fim do contrato (Constituição, art. 7º, XXIX).",
      faq: [
        {
          question: "Qual é o prazo para a empresa pagar o salário?",
          answer:
            "Para quem recebe por mês, até o quinto dia útil do mês seguinte ao trabalhado (CLT, art. 459, § 1º). A lei não permite combinar o salário por período maior que um mês, salvo comissões, percentagens e gratificações (art. 459). No trabalho doméstico, a remuneração deve ser paga até o dia 7 do mês seguinte (Lei Complementar 150/2015, art. 35).",
        },
        {
          question: "O salário atrasado tem correção?",
          answer:
            "Tem. Pago até o quinto dia útil, o salário não tem correção monetária; passado esse prazo, incide a correção do mês seguinte ao trabalhado, a partir do dia 1º (Súmula 381 do TST).",
        },
        {
          question: "Salário atrasado dá direito a rescisão indireta?",
          answer:
            "Pode dar. A CLT permite ao empregado considerar o contrato rescindido quando o empregador não cumpre as obrigações do contrato (art. 483, d), e pagar o salário no prazo é uma delas. Para o TST, pagar os salários atrasados só na audiência não apaga a mora que justifica a rescisão (Súmula 13). Reconhecida a rescisão indireta, o trabalhador recebe o mesmo que receberia numa dispensa sem justa causa.",
        },
        {
          question: "Preciso sair do emprego para pedir a rescisão indireta?",
          answer:
            "Não. Quando a falta é o descumprimento do contrato, como o atraso de salário, o empregado pode pedir a rescisão e as indenizações permanecendo ou não no serviço até a decisão final do processo (CLT, art. 483, § 3º). Como a decisão depende da prova da falta da empresa, vale avaliar o caso antes de deixar o trabalho.",
        },
        {
          question: "O que é mora contumaz?",
          answer:
            "É o atraso ou a falta de pagamento de salários por 3 meses ou mais, sem motivo grave e relevante; as dificuldades que fazem parte do risco do negócio não servem de justificativa (Decreto-Lei 368/1968, art. 2º, § 1º). A empresa em mora contumaz não pode receber benefício fiscal, tributário ou financeiro de órgãos da União, dos estados ou dos municípios (art. 2º).",
        },
        {
          question: "Onde denunciar a empresa que atrasa salário?",
          answer:
            "O débito salarial e a mora contumaz podem ser denunciados pelo próprio empregado ou pelo sindicato da categoria ao Ministério do Trabalho, que apura o caso em processo sumário, com direito de defesa para a empresa (Decreto-Lei 368/1968, art. 3º). A denúncia serve para apurar a conduta da empresa; a cobrança dos valores em atraso é feita na Justiça do Trabalho.",
        },
        {
          question: "A empresa pode distribuir lucros enquanto deve salários?",
          answer:
            "Não. Enquanto estiver em débito salarial, a empresa não pode pagar retiradas, honorários ou gratificações a diretores, sócios e gerentes, nem distribuir lucros e dividendos, nem ser dissolvida (Decreto-Lei 368/1968, art. 1º). Os dirigentes responsáveis por pagar retiradas ou distribuir lucros nessa situação ficam sujeitos a pena de detenção de um mês a um ano (art. 4º).",
        },
        {
          question: "Até quando posso cobrar os salários atrasados?",
          answer:
            "O prazo para cobrar na Justiça do Trabalho é de 5 anos, com o limite de 2 anos depois do fim do contrato (Constituição, art. 7º, XXIX). Quem continua trabalhando não precisa esperar a saída para cobrar.",
        },
      ],
      sections: [
        {
          title: "O que fazer quando o salário atrasa",
          paragraphs: [
            "O primeiro passo é guardar a prova das datas: contracheques, extratos bancários e mensagens da empresa sobre o atraso. Vale também consultar o extrato do FGTS, para saber se os depósitos estão em dia.",
            "Cobrar o pagamento por escrito, por mensagem ou e-mail, deixa registrado que o atraso foi comunicado à empresa. O sindicato da categoria pode orientar e também pode denunciar o débito salarial ao Ministério do Trabalho (Decreto-Lei 368/1968, art. 3º).",
            "Se o atraso se repete ou se prolonga, é possível cobrar na Justiça do Trabalho os valores devidos, com correção, e, conforme o caso, pedir a rescisão indireta do contrato (CLT, art. 483, d).",
          ],
        },
        {
          title: "Débito salarial e mora contumaz",
          paragraphs: [
            "A lei chama de débito salarial a situação da empresa que não paga o salário no prazo e nas condições da lei ou do contrato (Decreto-Lei 368/1968, art. 1º, parágrafo único). Enquanto estiver nessa situação, ela não pode pagar retiradas a diretores e sócios, distribuir lucros nem ser dissolvida (art. 1º).",
            "Quando o atraso chega a 3 meses ou mais, sem motivo grave e relevante, a lei fala em mora contumaz, e a empresa fica impedida de receber benefícios fiscais, tributários ou financeiros do poder público (art. 2º). A decisão que reconhece a mora contumaz é comunicada às autoridades da Fazenda (art. 3º, § 2º).",
          ],
        },
        {
          title: "Quando vale pedir uma análise",
          paragraphs: [
            "Vale conferir quando o atraso se repete, quando o FGTS também não está sendo depositado, quando a empresa dá sinais de que vai fechar, ou antes de deixar o emprego por causa do atraso, para avaliar se a rescisão indireta é o caminho e quais provas já existem.",
          ],
        },
      ],
      titulos: { quando: "Direitos de quem está com o salário atrasado", documentos: "Documentos que ajudam a provar o atraso", prazos: "Prazos do pagamento e da cobrança" },
    },
    relatedActions: ["verbas-rescisorias"],
    relacionadosFixos: [
      "trabalhista/rescisao-indireta",
      "trabalhista/empresa-nao-depositou-fgts-o-que-fazer",
      "trabalhista/empresa-faliu-nao-pagou-o-que-fazer",
      "trabalhista/multa-477-atraso-rescisao",
    ],
    perguntasFixas: ["o-que-e-justica-gratuita", "quanto-tempo-demora-processo-judicial"],
    perguntasSoFixas: true,
    // Fora dos relacionados automáticos até o veredito das apostas (15/01/2027, item 184), como o artigo do item 188.
    foraDasSugestoes: true,
    updatedAt: "2026-12-29",
  },
];
