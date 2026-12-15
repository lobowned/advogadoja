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
    updatedAt: "2026-12-15",
  },
];
