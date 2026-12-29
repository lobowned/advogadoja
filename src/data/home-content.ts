/**
 * Textos da página inicial. A página (Index, PracticeAreasSection, HomeDestaques, ObjecionsFAQ)
 * e o HTML pronto do vite-plugin-static-seo leem daqui, para o Bing e os robôs de IA, que não
 * rodam JavaScript, lerem o mesmo conteúdo que o Google vê depois do JavaScript.
 *
 * Leis citadas, conferidas no Planalto em 10/11/2026: Constituição, art. 7º, XXIX (prazo da ação
 * trabalhista); CDC, art. 27 (5 anos para reparação de dano por defeito do serviço).
 * Provimento OAB 205/2021: nada de promessa de resultado, consulta gratuita ou valor de honorário.
 */

export const HOME_H1 = "Advogado trabalhista e do INSS na Bahia";

export const HOME_INTRO =
  "A Riccio Advocacia (OAB/BA 46.638) atende duas áreas: direito do trabalho e benefícios do INSS. O atendimento é online, pelo WhatsApp, em Salvador, Camaçari, Lauro de Freitas e no restante da Bahia. Você conta o que aconteceu, envia os documentos pelo celular e recebe a explicação dos caminhos possíveis, com prazos e documentos.";

export type HomeArea = {
  id: "trabalhista" | "previdenciario";
  title: string;
  /** Pergunta que abre o cartão. */
  chamada: string;
  description: string;
  services: string[];
  /** Assuntos com página própria. */
  topics: { href: string; label: string }[];
  /** Página da área no site. */
  href: string;
  /** Texto do link para a página da área ("Saiba mais sobre ..."). */
  linkLabel: string;
  /** Texto do botão que abre o WhatsApp. */
  botao: string;
  /** Mensagem que abre no WhatsApp. */
  message: string;
};

export const HOME_AREAS: HomeArea[] = [
  {
    id: "trabalhista",
    title: "Trabalhista",
    chamada: "Problema no trabalho?",
    description: "Demissão, verbas rescisórias, trabalho sem carteira, horas extras, FGTS e assédio.",
    services: ["Demissão e rescisão", "Trabalho sem carteira assinada", "Horas extras e FGTS", "Assédio e rescisão indireta"],
    topics: [
      { href: "/trabalhista/demissao-verbas-rescisorias", label: "Fui demitido e quero conferir a rescisão" },
      { href: "/trabalhista/sem-carteira-assinada", label: "Trabalhei sem carteira assinada" },
      { href: "/calculadora-trabalhista", label: "Calculadora de rescisão" },
    ],
    href: "/advogado-trabalhista-online",
    linkLabel: "direito trabalhista",
    botao: "Falar sobre o meu trabalho",
    message: "Olá! Preciso de orientação sobre um problema trabalhista.",
  },
  {
    id: "previdenciario",
    title: "INSS",
    chamada: "Benefício negado ou cortado?",
    description: "Auxílio-doença, BPC/LOAS, aposentadoria e pensão por morte, do pedido ao recurso.",
    services: ["Auxílio-doença", "BPC/LOAS", "Aposentadoria", "Pensão por morte"],
    topics: [
      { href: "/prev/auxilio-doenca", label: "O INSS negou ou cortou o auxílio-doença" },
      { href: "/prev/bpc-loas", label: "BPC/LOAS para idoso ou pessoa com deficiência" },
      { href: "/calculadora-aposentadoria", label: "Calculadora de aposentadoria" },
    ],
    href: "/prev",
    linkLabel: "benefícios do INSS",
    botao: "Falar sobre o meu benefício",
    message: "Olá! Preciso de orientação sobre um benefício do INSS.",
  },
];

/** Como funciona o atendimento, em três passos. */
export const HOME_PASSOS: { titulo: string; texto: string }[] = [
  { titulo: "Você conta o que aconteceu", texto: "Pelo WhatsApp, por texto ou áudio, no seu tempo. Sem formulário e sem cadastro." },
  { titulo: "A equipe pede os documentos", texto: "Carteira de trabalho, contracheques, carta do INSS, laudos: basta foto pelo celular." },
  { titulo: "O advogado analisa o caso", texto: "Você recebe a explicação dos caminhos possíveis, dos prazos e do que é preciso para seguir." },
];

/** Artigos mais procurados das duas áreas, linkados da página inicial (a página mais forte do site). */
export const HOME_DESTAQUES: { href: string; area: string; label: string }[] = [
  // 29/12/2026: o artigo que junta as mudanças de 2027, o calendário de pagamentos do INSS de 2027 e o BPC com os
  // valores de 2027. Eram 18 itens; com o item 186, 20 (a grade tem 2 colunas: manter a conta par); nenhum dos de antes saiu.
  {
    href: "/artigos/previdenciario/o-que-muda-em-2027-inss-e-trabalho",
    area: "INSS e trabalho",
    label: "O que muda em 2027: salário mínimo, licença-paternidade, MEI, aposentadoria e jornada",
  },
  {
    href: "/artigos/previdenciario/calendario-inss-2027",
    area: "INSS",
    label: "Calendário do INSS 2027: datas de pagamento de cada mês pelo final do benefício",
  },
  {
    href: "/artigos/trabalhista/fim-da-escala-6x1-jornada-40-horas",
    area: "Trabalhista",
    label: "Fim da escala 6x1: 42 horas desde 16/12/2026, 40 horas em 2027 e duas folgas",
  },
  {
    href: "/artigos/trabalhista/licenca-paternidade",
    area: "Trabalhista",
    label: "Licença-paternidade de 10 dias a partir de 1º/1/2027: salário-paternidade e estabilidade",
  },
  {
    href: "/artigos/trabalhista/abono-salarial-pis-pasep",
    area: "Trabalhista",
    label: "Abono salarial PIS 2027: quem tem direito, valor e calendário de 15/2 a 16/8",
  },
  {
    href: "/artigos/previdenciario/bpc-loas",
    area: "INSS",
    label: "BPC/LOAS em 2027: valor de R$ 1.743,00 e renda de até R$ 435,75 por pessoa",
  },
  // Item 186 (29/12/2026): o artigo do INSS do autônomo e do MEI em 2027 (procura forte em janeiro, com o salário mínimo
  // novo) e o de qualidade de segurado e carência, que ele cita. Os dois ficam fora das apostas abertas (APOSTAS.md).
  {
    href: "/artigos/previdenciario/contribuicao-inss-autonomo-mei",
    area: "INSS",
    label: "INSS do autônomo e do MEI em 2027: quanto pagar nos planos de 20%, 11% e 5% e os prazos",
  },
  {
    href: "/artigos/previdenciario/qualidade-de-segurado-carencia",
    area: "INSS",
    label: "Qualidade de segurado e carência: período de graça e como não perder o direito ao INSS",
  },
  // Artigos do foco publicados em 14/12/2026: até 28/12 nenhuma página que o Google visita levava a eles.
  {
    href: "/artigos/previdenciario/inss-negou-auxilio-doenca-o-que-fazer",
    area: "INSS",
    label: "INSS negou ou cortou o auxílio-doença: o que fazer",
  },
  {
    href: "/artigos/trabalhista/trabalhei-sem-carteira-assinada-como-provar",
    area: "Trabalhista",
    label: "Trabalhei sem carteira assinada: como provar e o que cobrar",
  },
  {
    href: "/artigos/previdenciario/bpc-loas-negado-o-que-fazer",
    area: "INSS",
    label: "BPC/LOAS negado: motivos mais comuns e o que fazer",
  },
  {
    href: "/artigos/trabalhista/empresa-nao-depositou-fgts-o-que-fazer",
    area: "Trabalhista",
    label: "Empresa não depositou o FGTS: como conferir e o que fazer",
  },
  {
    href: "/artigos/previdenciario/bpc-suspenso-bloqueado-ou-cortado-o-que-fazer",
    area: "INSS",
    label: "BPC bloqueado, suspenso ou cortado: o que fazer e quais os prazos",
  },
  {
    href: "/artigos/trabalhista/empresa-nao-deu-baixa-na-carteira-o-que-fazer",
    area: "Trabalhista",
    label: "Empresa não deu baixa na carteira: o que fazer",
  },
  {
    href: "/artigos/trabalhista/alta-do-inss-empresa-nao-aceita-de-volta",
    area: "Trabalhista",
    label: "O INSS deu alta e a empresa não aceita de volta: o que fazer",
  },
  {
    href: "/artigos/trabalhista/horas-extras",
    area: "Trabalhista",
    label: "Horas extras não pagas: como calcular e cobrar",
  },
  {
    href: "/artigos/trabalhista/acidente-trabalho",
    area: "Trabalhista",
    label: "Acidente de trabalho: direitos, CAT e como proceder",
  },
  {
    href: "/artigos/previdenciario/pericia-inss",
    area: "INSS",
    label: "Perícia do INSS: como funciona, o que levar e o que fazer se negarem",
  },
  {
    href: "/artigos/previdenciario/aposentadoria-2026-regras",
    area: "INSS",
    label: "Aposentadoria em 2027: regras de transição, idade mínima e pontos (e o que valia em 2026)",
  },
  {
    href: "/artigos/previdenciario/auxilio-acidente",
    area: "INSS",
    label: "Auxílio-acidente do INSS: quem tem direito, valor e como receber junto com o salário",
  },
];

/**
 * Perguntas do foco linkadas da página inicial. Até 29/12/2026 nenhuma delas tinha link da home,
 * a página que o Google mais visita, e quase todas estavam "Detectada, mas não indexada".
 * A lista também vai no HTML pronto da home (vite-plugin-static-seo), que avisa se o link não existir.
 * Em 29/12/2026 entraram o perdão das dívidas do MEI e o aposentado que trabalha, que mudam em 1º/1/2027;
 * as duas ficam fora da base da aposta do item 72 do SEO-LOOP (as 12 de antes).
 */
export const HOME_PERGUNTAS: { href: string; area: string; label: string }[] = [
  { href: "/perguntas/quanto-tempo-para-entrar-com-processo-trabalhista", area: "Trabalhista", label: "Quanto tempo tenho para entrar com processo trabalhista?" },
  { href: "/perguntas/o-que-sao-verbas-rescisorias", area: "Trabalhista", label: "O que são verbas rescisórias e quais tenho direito?" },
  { href: "/perguntas/empresa-nao-pagou-horas-extras", area: "Trabalhista", label: "O que fazer se a empresa não pagou horas extras?" },
  { href: "/perguntas/posso-processar-empresa-ainda-trabalhando", area: "Trabalhista", label: "Posso processar a empresa mesmo ainda trabalhando nela?" },
  { href: "/perguntas/seguro-desemprego-quem-tem-direito", area: "Trabalhista", label: "Quem tem direito ao seguro-desemprego?" },
  { href: "/perguntas/quanto-tempo-sacar-fgts-apos-demissao", area: "Trabalhista", label: "Quanto tempo tenho para sacar o FGTS após demissão?" },
  { href: "/perguntas/o-que-e-bpc-loas-quem-tem-direito", area: "INSS", label: "O que é BPC/LOAS e quem tem direito?" },
  { href: "/perguntas/inss-negou-beneficio-o-que-fazer", area: "INSS", label: "O INSS negou meu benefício. O que fazer?" },
  { href: "/perguntas/auxilio-doenca-pode-virar-aposentadoria-invalidez", area: "INSS", label: "Auxílio-doença pode virar aposentadoria por invalidez?" },
  { href: "/perguntas/pode-receber-dois-beneficios-inss", area: "INSS", label: "Posso receber dois benefícios do INSS ao mesmo tempo?" },
  { href: "/perguntas/perdao-das-dividas-do-mei", area: "INSS", label: "Como funciona o perdão das dívidas do MEI?" },
  { href: "/perguntas/posso-trabalhar-recebendo-aposentadoria", area: "INSS", label: "Posso trabalhar recebendo aposentadoria?" },
  { href: "/perguntas/vara-trabalho-salvador-endereco", area: "Bahia", label: "Onde fica a Vara do Trabalho de Salvador?" },
  { href: "/perguntas/direitos-trabalhadores-polo-petroquimico", area: "Bahia", label: "Quais os direitos dos trabalhadores do Polo Petroquímico de Camaçari?" },
];

export type HomeFaq = { question: string; answer: string };

/** Dúvidas que costumam travar quem ainda não procurou um advogado. */
export const HOME_OBJECOES: HomeFaq[] = [
  {
    question: "Será que tenho direito mesmo?",
    answer:
      "Depende dos fatos e das provas. A lei protege o trabalhador e o segurado do INSS em muitas situações, e a análise do caso mostra se há direito e qual é o caminho, dentro ou fora da Justiça.",
  },
  {
    question: "Tenho medo de processar a empresa. E agora?",
    answer:
      "É um receio comum. A lei proíbe o empregador de punir quem procura a Justiça, e muita coisa se resolve por acordo. A decisão de entrar com ação é sempre sua, depois de entender o caso; ninguém pode garantir o desfecho de um processo.",
  },
  {
    question: "Quanto tempo demora para resolver?",
    answer:
      "Depende do caso, da vara e de haver ou não acordo ou perícia. Na análise inicial a equipe explica as etapas do seu tipo de processo, sem prometer data, porque quem define o andamento é a Justiça.",
  },
  {
    question: "Tenho que pagar algo para começar?",
    answer:
      "Os honorários são combinados por escrito antes de qualquer ação e dependem do tipo de caso, conforme a tabela da OAB/BA. O primeiro passo é contar o que aconteceu pelo WhatsApp, para entender o caso e os documentos necessários.",
  },
];

/** Perguntas gerais, de todas as áreas. */
export const HOME_FAQ: HomeFaq[] = [
  {
    question: "Como funciona o atendimento online?",
    answer:
      "Você conta o que aconteceu pelo WhatsApp e envia os documentos por foto ou PDF. A equipe organiza as informações e o advogado responsável, Gilberto Riccio (OAB/BA 46.638), analisa o caso e explica os caminhos possíveis, com os prazos e os documentos de cada um. O escritório é digital: não é preciso se deslocar.",
  },
  {
    question: "Em quais áreas o escritório atua?",
    answer:
      "Em duas: direito do trabalho (demissão, verbas rescisórias, trabalho sem carteira, horas extras, FGTS, assédio) e benefícios do INSS (auxílio-doença, BPC/LOAS, aposentadoria, pensão por morte). Quem procura outra matéria é avisado logo no primeiro contato.",
  },
  {
    question: "O escritório atende em quais cidades?",
    answer:
      "O foco é a Bahia, onde o advogado responsável tem inscrição na OAB (OAB/BA 46.638), com atendimento online em Salvador, Camaçari, Lauro de Freitas, Feira de Santana e no restante do estado. Casos de outros estados são avaliados um a um.",
  },
  {
    question: "Quais documentos devo separar?",
    answer:
      "Documento com foto, CPF e comprovante de residência, mais o que prova o que aconteceu: carteira de trabalho, contracheques, termo de rescisão, extrato do FGTS, extrato do CNIS no Meu INSS, carta de indeferimento, laudos e conversas. Se faltar algum, a equipe explica como conseguir.",
  },
  {
    question: "Existe prazo para entrar na Justiça?",
    answer:
      "Sim. A ação trabalhista deve ser proposta em até 2 anos depois do fim do contrato, cobrando os últimos 5 anos (Constituição, art. 7º, XXIX). No INSS os prazos mudam conforme o benefício e o tipo de pedido. Por isso vale contar o caso logo, para a equipe conferir o prazo com as datas na mão.",
  },
  {
    question: "Posso acompanhar o andamento do meu processo?",
    answer:
      "Sim, você terá acesso a todas as atualizações do seu processo e poderá entrar em contato sempre que tiver dúvidas. A transparência e a comunicação contínua são pilares do atendimento.",
  },
  {
    question: "Posso fazer uma consulta antes de decidir?",
    answer:
      "Sim, a primeira conversa serve para entender seu caso, esclarecer dúvidas e avaliar os caminhos possíveis. É também a oportunidade de conhecer o método de trabalho antes de qualquer contratação.",
  },
];
