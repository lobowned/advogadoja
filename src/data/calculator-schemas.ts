// Centralized JSON-LD Schema configuration for all calculator pages
import { ANO_SALARIO_MINIMO, ANO_SEGURO_DESEMPREGO, ANO_TETO_INSS, SALARIO_MINIMO, SEGURO_DESEMPREGO, brl } from "./valores-vigentes";

export interface CalculatorSchemaData {
  id: string;
  name: string;
  description: string;
  /** Título da página, quando não for "nome | Riccio Advocacia"; ver tituloDaCalculadora. */
  seoTitle?: string;
  url: string;
  category: 'trabalhista' | 'familia' | 'previdenciario' | 'civil';
  features: string[];
  faqs: Array<{ question: string; answer: string }>;
}

const BASE_URL = "https://riccioadvocacia.online";

export const calculatorSchemas: Record<string, CalculatorSchemaData> = {
  trabalhista: {
    id: "trabalhista",
    name: "Calculadora de Rescisão Trabalhista",
    // Título e descrição usados também pela página React (item 123 do SEO-LOOP, 29/12/2026).
    seoTitle: "Calculadora de Rescisão Trabalhista: simule as verbas",
    description: "Simule as verbas rescisórias: aviso prévio, FGTS com multa de 40%, 13º salário e férias proporcionais. É uma simulação, não o valor do seu caso.",
    url: `${BASE_URL}/calculadora-trabalhista`,
    category: "trabalhista",
    features: ["Aviso Prévio", "FGTS + Multa 40%", "13º Proporcional", "Férias + 1/3", "Multas CLT"],
    // Respostas conferidas no Planalto em 29/12/2026: CLT, arts. 484-A e 487; Lei 12.506/2011; Lei 8.036/1990,
    // art. 18; Lei 4.090/1962, art. 1º; Decreto 10.854/2021, art. 82 (item 137 do SEO-LOOP).
    faqs: [
      { question: "O que é aviso prévio?", answer: "É o aviso antecipado do fim do contrato. Quando a empresa demite sem justa causa, são 30 dias para quem tem até 1 ano na empresa, com mais 3 dias por ano de serviço na mesma empresa, até 90 dias no total (Lei 12.506/2011). O aviso pode ser trabalhado ou indenizado e conta como tempo de serviço (CLT, art. 487, § 1º). Quem pede demissão também deve avisar a empresa com antecedência; sem o aviso, a empresa pode descontar os salários do período (CLT, art. 487, § 2º)." },
      { question: "Como funciona a multa de 40% do FGTS?", answer: "Na demissão sem justa causa, a empresa deposita na conta do FGTS 40% de todos os depósitos feitos durante o contrato, com correção e juros (Lei 8.036/1990, art. 18, § 1º). Na culpa recíproca ou força maior reconhecida pela Justiça do Trabalho, são 20% (art. 18, § 2º). Na saída por acordo entre empregado e empresa, a multa e o aviso prévio indenizado caem pela metade, e o saque fica limitado a 80% dos depósitos (CLT, art. 484-A)." },
      { question: "Quando tenho direito ao 13º salário proporcional?", answer: "Em toda saída da empresa, inclusive no pedido de demissão, no fim do contrato por prazo determinado e na aposentadoria. Só a dispensa por justa causa tira esse direito (Decreto 10.854/2021, art. 82; Lei 4.090/1962, art. 1º, § 3º). O valor é 1/12 da remuneração por mês trabalhado no ano, e 15 dias ou mais de trabalho no mês contam como mês inteiro (Lei 4.090/1962, art. 1º, §§ 1º e 2º)." }
    ]
  },
  "horas-extras": {
    id: "horas-extras",
    name: "Calculadora de Horas Extras",
    // Título e descrição usados também pela página React (item 123 do SEO-LOOP, 29/12/2026).
    seoTitle: "Calculadora de Horas Extras: valor com 50%, 100% e reflexos",
    description: "Calcule horas extras não pagas com adicional de 50%, domingos e feriados em dobro, adicional noturno e reflexos no descanso, férias, 13º e FGTS.",
    url: `${BASE_URL}/calculadora-horas-extras`,
    category: "trabalhista",
    features: ["Adicional 50%", "Feriados 100%", "Reflexos CLT", "Adicional Noturno"],
    // Respostas conferidas no Planalto em 29/12/2026: CLT, arts. 59, 73, 142 e 487; Lei 605/1949, arts. 7º e 9º;
    // Lei 5.889/1973, art. 7º; Lei 4.090/1962, art. 1º; Lei 8.036/1990, art. 15 (item 137 do SEO-LOOP).
    faqs: [
      { question: "Qual o adicional de horas extras?", answer: "A hora extra vale pelo menos 50% a mais que a hora normal (CLT, art. 59, § 1º), e o acordo ou a convenção coletiva da categoria pode prever percentual maior. A lei permite até 2 horas extras por dia (CLT, art. 59). Trabalho em feriado, quando a empresa não dá outro dia de folga no lugar, é pago em dobro (Lei 605/1949, art. 9º)." },
      { question: "O que são reflexos das horas extras?", answer: "São os valores que as horas extras feitas com frequência acrescentam a outras verbas: o descanso semanal remunerado (Lei 605/1949, art. 7º), as férias com o terço (CLT, art. 142, § 5º), o aviso prévio indenizado (CLT, art. 487, § 5º), o 13º salário, calculado sobre a remuneração (Lei 4.090/1962, art. 1º, § 1º), e o FGTS, que incide sobre a remuneração do mês (Lei 8.036/1990, art. 15)." },
      { question: "Como funciona o adicional noturno?", answer: "Para o trabalhador urbano, é noturno o trabalho entre 22h e 5h, com adicional de pelo menos 20% sobre a hora diurna, e cada 52 minutos e 30 segundos contam como uma hora (CLT, art. 73). No campo, o horário noturno vai das 21h às 5h na lavoura e das 20h às 4h na pecuária, com adicional de 25% (Lei 5.889/1973, art. 7º)." }
    ]
  },
  "seguro-desemprego": {
    id: "seguro-desemprego",
    name: "Calculadora de Seguro-Desemprego",
    // Título e descrição usados também pela página React (item 123 do SEO-LOOP, 29/12/2026).
    seoTitle: `Calculadora de Seguro-Desemprego ${ANO_SEGURO_DESEMPREGO}: valor e parcelas`,
    description: `Quanto vou receber de seguro-desemprego? Simule o valor e as parcelas com a tabela oficial de ${ANO_SEGURO_DESEMPREGO}, a partir dos 3 últimos salários e do tempo trabalhado.`,
    url: `${BASE_URL}/calculadora-seguro-desemprego`,
    category: "trabalhista",
    features: ["Valor da Parcela", "Número de Parcelas", `Faixas ${ANO_SEGURO_DESEMPREGO}`, "Requisitos"],
    // Respostas conferidas no Planalto em 29/12/2026: Lei 7.998/1990, arts. 3º e 4º; Lei 8.213/1991, art. 124;
    // CLT, art. 484-A (item 137 do SEO-LOOP).
    faqs: [
      { question: "Quantas parcelas de seguro-desemprego posso receber?", answer: "De 3 a 5, conforme os meses de trabalho com carteira nos 36 meses antes da dispensa e o número de pedidos já feitos (Lei 7.998/1990, art. 4º). No 1º pedido, são 4 parcelas para 12 a 23 meses trabalhados e 5 para 24 meses ou mais. No 2º, 3 parcelas para 9 a 11 meses, 4 para 12 a 23 e 5 para 24 ou mais. Do 3º em diante, 3 parcelas para 6 a 11 meses, 4 para 12 a 23 e 5 para 24 ou mais. Fração de 15 dias ou mais conta como mês inteiro." },
      { question: `Qual o valor máximo do seguro-desemprego em ${ANO_SEGURO_DESEMPREGO}?`, answer: `Pela tabela em vigor desde ${SEGURO_DESEMPREGO.vigencia}, a parcela máxima é de ${brl(SEGURO_DESEMPREGO.teto)}. A mínima é de 1 salário mínimo (${brl(SEGURO_DESEMPREGO.piso)} em ${ANO_SALARIO_MINIMO}).` },
      { question: "Quem tem direito ao seguro-desemprego?", answer: "Quem foi dispensado sem justa causa e recebeu salário em pelo menos 12 dos 18 meses anteriores à dispensa, no 1º pedido; em 9 dos últimos 12 meses, no 2º; e em cada um dos 6 meses anteriores, nos demais (Lei 7.998/1990, art. 3º). Também é preciso não ter renda própria suficiente para o sustento da família e não estar recebendo benefício mensal da Previdência, como aposentadoria ou auxílio-doença; pensão por morte e auxílio-acidente não impedem (Lei 8.213/1991, art. 124, parágrafo único). A saída por acordo com a empresa não dá direito ao seguro (CLT, art. 484-A, § 2º)." }
    ]
  },
  fgts: {
    id: "fgts",
    name: "Calculadora de FGTS",
    // Título e descrição usados também pela página React (item 123 do SEO-LOOP, 29/12/2026).
    seoTitle: "Calculadora de FGTS: saldo, multa de 40% e saque",
    // Mesma descrição na página React (item 122 do SEO-LOOP, 29/12/2026).
    description: "Calcule o saldo do FGTS e a multa de 40% da demissão sem justa causa e compare o saque-rescisão com o saque-aniversário antes de escolher.",
    url: `${BASE_URL}/calculadora-fgts`,
    category: "trabalhista",
    features: ["Saldo FGTS", "Multa 40%", "Saque-Aniversário", "Saque-Rescisão"],
    // Respostas conferidas no Planalto em 29/12/2026: Lei 8.036/1990, arts. 15, 18, 20, 20-A, 20-C e 20-D; CLT,
    // art. 484-A (item 137 do SEO-LOOP).
    faqs: [
      { question: "O que é o saque-aniversário do FGTS?", answer: "É a opção de sacar todo ano, no mês do aniversário, uma parte do saldo, calculada pelas faixas da lei (Lei 8.036/1990, arts. 20, XX, e 20-D). Quem adere e depois é demitido sem justa causa saca só a multa rescisória, não o saldo da conta (arts. 20-A, § 2º, e 20-D, § 7º). A adesão vale na hora, mas a volta ao saque-rescisão só vale a partir do primeiro dia do 25º mês depois do pedido (art. 20-C)." },
      { question: "Quanto recebo de FGTS na demissão?", answer: "Na demissão sem justa causa, você pode sacar o FGTS da conta desse emprego e recebe a multa de 40% de todos os depósitos feitos durante o contrato, com correção e juros (Lei 8.036/1990, arts. 18, § 1º, e 20, I). Quem aderiu ao saque-aniversário saca só a multa (art. 20-D, § 7º). Durante o contrato, a empresa deposita todo mês 8% da remuneração, incluindo o 13º salário, ou 2% no contrato de aprendiz (art. 15)." },
      { question: "Posso sacar o FGTS a qualquer momento?", answer: "Não. Só nas situações da lei, como demissão sem justa causa, saída por acordo (até 80% dos depósitos), fim do contrato por prazo determinado, aposentadoria, compra da casa própria, câncer, HIV, doença rara ou doença grave em estágio terminal do trabalhador ou de um dependente, 70 anos de idade, três anos seguidos fora do regime do FGTS, desastre natural reconhecido pelo governo federal e o saque-aniversário, para quem aderiu (Lei 8.036/1990, art. 20)." }
    ]
  },
  insalubridade: {
    id: "insalubridade",
    name: "Calculadora de Insalubridade e Periculosidade",
    // Título e descrição usados também pela página React (item 123 do SEO-LOOP, 29/12/2026).
    seoTitle: `Calculadora de Insalubridade e Periculosidade ${ANO_SALARIO_MINIMO}`,
    description: "Calcule o adicional de insalubridade (10%, 20% ou 40%) ou periculosidade (30%) e os reflexos nas férias, no 13º e no FGTS.",
    url: `${BASE_URL}/calculadora-insalubridade`,
    category: "trabalhista",
    features: ["Insalubridade", "Periculosidade", "Reflexos", "FGTS"],
    // Respostas conferidas no Planalto em 29/12/2026: CLT, arts. 192, 193 e 195 (item 137 do SEO-LOOP).
    faqs: [
      { question: "Qual o valor do adicional de insalubridade?", answer: "Pela CLT, 10%, 20% ou 40% do salário mínimo, conforme o grau seja mínimo, médio ou máximo (art. 192). O grau depende do agente e da exposição, segundo as normas do Ministério do Trabalho, e é apurado por perícia de médico ou engenheiro do trabalho (art. 195)." },
      { question: "O que é adicional de periculosidade?", answer: "É o adicional de 30% sobre o salário, sem gratificações, prêmios ou participação nos lucros (CLT, art. 193, § 1º), devido a quem trabalha exposto de forma permanente a inflamáveis, explosivos ou energia elétrica, a roubos ou violência na segurança pessoal ou patrimonial, ou a acidentes e violência no trabalho de agente de trânsito, e também ao trabalhador em motocicleta (art. 193, I a III e § 4º)." },
      { question: "Posso acumular insalubridade e periculosidade?", answer: "Não. A CLT prevê que o empregado com direito à periculosidade pode optar pelo adicional de insalubridade, se também tiver direito a ele (art. 193, § 2º), e assim recebe um dos dois. Vale comparar: a periculosidade é de 30% do salário, e a insalubridade, de 10% a 40% do salário mínimo." }
    ]
  },
  pensao: {
    id: "pensao",
    name: "Calculadora de Pensão Alimentícia",
    // Título e descrição usados também pela página React (item 128 do SEO-LOOP, 29/12/2026).
    seoTitle: "Calculadora de Pensão Alimentícia: simule o valor",
    description: "Simule uma estimativa da pensão alimentícia pela renda de quem paga, o tipo de trabalho e o número de filhos, com custos especiais e a parcela do 13º.",
    url: `${BASE_URL}/calculadora-pensao`,
    category: "familia",
    features: ["Percentual sobre Renda", "Custos Especiais", "Múltiplos Filhos", "Valor Anual"],
    // Respostas conferidas em 29/12/2026: Código Civil no Planalto (arts. 1.635, 1.694 e 1.699) e Tema Repetitivo 192
    // no site do STJ (item 136 do SEO-LOOP).
    faqs: [
      { question: "Qual o percentual da pensão alimentícia?", answer: "Não existe percentual fixo na lei. A pensão é fixada na proporção das necessidades de quem recebe e dos recursos de quem paga (Código Civil, art. 1.694, § 1º), e pode ser revista se a situação financeira de um ou de outro mudar (art. 1.699). Esta calculadora parte de 30% da renda líquida estimada para um filho, e um pouco mais para cada filho a mais, só como suposição para a estimativa." },
      { question: "Pensão alimentícia incide sobre 13º e férias?", answer: "Sobre o 13º salário e o terço de férias, sim: o Superior Tribunal de Justiça firmou no Tema Repetitivo 192 que a pensão alimentícia incide sobre essas duas verbas, a não ser que a decisão ou o acordo as exclua de forma expressa. Para outras verbas, como horas extras e comissões, vale o que estiver escrito na decisão ou no acordo. Esta calculadora soma uma parcela do 13º à estimativa." },
      { question: "Até quando se paga pensão alimentícia?", answer: "Para parar de pagar, quem paga deve pedir a exoneração ao juiz (Código Civil, art. 1.699). A maioridade encerra o poder familiar (art. 1.635, III), mas o filho maior que ainda precisa, por exemplo porque estuda, pode continuar recebendo, já que parentes podem pedir alimentos uns aos outros na medida da necessidade (art. 1.694). Se o filho tem deficiência ou outra condição que o impede de se sustentar, a pensão pode seguir sem prazo." }
    ]
  },
  "partilha-bens": {
    id: "partilha-bens",
    name: "Calculadora de Partilha de Bens",
    // Título e descrição usados também pela página React (item 128 do SEO-LOOP, 29/12/2026).
    seoTitle: "Calculadora de Partilha de Bens: divórcio e regime de bens",
    description: "Estime a divisão dos bens no divórcio pelo regime de casamento (comunhão parcial, universal, separação total ou participação final), descontando dívidas.",
    url: `${BASE_URL}/calculadora-partilha-bens`,
    category: "familia",
    features: ["Comunhão Parcial", "Comunhão Universal", "Separação Total", "Dívidas"],
    // Respostas conferidas no Planalto em 29/12/2026 (Código Civil, arts. 1.659, 1.660, 1.664, 1.666, 1.667 e 1.668;
    // item 136 do SEO-LOOP).
    faqs: [
      { question: "Como funciona a partilha na comunhão parcial?", answer: "Na comunhão parcial, entram na partilha os bens comprados durante o casamento, mesmo que estejam só no nome de um dos dois (Código Civil, art. 1.660, I). Ficam de fora, entre outros, os bens que cada um já tinha antes de casar, os recebidos por doação ou herança e os comprados só com o dinheiro desses bens (art. 1.659, I e II)." },
      { question: "O que é comunhão universal de bens?", answer: "Na comunhão universal, os bens de antes e de depois do casamento, inclusive os recebidos por herança ou doação, são dos dois, e as dívidas também (Código Civil, art. 1.667). Ficam de fora, entre outros, os bens doados ou herdados com cláusula de incomunicabilidade, as dívidas de antes do casamento (salvo as dos preparativos do casamento ou as que reverteram em proveito do casal) e os bens de uso pessoal e instrumentos de profissão (art. 1.668)." },
      { question: "Dívidas também são divididas no divórcio?", answer: "Depende de para que a dívida foi feita. Na comunhão parcial, os bens comuns respondem pelas dívidas feitas por qualquer um dos dois para os encargos da família, a administração dos bens comuns e as que a lei impõe (Código Civil, art. 1.664). A dívida feita por um só para cuidar dos bens particulares dele não atinge os bens comuns (art. 1.666), e as dívidas de antes do casamento ficam com quem as fez (art. 1.659, III)." }
    ]
  },
  inventario: {
    id: "inventario",
    name: "Calculadora de Inventário",
    description: "Calcule ITCMD por estado, custas cartoriais e honorários advocatícios do inventário judicial ou extrajudicial.",
    url: `${BASE_URL}/calculadora-inventario`,
    category: "familia",
    features: ["ITCMD por UF", "Custas", "Honorários", "Tipo Inventário"],
    faqs: [
      { question: "Qual a diferença entre inventário judicial e extrajudicial?", answer: "O inventário extrajudicial é feito em cartório, é mais rápido e barato, mas exige que todos os herdeiros sejam maiores, capazes e estejam de acordo. O judicial é obrigatório quando há menores, incapazes ou conflito entre herdeiros." },
      { question: "O que é ITCMD e quanto custa?", answer: "ITCMD é o imposto estadual sobre herança. A alíquota varia por estado, de 2% a 8% sobre o valor dos bens. Alguns estados têm alíquotas progressivas." },
      { question: "Qual o prazo para abrir inventário?", answer: "O inventário deve ser aberto em até 60 dias após o falecimento. Após esse prazo, pode haver multa sobre o ITCMD, que varia conforme o estado." }
    ]
  },
  aposentadoria: {
    id: "aposentadoria",
    name: "Calculadora de Aposentadoria INSS",
    // Título e descrição usados também pela página React (item 124 do SEO-LOOP, 29/12/2026).
    seoTitle: "Calculadora de Aposentadoria INSS: requisitos e valor",
    description: "Veja se você já pode se aposentar pelo INSS na regra da reforma de 2019 (62 anos para mulheres e 65 para homens) e estime o valor do benefício.",
    url: `${BASE_URL}/calculadora-aposentadoria`,
    category: "previdenciario",
    features: ["Idade Mínima", "Tempo Contribuição", "Valor Benefício", "Regras Pós-Reforma"],
    // Respostas conferidas no Planalto em 29/12/2026: Emenda Constitucional 103/2019, arts. 3º, 15 a 20 e 26;
    // Constituição Federal, art. 201, § 7º; Lei 8.213/1991, art. 33 (item 143 do SEO-LOOP).
    faqs: [
      { question: "Qual a idade mínima para aposentar?", answer: "Depois da reforma de 2019, a regra geral é 65 anos para homens e 62 para mulheres, com 15 anos de contribuição; o homem que se filiou ao INSS depois de 13/11/2019 precisa de 20 anos (Emenda Constitucional 103/2019, arts. 18 e 19). Trabalhadores rurais e quem trabalha em regime de economia familiar, como o produtor rural, o garimpeiro e o pescador artesanal, se aposentam por idade aos 60 anos, se homem, e aos 55, se mulher (Constituição Federal, art. 201, § 7º, II)." },
      { question: "Como é calculado o valor da aposentadoria?", answer: "Pela regra da reforma, o valor é 60% da média de todos os salários de contribuição desde julho de 1994, mais 2 pontos percentuais por ano de contribuição acima de 20 anos, para homens, ou acima de 15 anos, para mulheres (Emenda Constitucional 103/2019, art. 26, §§ 2º e 5º). Contribuições que baixam a média podem ser descartadas, desde que se mantenha o tempo mínimo exigido, mas o tempo descartado deixa de contar para qualquer fim, inclusive para os pontos a mais (art. 26, § 6º). O benefício não fica abaixo do salário mínimo nem acima do teto do INSS (Lei 8.213/1991, art. 33)." },
      { question: "Existe aposentadoria por tempo de contribuição?", answer: "Para quem se filiou ao INSS depois de 13/11/2019, não: a aposentadoria passou a exigir idade mínima. Quem já contribuía antes pode usar as regras de transição da Emenda Constitucional 103/2019: pontos, que somam idade e tempo de contribuição (art. 15); idade mínima que sobe 6 meses por ano (art. 16); pedágio de 50%, sem idade mínima, para quem em 13/11/2019 tinha mais de 28 anos de contribuição, se mulher, ou 33, se homem (art. 17); e pedágio de 100%, com 57 anos de idade, se mulher, ou 60, se homem (art. 20). Quem já tinha cumprido os requisitos até 13/11/2019 mantém o direito de se aposentar pela regra antiga (art. 3º)." }
    ]
  },
  "pensao-morte": {
    id: "pensao-morte",
    name: "Calculadora de Pensão por Morte",
    // Título e descrição usados também pela página React (item 124 do SEO-LOOP, 29/12/2026).
    seoTitle: `Calculadora de Pensão por Morte ${ANO_SALARIO_MINIMO}: valor do benefício`,
    // Mesma descrição na página React (item 122 do SEO-LOOP, 29/12/2026).
    description: "Calcule a pensão por morte do INSS pelas regras da reforma de 2019 (cota de 50% mais 10% por dependente) e veja quanto e por quanto tempo cada um recebe.",
    url: `${BASE_URL}/calculadora-pensao-morte`,
    category: "previdenciario",
    features: ["Valor Benefício", "Cota Dependentes", "Duração", "Pós-Reforma"],
    // Respostas conferidas no Planalto em 29/12/2026: Lei 8.213/1991, arts. 16, 33 e 77; Emenda Constitucional
    // 103/2019, art. 23; idades da Portaria ME 424/2020 lidas em gov.br (item 143 do SEO-LOOP).
    faqs: [
      { question: "Quem tem direito à pensão por morte?", answer: "Os dependentes do segurado falecido, em três classes (Lei 8.213/1991, art. 16): primeiro, o cônjuge, o companheiro ou a companheira e os filhos não emancipados menores de 21 anos, ou de qualquer idade se inválidos ou com deficiência intelectual, mental ou grave; depois, os pais; por último, os irmãos nas mesmas condições dos filhos. Havendo dependente de uma classe, os das classes seguintes não recebem (§ 1º). A dependência econômica da primeira classe é presumida; pais e irmãos precisam comprová-la (§ 4º)." },
      { question: "Qual o valor da pensão por morte?", answer: "É uma cota familiar de 50% da aposentadoria que o falecido recebia, ou da aposentadoria por incapacidade permanente a que teria direito na data do óbito, mais 10 pontos percentuais por dependente, até 100% (Emenda Constitucional 103/2019, art. 23). Havendo dependente inválido ou com deficiência intelectual, mental ou grave, a pensão é de 100% até o teto do INSS (art. 23, § 2º). Quando um dependente perde o direito, a cota dele não passa aos demais, e a pensão só continua em 100% se restarem cinco ou mais dependentes (art. 23, § 1º). O total não fica abaixo do salário mínimo (Lei 8.213/1991, art. 33)." },
      { question: "Por quanto tempo recebo pensão por morte?", answer: "Para o cônjuge ou companheiro, se o falecido tinha 18 contribuições mensais e o casamento ou a união durava pelo menos 2 anos, o prazo depende da idade na data do óbito: 3 anos (menos de 22), 6 anos (22 a 27), 10 anos (28 a 30), 15 anos (31 a 41), 20 anos (42 a 44) e vitalícia (45 ou mais), pela Portaria ME 424/2020, para óbitos desde 1º/1/2021 (Lei 8.213/1991, art. 77, § 2º, V, c, e § 2º-B). Sem as 18 contribuições ou os 2 anos, a pensão dura 4 meses, salvo morte por acidente de qualquer natureza ou por doença profissional ou do trabalho, em que vale a tabela por idade (§ 2º, V, b, e § 2º-A). Para filhos e irmãos, vai até os 21 anos, salvo invalidez ou deficiência intelectual, mental ou grave (§ 2º, II)." }
    ]
  },
  "auxilio-doenca": {
    id: "auxilio-doenca",
    name: "Calculadora de Auxílio-Doença",
    // Título e descrição usados também pela página React (item 124 do SEO-LOOP, 29/12/2026).
    seoTitle: `Calculadora de Auxílio-Doença ${ANO_SALARIO_MINIMO}: valor do benefício`,
    // Mesma descrição na página React (item 122 do SEO-LOOP, 29/12/2026).
    description: `Calcule o auxílio-doença (benefício por incapacidade temporária) do INSS, comum ou acidentário, com o piso (salário mínimo de ${ANO_SALARIO_MINIMO}) e o teto de ${ANO_TETO_INSS}.`,
    url: `${BASE_URL}/calculadora-auxilio-doenca`,
    category: "previdenciario",
    features: ["Valor 91%", "Carência", "Comum", "Acidentário"],
    // Respostas conferidas no Planalto em 29/12/2026: Lei 8.213/1991, arts. 25, 26, 29, 33, 61, 118 e 151;
    // Lei 8.036/1990, art. 15, § 5º; Emenda Constitucional 103/2019, art. 26 (item 143 do SEO-LOOP).
    faqs: [
      { question: "Qual o valor do auxílio-doença?", answer: "É 91% do salário de benefício, que é a média dos salários de contribuição desde julho de 1994 (Lei 8.213/1991, art. 61; Emenda Constitucional 103/2019, art. 26). Esse valor não pode passar da média dos últimos 12 salários de contribuição (Lei 8.213/1991, art. 29, § 10), nem ficar abaixo do salário mínimo ou acima do teto do INSS (art. 33)." },
      { question: "Qual a diferença entre auxílio-doença comum e acidentário?", answer: "O comum (código B31) é para doença ou acidente sem relação com o trabalho. O acidentário (B91) é para acidente do trabalho ou doença profissional ou do trabalho e não exige carência (Lei 8.213/1991, art. 26, II). Durante o afastamento por acidente do trabalho, a empresa continua depositando o FGTS (Lei 8.036/1990, art. 15, § 5º), e, quando o benefício acaba, o empregado tem garantia de emprego por pelo menos 12 meses (Lei 8.213/1991, art. 118)." },
      { question: "Preciso cumprir carência para auxílio-doença?", answer: "Em regra, sim: 12 contribuições mensais (Lei 8.213/1991, art. 25, I). Não há carência em acidente de qualquer natureza, em doença profissional ou do trabalho e quando o segurado, depois de se filiar ao INSS, passa a ter doença grave da lista oficial, como câncer (neoplasia maligna), tuberculose ativa, hanseníase, cardiopatia grave, doença de Parkinson, esclerose múltipla, nefropatia grave ou aids (arts. 26, II, e 151)." }
    ]
  },
  "bpc-loas": {
    id: "bpc-loas",
    name: "Calculadora BPC/LOAS",
    // Título e descrição usados também pela página React (item 124 do SEO-LOOP, 29/12/2026).
    seoTitle: `Calculadora BPC/LOAS ${ANO_SALARIO_MINIMO}: veja se você tem direito`,
    description: "Veja se você ou seu familiar idoso ou com deficiência tem direito ao BPC/LOAS de 1 salário mínimo, pela renda por pessoa da família.",
    url: `${BASE_URL}/calculadora-bpc-loas`,
    category: "previdenciario",
    features: ["Renda Per Capita", "Idoso 65+", "Deficiência", "Documentos"],
    // Respostas conferidas no Planalto em 29/12/2026: Lei 8.742/1993, arts. 20 e 21; Decreto 6.214/2007,
    // arts. 22 e 23 (item 143 do SEO-LOOP).
    faqs: [
      { question: "Quem tem direito ao BPC/LOAS?", answer: "Idosos com 65 anos ou mais e pessoas com deficiência de qualquer idade, com impedimento de longo prazo, de pelo menos 2 anos, cuja família tenha renda mensal por pessoa igual ou inferior a 1/4 do salário mínimo (Lei 8.742/1993, art. 20, caput e §§ 2º, 3º e 10). Para essa conta, a família é quem mora na mesma casa: o requerente, o cônjuge ou companheiro, os pais (na falta de um deles, a madrasta ou o padrasto), os irmãos solteiros, os filhos e enteados solteiros e os menores tutelados (§ 1º). A lei permite usar outras provas da situação de miséria e vulnerabilidade (§ 11), e é preciso ter CPF e inscrição no Cadastro Único (§ 12)." },
      { question: "Qual o valor do BPC/LOAS?", answer: `Sempre 1 salário mínimo por mês (Lei 8.742/1993, art. 20). Em ${ANO_SALARIO_MINIMO}, isso equivale a ${brl(SALARIO_MINIMO)}. O BPC não tem 13º salário (Decreto 6.214/2007, art. 22).` },
      { question: "Preciso ter contribuído ao INSS para receber BPC?", answer: "Não. O BPC é um benefício da assistência social, não da Previdência, e não exige contribuição (Lei 8.742/1993, art. 20). Por isso não deixa pensão por morte, mas o valor que ficou sem receber em vida é pago aos herdeiros (Decreto 6.214/2007, art. 23). Também não pode ser somado a outro benefício da seguridade social, salvo assistência médica, pensão especial de natureza indenizatória e programas de transferência de renda (Lei 8.742/1993, art. 20, § 4º), e é revisto a cada 2 anos (art. 21)." }
    ]
  },
  "danos-morais": {
    id: "danos-morais",
    name: "Calculadora de Danos Morais",
    description: "Estime o valor da indenização por danos morais baseado em jurisprudência dos tribunais brasileiros.",
    url: `${BASE_URL}/calculadora-danos-morais`,
    category: "civil",
    features: ["Negativação Indevida", "Ofensa à Honra", "Discriminação", "Acidentes"],
    faqs: [
      { question: "Quanto vale uma indenização por danos morais?", answer: "Não existe tabela: o valor é fixado pelo juiz em cada caso, conforme a gravidade do fato, as provas e as consequências para a pessoa. A calculadora dá só uma estimativa." },
      { question: "Como comprovar danos morais?", answer: "Você pode comprovar com documentos (print de mensagens, carta de cobrança indevida), testemunhas, laudos médicos (para abalo psicológico) e qualquer prova do fato e suas consequências." },
      { question: "Qual o prazo para entrar com ação de danos morais?", answer: "O prazo prescricional é geralmente de 3 anos a partir do conhecimento do dano. Para relações de consumo, são 5 anos." }
    ]
  },
  "atualizacao-divida": {
    id: "atualizacao-divida",
    name: "Calculadora de Atualização de Dívida",
    // Título e descrição usados também pela página React (item 128 do SEO-LOOP, 29/12/2026).
    seoTitle: "Calculadora de Atualização de Dívida: correção e juros",
    description: "Atualize uma dívida em atraso com correção monetária (INPC, IPCA, IGP-M ou SELIC), juros de mora e multa, e veja o valor total aproximado.",
    url: `${BASE_URL}/calculadora-atualizacao-divida`,
    category: "civil",
    features: ["INPC/IPCA", "IGP-M/SELIC", "Juros de mora", "Multa 2%"],
    // Respostas conferidas no Planalto em 29/12/2026: índice e juros pela Lei 14.905/2024 (item 131 do SEO-LOOP);
    // multa pelo Código de Defesa do Consumidor, art. 52, § 1º, e Código Civil, arts. 412 e 413 (item 135).
    faqs: [
      { question: "Qual índice usar para corrigir uma dívida?", answer: "Vale o índice escrito no contrato. Se o contrato não fixar índice e não houver lei específica para aquele tipo de dívida, o Código Civil manda usar o IPCA (art. 389, parágrafo único, na redação da Lei 14.905/2024). Contratos de aluguel costumam trazer o índice de reajuste escrito, como o IGP-M ou o IPCA." },
      { question: "Quais juros de mora se aplicam a uma dívida?", answer: "Vale a taxa combinada no contrato. Se não houver taxa combinada, os juros seguem a taxa legal do Código Civil, que é a Selic menos o IPCA e fica em zero se der negativa (art. 406, na redação da Lei 14.905/2024); o Banco Central oferece um simulador público dessa taxa. A taxa combinada precisa respeitar a Lei de Usura (Decreto 22.626/1933), que não vale para bancos e outras instituições autorizadas pelo Banco Central, contratos entre empresas e títulos de crédito (Lei 14.905/2024, art. 3º)." },
      { question: "A multa pode ser maior que 2%?", answer: "Nas compras e serviços a prazo ou financiados para o consumidor, a multa de mora não pode passar de 2% da prestação (Código de Defesa do Consumidor, art. 52, § 1º). Fora dessas situações, vale a multa combinada no contrato, que não pode passar do valor da própria obrigação e deve ser reduzida pelo juiz se for claramente excessiva (Código Civil, arts. 412 e 413)." }
    ]
  },
  "aluguel-atrasado": {
    id: "aluguel-atrasado",
    name: "Calculadora de Aluguel Atrasado",
    // Título e descrição usados também pela página React (item 128 do SEO-LOOP, 29/12/2026).
    seoTitle: "Calculadora de Aluguel Atrasado: multa, juros e correção",
    description: "Calcule o débito de aluguel atrasado com a multa do contrato, juros de mora, correção monetária e o IPTU e o condomínio que ficaram sem pagar.",
    url: `${BASE_URL}/calculadora-aluguel-atrasado`,
    category: "civil",
    features: ["Aluguéis", "Multa 10%", "IPTU/Condomínio", "Correção IGP-M"],
    // Respostas conferidas no Planalto em 29/12/2026: juros pela Lei 14.905/2024 (item 131 do SEO-LOOP); multa pelo
    // Código Civil, art. 413, e despejo pela Lei 8.245/1991, art. 62, II e parágrafo único (item 135).
    faqs: [
      { question: "Qual a multa por atraso no aluguel?", answer: "É a que estiver escrita no contrato de locação. Muitos contratos usam 10% do aluguel em atraso, e é isso que a calculadora supõe quando o campo da multa fica em branco. Multa claramente excessiva deve ser reduzida pelo juiz (Código Civil, art. 413)." },
      { question: "O proprietário pode cobrar juros sobre aluguel atrasado?", answer: "Sim. Vale a taxa de juros escrita no contrato de locação. Se o contrato não fixar a taxa, os juros de mora seguem a taxa legal do Código Civil, que é a Selic menos o IPCA (art. 406, na redação da Lei 14.905/2024). A taxa combinada precisa respeitar a Lei de Usura (Decreto 22.626/1933), salvo nos casos que a Lei 14.905/2024 exclui, como contratos entre empresas." },
      { question: "Posso ser despejado por falta de pagamento?", answer: "Sim. O proprietário pode entrar com ação de despejo por falta de pagamento. O inquilino ou o fiador pode evitar o despejo pagando, em 15 dias contados da citação, o débito atualizado, com os aluguéis que vencerem até o pagamento, a multa, os juros, as custas e os honorários do advogado do locador (Lei 8.245/1991, art. 62, II). Essa saída não vale se o inquilino já a usou nos 24 meses anteriores à ação (art. 62, parágrafo único)." }
    ]
  },
  dpvat: {
    id: "dpvat",
    name: "Calculadora DPVAT/SPVAT",
    description: "Calcule a indenização do seguro DPVAT/SPVAT por acidente de trânsito: morte, invalidez permanente ou despesas médicas.",
    url: `${BASE_URL}/calculadora-dpvat`,
    category: "civil",
    features: ["Morte R$ 13.500", "Invalidez até R$ 13.500", "Despesas Médicas até R$ 2.700", "Documentos"],
    faqs: [
      { question: "Quem tem direito ao DPVAT?", answer: "Todas as vítimas de acidentes de trânsito têm direito ao DPVAT, independentemente de culpa. Isso inclui motoristas, passageiros, pedestres, ciclistas e motociclistas." },
      { question: "Quais os valores do DPVAT?", answer: "Os valores são: R$ 13.500 por morte; até R$ 13.500 por invalidez permanente (conforme grau); até R$ 2.700 para reembolso de despesas médicas." },
      { question: "Qual o prazo para pedir o DPVAT?", answer: "O prazo é de 3 anos a partir da data do acidente. Para invalidez, conta-se da data da ciência da invalidez. A Seguradora Líder tem 30 dias para pagar após apresentação dos documentos." }
    ]
  }
};

// Generate WebApplication JSON-LD schema
/**
 * Título da página (<title>) de uma calculadora, o mesmo na página React e no HTML pronto
 * (scripts/vite-plugin-static-seo.ts): o seoTitle, se houver, senão o nome com a marca, e só " | Riccio" quando a
 * marca inteira passaria de 60 caracteres (item 123 do SEO-LOOP, 29/12/2026).
 */
export function tituloDaCalculadora(s: CalculatorSchemaData): string {
  if (s.seoTitle) return s.seoTitle;
  const completo = `${s.name} | Riccio Advocacia`;
  return completo.length > 60 ? `${s.name} | Riccio` : completo;
}

export function getWebApplicationSchema(calculatorId: string) {
  const data = calculatorSchemas[calculatorId];
  if (!data) return null;

  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": data.name,
    "description": data.description,
    "url": data.url,
    "applicationCategory": "FinanceApplication",
    "operatingSystem": "Web Browser",
    "browserRequirements": "Requires JavaScript",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "BRL"
    },
    "featureList": data.features,
    "provider": {
      "@type": "Organization",
      "name": "Riccio Advocacia",
      "url": BASE_URL
    }
  };
}

// Generate FAQPage JSON-LD schema
export function getFAQPageSchema(calculatorId: string) {
  const data = calculatorSchemas[calculatorId];
  if (!data || !data.faqs.length) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": data.faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

// Generate combined schemas for a calculator page
export function getCalculatorSchemas(calculatorId: string) {
  const webApp = getWebApplicationSchema(calculatorId);
  const faq = getFAQPageSchema(calculatorId);
  
  if (!webApp) return null;
  
  return {
    webApplication: webApp,
    faqPage: faq
  };
}

// Generate ItemList schema for the main calculators page
export function getCalculatorListSchema() {
  const items = Object.values(calculatorSchemas).map((calc, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": calc.name,
    "url": calc.url
  }));

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Calculadoras Jurídicas",
    "description": "Lista completa de calculadoras jurídicas para cálculos trabalhistas, previdenciários, familiares e cíveis.",
    "numberOfItems": items.length,
    "itemListElement": items
  };
}

// Generate BreadcrumbList schema
export function getBreadcrumbSchema(calculatorId: string) {
  const data = calculatorSchemas[calculatorId];
  if (!data) return null;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Início",
        "item": BASE_URL
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Calculadoras",
        "item": `${BASE_URL}/calculadoras`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": data.name,
        "item": data.url
      }
    ]
  };
}
