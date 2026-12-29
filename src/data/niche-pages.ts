/**
 * Conteúdo das 6 páginas de área (/advogado-<area>). Fica num arquivo de dados para o
 * gerador de páginas pré-montadas (scripts/vite-plugin-static-seo.ts) também usar.
 */
export interface NicheData {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroDescription: string;
  benefits: string[];
  commonCases: { title: string; description: string }[];
  /** Prazos e regras da lei (com a fonte) — nada de número de resultado ou de clientes. */
  stats: { value: string; label: string }[];
  /** Guia pilar da área (/guia/<slug>) */
  guideSlug?: string;
  /** Área das páginas locais (/advogado-<area>-<cidade>) */
  localNiche?: string;
  whatsappText: string;
  /**
   * Slugs de artigos da área mostrados primeiro na página (os mais novos ou mais procurados).
   * Sem isso a página mostrava sempre os 3 primeiros da lista, e artigo novo nunca aparecia.
   */
  destaques?: string[];
  /**
   * Seções de texto próprias da página, com a lei citada (item 147 do SEO-LOOP). Não repetem o guia da área,
   * que já tem prazos, como funciona a ação e documentos.
   */
  explicacoes?: { h2: string; paragraphs: string[]; list?: string[]; ordenada?: boolean }[];
  /** Calculadoras do assunto: link na página e no HTML pronto. */
  calculadoras?: { href: string; label: string }[];
}

// Conteúdo revisado em 06/11/2026: sem estatística inventada, sem "especialista",
// sem "consulta grátis" e sem promessa de resultado (Provimento OAB 205/2021).
export const nicheData: Record<string, NicheData> = {
  consumidor: {
    id: "consumidor",
    slug: "advogado-consumidor",
    title: "Advogado do Consumidor Online",
    subtitle: "Atendimento online · OAB/BA 46.638",
    metaTitle: "Advogado do Consumidor Online | Riccio Advocacia",
    metaDescription:
      "Voo cancelado, nome negativado, plano de saúde que negou, fraude no Pix ou cobrança indevida: entenda seus direitos e fale com um advogado pelo WhatsApp.",
    keywords: ["advogado consumidor", "voo cancelado", "negativação indevida", "plano de saúde negou", "fraude bancária", "cobrança indevida", "direito do consumidor"],
    heroDescription:
      "Atuação em problemas de consumo: voo cancelado, negativação indevida, negativa de plano de saúde, fraudes bancárias e cobranças indevidas. Atendimento online, com análise dos documentos do seu caso.",
    benefits: [
      "Atendimento online pelo WhatsApp",
      "Análise dos documentos do seu caso",
      "Explicação clara de direitos, prazos e riscos",
      "Advogado inscrito na OAB/BA 46.638",
      "Sigilo profissional",
      "Honorários combinados por escrito",
    ],
    commonCases: [
      { title: "Voo Cancelado", description: "Cancelamento, atraso, overbooking e bagagem" },
      { title: "Negativação Indevida", description: "Nome no SPC/Serasa por dívida que não existe" },
      { title: "Plano de Saúde Negou", description: "Cirurgia, exame ou tratamento negado" },
      { title: "Fraude Bancária", description: "Pix, cartão clonado, empréstimo não contratado" },
    ],
    stats: [
      { value: "5 anos", label: "para pedir reparação por dano (CDC, art. 27)" },
      { value: "90 dias", label: "para reclamar de defeito em produto durável (CDC, art. 26)" },
      { value: "7 dias", label: "de arrependimento em compra fora da loja (CDC, art. 49)" },
    ],
    guideSlug: "consumidor",
    localNiche: "consumidor",
    whatsappText: "Olá, Dr. Gilberto. Tenho um problema de consumidor e gostaria de orientação.",
    destaques: ["conta-de-luz-coelba-alta", "reclamacao-procon-bahia-consumidor-gov"],
  },
  trabalhista: {
    id: "trabalhista",
    slug: "advogado-trabalhista",
    // "Online" fica com /advogado-trabalhista-online (a landing); esta página mira "advogado trabalhista
    // bahia", busca que o Google sugere com as cidades (28/12/2026). Antes as duas tinham o mesmo título.
    title: "Advogado Trabalhista na Bahia",
    subtitle: "Atendimento online · OAB/BA 46.638",
    metaTitle: "Advogado Trabalhista na Bahia | Riccio Advocacia",
    metaDescription:
      "Demissão, verbas rescisórias, horas extras, acidente de trabalho ou assédio moral: veja seus direitos e fale com um advogado trabalhista na Bahia pelo WhatsApp.",
    keywords: ["advogado trabalhista", "demissão sem justa causa", "horas extras", "verbas rescisórias", "direitos trabalhistas", "reclamação trabalhista"],
    heroDescription:
      "Atuação em demissão, verbas rescisórias, horas extras, acidente de trabalho, assédio moral e trabalho sem carteira assinada. Atendimento online, com conferência dos seus documentos e cálculos.",
    benefits: [
      "Atendimento online pelo WhatsApp",
      "Conferência do termo de rescisão e dos cálculos",
      "Explicação clara de direitos, prazos e riscos",
      "Advogado inscrito na OAB/BA 46.638",
      "Sigilo profissional",
      "Honorários combinados por escrito",
    ],
    commonCases: [
      { title: "Demissão sem Justa Causa", description: "Verbas rescisórias, FGTS, seguro-desemprego" },
      { title: "Horas Extras", description: "Cobrança de horas extras não pagas" },
      { title: "Acidente de Trabalho", description: "Estabilidade e indenização" },
      { title: "Assédio Moral", description: "Provas, rescisão indireta e indenização" },
    ],
    stats: [
      { value: "2 anos", label: "para entrar com a ação depois de sair do emprego (CF, art. 7º, XXIX)" },
      { value: "5 anos", label: "de direitos que podem ser cobrados (CF, art. 7º, XXIX)" },
      { value: "10 dias", label: "para a empresa pagar a rescisão (CLT, art. 477, § 6º)" },
    ],
    guideSlug: "trabalhista",
    localNiche: "trabalhista",
    whatsappText: "Olá, Dr. Gilberto. Preciso de orientação trabalhista.",
    destaques: ["fim-da-escala-6x1-jornada-40-horas", "atestado-medico-trabalho", "empregada-domestica-direitos"],
    // Leis conferidas no Planalto em 29/12/2026, sem o texto riscado: CLT arts. 651 (caput e § 3º), 843 (caput e
    // § 2º), 844 (caput) e 855-B a 855-E (item 147 do SEO-LOOP).
    explicacoes: [
      {
        h2: "Passo a passo do atendimento online",
        paragraphs: [],
        ordenada: true,
        list: [
          "Você conta o caso pelo WhatsApp: quando entrou, quando saiu, quanto ganhava e o que ficou sem pagar.",
          "Envia fotos ou arquivos do que tiver: carteira de trabalho, termo de rescisão, contracheques, extrato do FGTS e mensagens com a empresa.",
          "O escritório confere os cálculos e explica direitos, prazos e riscos antes de qualquer decisão.",
          "Se você decidir seguir, os honorários são combinados por escrito, em contrato.",
          "A ação é proposta pelo processo eletrônico (PJe) na Vara do Trabalho responsável, e as dúvidas sobre o andamento são respondidas pelo WhatsApp.",
        ],
      },
      {
        h2: "Em que cidade a ação é proposta",
        paragraphs: [
          "A ação corre na Vara do Trabalho responsável pela cidade onde você trabalhou, mesmo que o contrato tenha sido assinado em outro lugar (CLT, art. 651). Se a empresa faz atividades fora do lugar do contrato, como obras em outras cidades, você pode escolher entre a cidade onde assinou o contrato e a cidade onde trabalhou (CLT, art. 651, § 3º). Como o processo é eletrônico, o atendimento online vale para qualquer cidade da Bahia.",
        ],
      },
      {
        h2: "A audiência é com você presente",
        paragraphs: [
          "Na audiência, a presença do trabalhador é obrigatória, mesmo tendo advogado (CLT, art. 843). Se você faltar sem motivo, a ação é arquivada (CLT, art. 844). Se uma doença ou outro motivo sério, comprovado, impedir você de ir, a lei permite que outro empregado da mesma profissão ou o sindicato represente você (CLT, art. 843, § 2º). O escritório avisa a data, o horário e se a audiência será presencial ou por vídeo, conforme a Vara marcar.",
        ],
      },
      {
        h2: "Acordo com a empresa fora da Justiça",
        paragraphs: [
          "Quando trabalhador e empresa fazem um acordo e pedem ao juiz que o aprove, cada lado precisa ter o próprio advogado: o mesmo advogado não pode representar os dois (CLT, art. 855-B, § 1º). O trabalhador também pode ser assistido pelo advogado do sindicato da categoria (art. 855-B, § 2º). A lei dá ao juiz 15 dias, contados da distribuição do pedido, para analisar o acordo, marcar audiência se achar necessário e decidir (art. 855-D). Esse acordo não muda o prazo de 10 dias para pagar a rescisão nem afasta a multa pelo atraso (art. 855-C).",
        ],
      },
    ],
    calculadoras: [
      { href: "/calculadora-trabalhista", label: "Calculadora de Rescisão Trabalhista" },
      { href: "/calculadora-horas-extras", label: "Calculadora de Horas Extras" },
      { href: "/calculadora-fgts", label: "Calculadora de FGTS" },
      { href: "/calculadora-seguro-desemprego", label: "Calculadora de Seguro-Desemprego" },
      { href: "/calculadora-insalubridade", label: "Calculadora de Insalubridade e Periculosidade" },
    ],
  },
  familia: {
    id: "familia",
    slug: "advogado-familia",
    title: "Advogado de Família Online",
    subtitle: "Atendimento online · OAB/BA 46.638",
    metaTitle: "Advogado de Família Online | Riccio Advocacia",
    metaDescription:
      "Divórcio, pensão alimentícia, guarda, união estável e inventário: entenda seus direitos e fale com um advogado de família pelo WhatsApp, com sigilo.",
    keywords: ["advogado família", "divórcio", "pensão alimentícia", "guarda de filhos", "união estável", "inventário"],
    heroDescription:
      "Atuação em divórcio, pensão alimentícia, guarda e convivência, união estável e inventário. Atendimento online e discreto, com orientação sobre acordo em cartório ou ação na Justiça.",
    benefits: [
      "Atendimento online pelo WhatsApp",
      "Sigilo profissional",
      "Orientação sobre acordo ou ação judicial",
      "Advogado inscrito na OAB/BA 46.638",
      "Divórcio e inventário em cartório quando a lei permite",
      "Honorários combinados por escrito",
    ],
    commonCases: [
      { title: "Divórcio Consensual", description: "Com acordo, em cartório ou na Justiça" },
      { title: "Pensão Alimentícia", description: "Fixação, revisão ou cobrança" },
      { title: "Guarda de Filhos", description: "Compartilhada ou unilateral, e convivência" },
      { title: "União Estável", description: "Reconhecimento ou dissolução" },
    ],
    stats: [
      { value: "Cartório", label: "divórcio com acordo pode ser feito por escritura (CPC, art. 733)" },
      { value: "3 meses", label: "prisão máxima por dívida de pensão (CPC, art. 528, § 3º)" },
      { value: "18 anos", label: "não encerra a pensão sozinho: precisa de decisão (Súmula 358 do STJ)" },
    ],
    guideSlug: "familia",
    localNiche: "familia",
    whatsappText: "Olá, Dr. Gilberto. Preciso de orientação em direito de família.",
    destaques: ["regulamentacao-de-visitas", "regime-de-bens", "execucao-alimentos-prisao-penhora"],
  },
  civil: {
    id: "civil",
    slug: "advogado-civil",
    title: "Advogado Cível Online",
    subtitle: "Atendimento online · OAB/BA 46.638",
    metaTitle: "Advogado Cível Online | Riccio Advocacia",
    metaDescription:
      "Danos morais, contratos, cobrança, despejo e indenizações: entenda seus direitos e fale com um advogado pelo WhatsApp. Atendimento online.",
    keywords: ["advogado cível", "advogado civil", "danos morais", "contrato", "cobrança judicial", "despejo"],
    heroDescription:
      "Atuação em danos morais e materiais, contratos, cobranças, despejo e conflitos de vizinhança. Atendimento online, com análise de documentos e orientação sobre acordo ou ação.",
    benefits: [
      "Atendimento online pelo WhatsApp",
      "Análise de contratos e documentos",
      "Tentativa de acordo antes do processo, quando possível",
      "Advogado inscrito na OAB/BA 46.638",
      "Sigilo profissional",
      "Honorários combinados por escrito",
    ],
    commonCases: [
      { title: "Danos Morais", description: "Ofensas, constrangimento, negativação indevida" },
      { title: "Cobrança de Dívidas", description: "Cobrança e defesa em cobrança" },
      { title: "Contratos", description: "Análise, revisão e rescisão" },
      { title: "Despejo", description: "Falta de pagamento e fim do contrato" },
    ],
    stats: [
      { value: "3 anos", label: "para pedir indenização por dano (CC, art. 206, § 3º, V)" },
      { value: "40 SM", label: "limite de valor do Juizado Especial Cível (Lei 9.099, art. 3º)" },
      { value: "20 SM", label: "até esse valor, dá para ir ao Juizado sem advogado (Lei 9.099, art. 9º)" },
    ],
    whatsappText: "Olá, Dr. Gilberto. Preciso de orientação em uma questão cível.",
    destaques: ["usucapiao-aquisicao-imovel"],
  },
  previdenciario: {
    id: "previdenciario",
    slug: "advogado-previdenciario",
    title: "Advogado Previdenciário Online",
    subtitle: "Atendimento online · OAB/BA 46.638",
    metaTitle: "Advogado Previdenciário Online | INSS | Riccio Advocacia",
    metaDescription:
      "Aposentadoria, auxílio-doença, BPC/LOAS, pensão por morte ou benefício negado pelo INSS: entenda seus direitos e fale com um advogado pelo WhatsApp.",
    keywords: ["advogado previdenciário", "advogado INSS", "aposentadoria", "auxílio-doença", "BPC LOAS", "benefício negado"],
    heroDescription:
      "Atuação em aposentadorias, auxílio-doença, BPC/LOAS, pensão por morte, revisões e benefícios negados pelo INSS. Atendimento online, com conferência do CNIS e dos prazos.",
    benefits: [
      "Atendimento online pelo WhatsApp",
      "Conferência do CNIS e do histórico de contribuições",
      "Recurso administrativo ou ação judicial, conforme o caso",
      "Advogado inscrito na OAB/BA 46.638",
      "Sigilo profissional",
      "Honorários combinados por escrito",
    ],
    commonCases: [
      { title: "Aposentadoria", description: "Por idade, tempo de contribuição ou especial" },
      { title: "Auxílio-Doença", description: "Negado ou cessado pelo INSS" },
      { title: "BPC/LOAS", description: "Benefício assistencial para idoso ou pessoa com deficiência" },
      { title: "Revisão de Benefício", description: "Erros de cálculo e tempo não contado" },
    ],
    stats: [
      { value: "30 dias", label: "para recorrer da decisão do INSS (Decreto 3.048/1999, art. 305)" },
      { value: "10 anos", label: "para pedir revisão do benefício (Lei 8.213/1991, art. 103)" },
      { value: "65 anos", label: "idade do BPC para a pessoa idosa (Lei 8.742/1993, art. 20)" },
    ],
    guideSlug: "previdenciario",
    localNiche: "previdenciario",
    whatsappText: "Olá, Dr. Gilberto. Preciso de orientação sobre benefício do INSS.",
    destaques: ["aposentadoria-2026-regras", "pericia-inss", "qualidade-de-segurado-carencia"],
    // Texto próprio da área (item 160, 29/12/2026). Conferido em 29/12: Decreto 3.048/1999, arts. 303 e 305
    // no Planalto; Lei 10.259/2001, art. 3º, no Planalto; RE 631.240 (Tema 350) na pesquisa de jurisprudência do STF.
    explicacoes: [
      {
        h2: "Passo a passo do atendimento online",
        paragraphs: [],
        ordenada: true,
        list: [
          "Você conta o caso pelo WhatsApp: qual benefício pediu ou quer pedir, quando fez o pedido e o que o INSS respondeu.",
          "Envia fotos ou arquivos do que tiver: a carta do INSS com a decisão, o extrato do CNIS (tirado no Meu INSS), a carteira de trabalho, carnês de contribuição e, nos benefícios por incapacidade, laudos e atestados médicos.",
          "O escritório confere o tempo de contribuição, a carência e os prazos, e explica direitos e riscos antes de qualquer decisão.",
          "Se você decidir seguir, os honorários são combinados por escrito, em contrato.",
          "O recurso ou a ação é apresentado pelos sistemas eletrônicos do INSS e da Justiça, e as dúvidas sobre o andamento são respondidas pelo WhatsApp.",
        ],
      },
      {
        h2: "Antes da Justiça, o pedido no INSS",
        paragraphs: [
          "Em regra, a ação para conseguir um benefício só pode ser proposta depois que o INSS nega o pedido ou deixa passar o prazo legal para analisá-lo. Isso não obriga a esperar o fim de todos os recursos dentro do INSS: basta o pedido negado. Para revisar, restabelecer ou manter um benefício já concedido, a ação pode ser proposta direto, salvo se depender de fato que o INSS ainda não conheceu. O pedido prévio também deixa de ser exigido quando o entendimento do INSS é notória e reiteradamente contrário ao que o segurado pede. Foi o que decidiu o Supremo Tribunal Federal no Tema 350 da repercussão geral (RE 631.240, julgado em 03/09/2014).",
        ],
      },
      {
        h2: "Recurso no INSS ou ação na Justiça",
        paragraphs: [
          "Contra a decisão do INSS que nega, corta ou suspende um benefício cabe recurso ao Conselho de Recursos da Previdência Social (CRPS), o órgão colegiado que julga esses recursos (Decreto 3.048/1999, art. 303 e art. 305, I). O prazo é de 30 dias, contados da data em que você tomou ciência da decisão (art. 305, § 1º, II).",
          "O outro caminho é a ação na Justiça, que contra o INSS corre, em regra, na Justiça Federal. Nas causas de até 60 salários mínimos, a ação corre no Juizado Especial Federal, e onde houver vara do Juizado ela tem de ser proposta nele (Lei 10.259/2001, art. 3º, caput e § 3º). O escritório lê a carta do INSS e o CNIS para indicar o caminho que faz mais sentido em cada caso.",
        ],
      },
    ],
    calculadoras: [
      { href: "/calculadora-aposentadoria", label: "Calculadora de Aposentadoria" },
      { href: "/calculadora-auxilio-doenca", label: "Calculadora de Auxílio-Doença" },
      { href: "/calculadora-bpc-loas", label: "Calculadora BPC/LOAS" },
      { href: "/calculadora-pensao-morte", label: "Calculadora de Pensão por Morte" },
    ],
  },
  penal: {
    id: "penal",
    slug: "advogado-criminal",
    title: "Advogado Criminal Online",
    subtitle: "Atendimento online · OAB/BA 46.638",
    metaTitle: "Advogado Criminal Online | Riccio Advocacia",
    metaDescription:
      "Prisão em flagrante, audiência de custódia, habeas corpus e defesa em inquérito ou processo: fale com um advogado criminal pelo WhatsApp, com sigilo.",
    keywords: ["advogado criminal", "advogado criminalista", "habeas corpus", "prisão em flagrante", "audiência de custódia", "defesa criminal"],
    heroDescription:
      "Atuação em prisão em flagrante, audiência de custódia, habeas corpus, inquérito policial e processo criminal, na defesa e na assistência à vítima. Atendimento online e sigiloso.",
    benefits: [
      "Atendimento online pelo WhatsApp",
      "Sigilo profissional",
      "Acompanhamento de inquérito e processo",
      "Advogado inscrito na OAB/BA 46.638",
      "Orientação sobre audiência de custódia e liberdade",
      "Honorários combinados por escrito",
    ],
    commonCases: [
      { title: "Prisão em Flagrante", description: "Audiência de custódia e liberdade" },
      { title: "Habeas Corpus", description: "Contra prisão ou ameaça ilegal" },
      { title: "Violência Doméstica", description: "Defesa ou proteção da vítima" },
      { title: "Crimes Patrimoniais", description: "Furto, roubo, estelionato" },
    ],
    stats: [
      { value: "24 horas", label: "prazo para a audiência de custódia após a prisão (CPP, art. 310)" },
      { value: "10 dias", label: "prazo da resposta à acusação (CPP, art. 396)" },
      { value: "Habeas corpus", label: "cabe contra prisão ou ameaça ilegal (CF, art. 5º, LXVIII)" },
    ],
    guideSlug: "criminal",
    localNiche: "criminal",
    whatsappText: "Olá, Dr. Gilberto. Preciso de orientação em uma questão criminal.",
    destaques: ["furto", "prisao-preventiva", "inquerito-policial"],
  },
};
