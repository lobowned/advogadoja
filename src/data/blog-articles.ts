// Auto-generated blog articles based on legal actions
import { articleExpansions } from "./article-expansions";
import { newArticles2026 } from "./blog-articles-new";
import { consorcioArticles } from "./blog-articles-consorcio";
import { pautaArticles } from "./blog-articles-pauta";
import { pauta2Articles } from "./blog-articles-pauta2";
import { pauta3Articles } from "./blog-articles-pauta3";
import { precatorioArticles } from "./blog-articles-precatorio";
export interface BlogArticle {
  id: string;
  nicheId: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroImage?: string;
  excerpt: string;
  content: {
    intro: string;
    whatIs: string;
    whenYouHaveRight: string[];
    documents: string[];
    deadlines: string;
    faq: { question: string; answer: string }[];
    /** Seções extras (artigos consolidados): título + parágrafos e, se houver, uma tabela depois dos parágrafos. */
    sections?: { title: string; paragraphs: string[]; tabela?: { colunas: string[]; linhas: string[][] } }[];
    /** Títulos próprios das três partes fixas, para artigos em que os padrões não combinam (ex.: o de 2027). */
    titulos?: { quando?: string; documentos?: string; prazos?: string };
  };
  relatedActions: string[];
  /** Artigos mostrados primeiro em "Artigos relacionados", mesmo de outra área ("área/endereço", ex.: "trabalhista/licenca-paternidade"). */
  relacionadosFixos?: string[];
  /** Perguntas (endereço depois de /perguntas/) mostradas primeiro em "Perguntas relacionadas", de qualquer área. */
  perguntasFixas?: string[];
  /** Mostra só as perguntasFixas, sem completar com as da área (ex.: artigo novo durante a aposta das 27 perguntas, até 15/01/2027). */
  perguntasSoFixas?: boolean;
  /** Não entra nos relacionados automáticos de outros artigos e das perguntas, só onde for escolhido à mão: artigo novo
   * enquanto há aposta aberta, para as páginas das apostas não mudarem (item 182; tirar no veredito de 15/01/2027, item 174). */
  foraDasSugestoes?: boolean;
  updatedAt: string;
}

import { niches, getNicheInfo, type NicheInfo } from "./article-niches";
export { niches, getNicheInfo };
export type { NicheInfo };

export const blogArticles: BlogArticle[] = [
  // TRABALHISTA
  // Reescrito em 29/12/2026 (item 204 do SEO-LOOP), juntando a expansão de novembro (que saiu de
  // article-expansions/trabalhista.ts). Saiu o "Não" seco sobre demissão durante as férias: a CLT não traz essa
  // proibição. A quitação do termo de rescisão passou a ser explicada pelo art. 477, § 2º, da CLT, e não pela
  // Súmula 330 do TST, que fala da assistência sindical. Título, palavras-chave e resumo ficaram iguais de propósito:
  // escolhem os relacionados e as perguntas das outras páginas.
  // Conferidos em 29/12/2026 no Planalto: CLT, arts. 146, 147, 477 (caput e §§ 2º, 6º e 8º), 484-A, 487 (§§ 1º e 5º)
  // e 488; Lei 12.506/2011, art. 1º; Lei 8.036/1990, arts. 18, 20, I, 20-A, § 2º, 20-C, § 1º, e 20-D, § 7º;
  // Lei 7.998/1990, arts. 3º e 4º; Lei 4.090/1962, arts. 1º e 3º; Lei 9.029/1995, arts. 1º e 4º. No TST: Súmulas
  // 276 (reafirmada no IRR 227) e 443 (reafirmada no IRR 254). Antes, no mesmo dia: Constituição, art. 7º, XXIX, e
  // ADCT, art. 10, II, b; Lei 8.213/1991, art. 118.
  {
    id: 'demissao-sem-justa-causa',
    nicheId: 'trabalhista',
    slug: 'demissao-sem-justa-causa',
    title: 'Demissão sem Justa Causa: Conheça Todos os Seus Direitos',
    metaTitle: "Demissão sem justa causa: verbas, FGTS e seguro-desemprego",
    metaDescription:
      "Demitido sem justa causa? Veja as verbas da rescisão, o prazo de 10 dias para o pagamento, a multa de 40% do FGTS, o aviso prévio e o seguro-desemprego.",
    keywords: ['demissão sem justa causa', 'verbas rescisórias', 'direitos trabalhistas', 'FGTS', 'seguro desemprego', 'multa 40%'],
    excerpt: 'Entenda quais são todos os seus direitos ao ser demitido sem justa causa, incluindo FGTS, multa de 40%, aviso prévio e seguro-desemprego.',
    content: {
      intro:
        "Em resumo: na demissão sem justa causa, o empregado recebe o saldo de salário, o aviso prévio (de 30 a 90 dias, trabalhado ou indenizado), as férias vencidas e proporcionais com o adicional de um terço, o 13º salário proporcional e a multa de 40% sobre os depósitos do FGTS, e pode sacar o saldo do FGTS se não tiver aderido ao saque-aniversário. A empresa tem 10 dias, contados do fim do contrato, para pagar a rescisão; se atrasar, deve ao empregado uma multa de um salário (CLT, art. 477, §§ 6º e 8º). Quem cumpre o tempo mínimo de trabalho pode pedir o seguro-desemprego (Lei 7.998/1990, art. 3º).",
      whatIs:
        "É o fim do contrato por decisão da empresa, sem que o empregado tenha cometido falta grave. A empresa não precisa dizer o motivo, mas paga a rescisão completa, deposita a multa de 40% do FGTS e comunica a dispensa aos órgãos competentes, o que permite ao trabalhador sacar o FGTS e pedir o seguro-desemprego. É diferente do pedido de demissão, em que a iniciativa é do empregado, e do acordo do art. 484-A da CLT, em que parte das verbas é paga pela metade.",
      whenYouHaveRight: [
        "Saldo de salário dos dias trabalhados no mês da saída",
        "Aviso prévio de 30 dias, mais 3 dias por ano de serviço na mesma empresa, até 90 dias (Lei 12.506/2011)",
        "Férias vencidas e proporcionais, com o adicional de um terço (CLT, arts. 146 e 147)",
        "13º salário proporcional: um doze avos por mês trabalhado no ano, contando como mês a fração de 15 dias ou mais (Lei 4.090/1962, arts. 1º e 3º)",
        "Multa de 40% sobre todos os depósitos do FGTS feitos durante o contrato, com correção e juros (Lei 8.036/1990, art. 18, § 1º)",
        "Saque do saldo do FGTS, para quem está no saque-rescisão (Lei 8.036/1990, art. 20, I)",
        "Seguro-desemprego, se cumprido o tempo mínimo de trabalho (Lei 7.998/1990, art. 3º)",
      ],
      documents: [
        "Carteira de trabalho",
        "Aviso prévio por escrito, com a data e a forma (trabalhado ou indenizado)",
        "Termo de rescisão do contrato de trabalho (TRCT)",
        "Extrato do FGTS, pelo aplicativo oficial",
        "Últimos holerites e comprovantes de horas extras, adicionais e comissões",
        "Comprovante do pagamento da rescisão",
      ],
      deadlines:
        "A empresa tem 10 dias, contados do fim do contrato, para pagar os valores da rescisão e entregar os documentos que comprovam a comunicação da dispensa aos órgãos competentes (CLT, art. 477, § 6º). Se atrasar, deve ao empregado uma multa no valor de um salário, salvo se o próprio trabalhador deu causa ao atraso (art. 477, § 8º). Para cobrar diferenças na Justiça do Trabalho, o prazo é de 2 anos depois do fim do contrato, e a cobrança alcança os últimos 5 anos (Constituição Federal, art. 7º, XXIX).",
      faq: [
        {
          question: "Quais verbas recebo na demissão sem justa causa?",
          answer:
            "Saldo de salário, aviso prévio trabalhado ou indenizado, férias vencidas e proporcionais com um terço, 13º salário proporcional e a multa de 40% sobre os depósitos do FGTS. Além disso, a empresa deve depositar o FGTS do mês da rescisão e do mês anterior, se ainda não tiver depositado (Lei 8.036/1990, art. 18). Com a dispensa, o trabalhador pode sacar o saldo do FGTS, salvo se estiver no saque-aniversário, e pedir o seguro-desemprego, se cumprir o tempo mínimo de trabalho.",
        },
        {
          question: "Qual é o prazo para a empresa pagar a rescisão?",
          answer:
            "Até 10 dias contados do fim do contrato (CLT, art. 477, § 6º). No aviso trabalhado, o contrato termina no último dia do aviso. Se a empresa atrasar, deve uma multa a favor do empregado no valor de um salário, salvo se o atraso foi causado pelo próprio trabalhador (art. 477, § 8º).",
        },
        {
          question: "Quantos dias de aviso prévio eu tenho?",
          answer:
            "São 30 dias para quem tem até um ano na empresa, com mais 3 dias por ano de serviço, até o total de 90 dias (Lei 12.506/2011). O aviso indenizado conta como tempo de serviço (CLT, art. 487, § 1º), o que pode aumentar o 13º e as férias proporcionais, e as horas extras habituais entram no valor do aviso indenizado (art. 487, § 5º).",
        },
        {
          question: "Consegui outro emprego durante o aviso. Perco os dias que faltam?",
          answer:
            "O aviso prévio não pode ser renunciado pelo empregado. Se você pedir para sair antes, a empresa continua obrigada a pagar os dias restantes, salvo se você comprovar que conseguiu um novo emprego (Súmula 276 do TST, reafirmada pelo Tribunal Superior do Trabalho em 2025).",
        },
        {
          question: "Estou no saque-aniversário. O que recebo do FGTS?",
          answer:
            "A multa de 40% é depositada e pode ser sacada normalmente (Lei 8.036/1990, art. 20-D, § 7º). O saldo da conta não é liberado na demissão para quem está no saque-aniversário (art. 20-A, § 2º, II). A volta para o saque-rescisão pode ser pedida, mas só vale a partir do primeiro dia do 25º mês depois do pedido, e só se os saques anuais não estiverem dados em garantia de empréstimo (art. 20-C, § 1º, I).",
        },
        {
          question: "Tenho direito ao seguro-desemprego?",
          answer:
            "Tem quem foi dispensado sem justa causa e recebeu salários em pelo menos 12 dos últimos 18 meses, no primeiro pedido; em pelo menos 9 dos últimos 12 meses, no segundo; e em cada um dos 6 meses anteriores à dispensa, nos demais. Também é preciso não ter renda própria suficiente para o sustento e não estar recebendo benefício contínuo do INSS, salvo o auxílio-acidente (Lei 7.998/1990, art. 3º). São de 3 a 5 parcelas, conforme o tempo trabalhado nos 36 meses antes da dispensa e o número de pedidos já feitos (art. 4º).",
        },
        {
          question: "Qual a diferença entre ser demitido e fazer acordo com a empresa?",
          answer:
            "No acordo do art. 484-A da CLT, o aviso prévio indenizado e a multa do FGTS são pagos pela metade (20% em vez de 40%), o saque do FGTS fica limitado a 80% do saldo e não há seguro-desemprego. No pedido de demissão, não há multa do FGTS, saque do saldo nem seguro-desemprego. Por isso, aceitar acordo ou assinar pedido de demissão quando a empresa é que queria dispensar reduz o que o trabalhador recebe.",
        },
        {
          question: "Assinei o termo de rescisão. Ainda posso cobrar diferenças?",
          answer:
            "Sim. A quitação do termo só vale para as parcelas que estão discriminadas nele, com o valor de cada uma (CLT, art. 477, § 2º). Horas extras, adicionais ou depósitos de FGTS que ficaram de fora podem ser cobrados na Justiça do Trabalho em até 2 anos depois do fim do contrato, alcançando os últimos 5 anos (Constituição Federal, art. 7º, XXIX).",
        },
        {
          question: "Fui demitido logo depois de contar que tenho uma doença grave. E agora?",
          answer:
            "O Tribunal Superior do Trabalho presume discriminatória a dispensa de quem tem o vírus HIV ou outra doença grave que cause estigma ou preconceito, e garante a reintegração (Súmula 443, reafirmada em 2025). A Lei 9.029/1995 proíbe práticas discriminatórias na manutenção do emprego e, na dispensa discriminatória, permite escolher entre a volta ao emprego com o pagamento do período de afastamento e o recebimento em dobro da remuneração desse período, além da reparação por dano moral (arts. 1º e 4º).",
        },
        {
          question: "Eu tinha estabilidade. A empresa podia me demitir?",
          answer:
            "Sem justa causa, não durante a estabilidade. A gestante tem estabilidade da confirmação da gravidez até cinco meses depois do parto (Constituição Federal, ADCT, art. 10, II, b), e quem sofreu acidente do trabalho tem a manutenção do contrato por no mínimo 12 meses depois do fim do auxílio-doença acidentário (Lei 8.213/1991, art. 118). Nesses casos, a dispensa pode ser questionada, com pedido de volta ao emprego ou de indenização do período, conforme o caso.",
        },
      ],
      sections: [
        {
          title: "O que fazer nos primeiros dias depois da demissão",
          paragraphs: [
            "Peça o aviso por escrito, com a data e a forma do aviso prévio: trabalhado ou indenizado. É essa data que define quando o contrato termina e quando começa a contar o prazo de 10 dias para o pagamento.",
            "Baixe o extrato do FGTS pelo aplicativo oficial e confira se todos os meses foram depositados, porque a multa de 40% é calculada sobre todos os depósitos do contrato. Guarde também os últimos holerites: eles mostram horas extras, adicionais e comissões que entram no cálculo.",
            "Leia o termo de rescisão (TRCT) antes de assinar. Assinar não impede cobrar depois o que ficou de fora, porque a quitação vale só para as parcelas discriminadas no documento (CLT, art. 477, § 2º).",
          ],
        },
        {
          title: "Aviso prévio: trabalhado ou indenizado",
          paragraphs: [
            "No aviso trabalhado, a jornada é reduzida em 2 horas por dia, sem desconto no salário. O empregado pode trocar essa redução por 7 dias corridos de folga, no caso de quem recebe por mês ou por quinzena ou tem mais de um ano na empresa (CLT, art. 488). A folga existe para a procura de outro emprego.",
            "No aviso indenizado, a empresa paga os dias do aviso sem que o empregado trabalhe, e esse período conta como tempo de serviço (CLT, art. 487, § 1º). Na prática, a data de saída fica projetada para o fim do aviso, o que pode aumentar o 13º e as férias proporcionais.",
          ],
        },
        {
          title: "FGTS: multa de 40%, saque e saque-aniversário",
          paragraphs: [
            "Na dispensa sem justa causa, a empresa deposita na conta do FGTS 40% de todos os depósitos feitos durante o contrato, com correção e juros, e também os depósitos do mês da rescisão e do mês anterior que ainda faltarem (Lei 8.036/1990, art. 18). Com a dispensa, o saldo pode ser sacado (art. 20, I).",
            "Quem aderiu ao saque-aniversário recebe a multa de 40%, mas o saldo da conta não é liberado na demissão (Lei 8.036/1990, arts. 20-A, § 2º, II, e 20-D, § 7º). A volta ao saque-rescisão pode ser pedida, mas só passa a valer no primeiro dia do 25º mês depois do pedido, e só se os saques anuais não estiverem dados em garantia de empréstimo (art. 20-C, § 1º, I). Vale conferir a modalidade no aplicativo do FGTS antes de contar com o saque.",
          ],
        },
        {
          title: "Quando a dispensa pode ser questionada",
          paragraphs: [
            "Quando o empregado tinha estabilidade, como a gestante e quem voltou de afastamento por acidente do trabalho, a demissão sem justa causa pode ser anulada ou convertida em indenização do período. Quem está nessa situação deve ter cuidado antes de assinar acordo.",
            "A dispensa logo depois de o empregado revelar uma doença grave que cause estigma ou preconceito é presumida discriminatória pelo Tribunal Superior do Trabalho (Súmula 443). Nesse caso, cabe à empresa mostrar que teve outro motivo, e a Lei 9.029/1995 permite pedir a volta ao emprego ou a remuneração do período em dobro, além do dano moral.",
          ],
        },
        {
          title: "Erros que reduzem a rescisão",
          paragraphs: [
            "O primeiro é não conferir a base de cálculo. Horas extras habituais, adicional noturno, insalubridade e comissões devem refletir nas férias, no 13º, no aviso prévio e no FGTS. Quando a empresa calcula só sobre o salário-base, a rescisão sai menor.",
            "O segundo é aceitar pedido de demissão ou acordo quando a iniciativa foi da empresa, porque essas formas pagam menos e podem tirar o seguro-desemprego. O terceiro é deixar passar os 2 anos depois do fim do contrato: depois desse prazo, não dá mais para cobrar na Justiça do Trabalho.",
          ],
        },
        {
          title: "Quando vale pedir uma análise",
          paragraphs: [
            "Vale conferir o caso quando a rescisão não for paga em 10 dias, quando o extrato do FGTS tiver meses sem depósito, quando havia horas extras sem pagamento, quando havia estabilidade ou quando a empresa propõe um acordo e não está claro do que você está abrindo mão. Leve a carteira de trabalho, o termo de rescisão, o extrato do FGTS e os holerites: com eles é possível refazer o cálculo e ver se há diferenças a cobrar. O resultado depende das provas de cada caso.",
          ],
        },
      ],
      titulos: { quando: "O que entra na rescisão", documentos: "Documentos para conferir a rescisão", prazos: "Prazos do pagamento e da cobrança" },
    },
    relatedActions: ['verbas-rescissorias', 'horas-extras'],
    relacionadosFixos: ['trabalhista/aviso-previo', 'trabalhista/pedido-demissao-vs-rescisao-acordo'],
    updatedAt: '2026-12-29',
  },
  // Reescrito em 29/12/2026 (item 205 do SEO-LOOP), juntando a expansão de novembro (que saiu de
  // article-expansions/trabalhista.ts). Corrigidos "O prazo para ação judicial é de 5 anos após a ciência do dano"
  // (a Constituição limita a 2 anos depois do fim do contrato) e "o próprio INSS" entre quem pode registrar a CAT
  // (a lei fala em qualquer autoridade pública). Saíram as frases de frequência sem fonte. Título, palavras-chave,
  // resumo e a lista fixada do item 197 ficaram iguais de propósito.
  // Conferidos em 29/12/2026 no Planalto: Lei 8.213/1991, arts. 19, 20, 21, 21-A, 22, 23, 26, II, 60 (caput e § 3º),
  // 86 e 118; Lei 8.036/1990, art. 15, § 5º; Constituição, art. 7º, XXVIII e XXIX; Código Civil, arts. 186, 927,
  // 949 e 950. No TST: Súmulas 378 e 396. No STF: Tema 932 (RE 828.040, tese fixada em 12/03/2020).
  {
    id: 'acidente-trabalho',
    nicheId: 'trabalhista',
    slug: 'acidente-trabalho',
    title: 'Acidente de Trabalho: Direitos e Como Proceder',
    metaTitle: "Acidente de trabalho: CAT, estabilidade e indenização",
    metaDescription:
      "Sofreu acidente de trabalho ou tem doença ocupacional? Veja como registrar a CAT, o benefício acidentário, a estabilidade de 12 meses e a indenização.",
    keywords: ['acidente de trabalho', 'CAT', 'estabilidade acidentária', 'auxílio-doença acidentário', 'indenização acidente trabalho', 'doença ocupacional'],
    excerpt: 'Conheça seus direitos após um acidente de trabalho: estabilidade de 12 meses, auxílio-doença acidentário, e como buscar indenização.',
    content: {
      intro:
        "Em resumo: acidente do trabalho é o que acontece pelo exercício do trabalho e provoca lesão ou perturbação funcional que cause a morte ou a perda ou redução da capacidade para o trabalho (Lei 8.213/1991, art. 19). A lei equipara a ele as doenças profissionais e do trabalho, o acidente de trajeto e o que ocorre nos intervalos de refeição e descanso (arts. 20 e 21). A empresa deve comunicar o acidente ao INSS pela CAT até o primeiro dia útil seguinte (art. 22). Com o auxílio-doença acidentário, o empregado tem a manutenção do contrato por no mínimo 12 meses depois do fim do benefício (art. 118), e a empresa continua depositando o FGTS durante o afastamento (Lei 8.036/1990, art. 15, § 5º).",
      whatIs:
        "É o acidente que acontece pelo exercício do trabalho a serviço da empresa ou do empregador doméstico e provoca lesão corporal ou perturbação funcional que cause a morte ou a perda ou redução, permanente ou temporária, da capacidade para o trabalho (Lei 8.213/1991, art. 19). Também contam como acidente do trabalho a doença profissional, própria de determinada atividade, e a doença do trabalho, adquirida pelas condições em que o trabalho é feito (art. 20). A lei não considera doença do trabalho a doença degenerativa, a inerente à idade e a que não produz incapacidade (art. 20, § 1º).",
      whenYouHaveRight: [
        "Acidente no exercício do trabalho que cause lesão ou perturbação funcional, com morte ou perda ou redução da capacidade para o trabalho (Lei 8.213/1991, art. 19)",
        "Doença profissional e doença do trabalho ligadas à atividade ou às condições em que ela é feita (art. 20)",
        "Acidente ligado ao trabalho que contribuiu para a lesão, mesmo sem ser a causa única (art. 21, I)",
        "Agressão, ato de colega ou de terceiro e desastres sofridos no local e no horário de trabalho (art. 21, II)",
        "Acidente fora do local e do horário de trabalho, cumprindo ordem da empresa ou em viagem a serviço (art. 21, IV, a a c)",
        "Acidente de trajeto entre a casa e o trabalho, qualquer que seja o meio de locomoção (art. 21, IV, d)",
        "Acidente nos intervalos de refeição ou descanso, no local de trabalho ou durante ele (art. 21, § 1º)",
      ],
      documents: [
        "CAT (Comunicação de Acidente de Trabalho)",
        "Atestados, laudos e exames com a descrição da lesão ou da doença",
        "Prontuário do atendimento médico",
        "Fotos do local e nomes de quem viu o acidente",
        "Comprovantes de gastos com tratamento e remédios",
        "Carta de concessão do benefício do INSS, que mostra se ele é acidentário ou comum",
      ],
      deadlines:
        "A empresa deve comunicar o acidente ao INSS até o primeiro dia útil seguinte e, em caso de morte, de imediato à autoridade competente (Lei 8.213/1991, art. 22). Se ela não comunicar, a CAT pode ser feita pelo próprio acidentado, pelos dependentes, pelo sindicato, pelo médico que atendeu ou por qualquer autoridade pública, sem esse prazo (art. 22, § 2º). Para pedir indenização da empresa na Justiça do Trabalho, o prazo é de 5 anos, limitado a 2 anos depois do fim do contrato (Constituição Federal, art. 7º, XXIX).",
      faq: [
        {
          question: "A empresa não quer emitir a CAT. O que fazer?",
          answer:
            "Se a empresa não comunicar o acidente, a CAT pode ser registrada pelo próprio acidentado, pelos dependentes, pelo sindicato, pelo médico que atendeu ou por qualquer autoridade pública, sem o prazo do primeiro dia útil (Lei 8.213/1991, art. 22, § 2º). O trabalhador pode fazer o registro pelo Meu INSS. Isso não livra a empresa da responsabilidade por não ter comunicado (art. 22, § 3º).",
        },
        {
          question: "Tenho estabilidade depois do acidente?",
          answer:
            "Quem recebeu o auxílio-doença acidentário tem a manutenção do contrato por no mínimo 12 meses depois do fim do benefício (Lei 8.213/1991, art. 118). Para o Tribunal Superior do Trabalho, isso exige afastamento de mais de 15 dias com o benefício acidentário, salvo se depois da demissão for constatada doença profissional ligada ao trabalho, e vale também no contrato por prazo determinado (Súmula 378, II e III).",
        },
        {
          question: "Fui demitido durante a estabilidade. O que fazer?",
          answer:
            "A dispensa sem justa causa nesse período pode ser questionada na Justiça do Trabalho, com pedido de volta ao emprego. Se o período de 12 meses já tiver terminado, o que se cobra são os salários do período entre a demissão e o fim da estabilidade (Súmula 396, I, do TST).",
        },
        {
          question: "Doença causada pelo trabalho também conta como acidente?",
          answer:
            "Sim. A doença profissional e a doença do trabalho são consideradas acidente do trabalho (Lei 8.213/1991, art. 20), com os mesmos direitos, inclusive a estabilidade. A perícia do INSS reconhece a natureza acidentária quando há nexo técnico epidemiológico entre a atividade e a doença, conforme o regulamento, e a empresa pode contestar (art. 21-A).",
        },
        {
          question: "Quem paga os primeiros dias de afastamento?",
          answer:
            "A empresa paga os primeiros 15 dias, e o INSS paga a partir do 16º (Lei 8.213/1991, art. 60, caput e § 3º). No benefício acidentário, não há carência (art. 26, II). Na perícia, leve a CAT e os documentos médicos, para que o benefício seja concedido como acidentário (espécie B91), e não como comum (B31).",
        },
        {
          question: "O INSS concedeu o benefício comum, e não o acidentário. E agora?",
          answer:
            "Dá para pedir a revisão ao INSS ou discutir a ligação com o trabalho na Justiça, com a CAT e os laudos. A diferença importa: no acidentário, a empresa deposita o FGTS durante o afastamento (Lei 8.036/1990, art. 15, § 5º) e há estabilidade de 12 meses depois do benefício (Lei 8.213/1991, art. 118).",
        },
        {
          question: "Fiquei com sequela. Tenho direito a algum benefício?",
          answer:
            "Se a sequela reduziu a capacidade para o trabalho que você fazia, cabe o auxílio-acidente: uma indenização mensal de 50% do salário de benefício, paga a partir do dia seguinte ao fim do auxílio-doença e até a aposentadoria (Lei 8.213/1991, art. 86, caput e §§ 1º e 2º). Ele pode ser recebido junto com o salário, mas não com aposentadoria (art. 86, §§ 2º e 3º).",
        },
        {
          question: "Posso pedir indenização da empresa?",
          answer:
            "Sim, quando a empresa teve dolo ou culpa, por exemplo ao não fornecer equipamento de proteção ou treinamento (Constituição Federal, art. 7º, XXVIII). Em atividades que expõem o trabalhador a risco especial, o Supremo Tribunal Federal admite a responsabilidade da empresa mesmo sem culpa (Tema 932). A indenização pode cobrir despesas de tratamento, lucros cessantes, pensão pela perda da capacidade de trabalho (Código Civil, arts. 949 e 950), dano moral e dano estético.",
        },
        {
          question: "Acidente no caminho para o trabalho conta?",
          answer:
            "Para o INSS, sim: o acidente no percurso entre a casa e o trabalho, qualquer que seja o meio de locomoção, é equiparado ao acidente do trabalho (Lei 8.213/1991, art. 21, IV, d). Já a indenização paga pela empresa depende de culpa dela ou de atividade de risco e precisa ser analisada caso a caso.",
        },
        {
          question: "Quanto tempo tenho para pedir indenização?",
          answer:
            "O prazo é de 5 anos, limitado a 2 anos depois do fim do contrato (Constituição Federal, art. 7º, XXIX). Em doença ocupacional, o momento em que a contagem começa pode ser discutido, por isso convém não deixar para depois.",
        },
      ],
      sections: [
        {
          title: "O que fazer logo depois do acidente",
          paragraphs: [
            "Primeiro, cuide da saúde. Procure atendimento médico e diga ao profissional que a lesão aconteceu no trabalho ou no trajeto, para que isso conste do prontuário e do atestado.",
            "Depois, avise a empresa por escrito, por e-mail ou mensagem, e peça a emissão da CAT. Se ela se recusar, você mesmo pode registrar pelo Meu INSS (Lei 8.213/1991, art. 22, § 2º). Tire fotos do local, anote o nome de quem viu e guarde cópias de todos os exames.",
          ],
        },
        {
          title: "Benefício acidentário ou comum: o que muda",
          paragraphs: [
            "Os primeiros 15 dias de afastamento são pagos pela empresa, e a partir do 16º o pagamento é do INSS. Se o benefício sair como acidentário (B91), a empresa continua depositando o FGTS durante o afastamento (Lei 8.036/1990, art. 15, § 5º), o empregado tem a manutenção do contrato por no mínimo 12 meses depois do fim do benefício (Lei 8.213/1991, art. 118) e não se exige carência (art. 26, II). No benefício comum (B31), não há esse depósito do FGTS nem essa estabilidade.",
            "Se o INSS concedeu o benefício comum, mas a doença ou lesão tem ligação com o trabalho, é possível pedir a revisão. A Súmula 378 do TST também admite a estabilidade quando a doença profissional só é constatada depois da demissão, desde que fique provada a ligação com o trabalho.",
          ],
        },
        {
          title: "Exemplos de doença ocupacional",
          paragraphs: [
            "Tendinite e LER em quem faz movimentos repetitivos, como digitadores, operadores de caixa e trabalhadores de linha de produção; problemas de coluna em quem carrega peso; perda auditiva em ambientes com muito ruído; doenças de pele ou respiratórias por contato com produtos químicos.",
            "Também podem entrar transtornos mentais ligados ao trabalho, como depressão e esgotamento profissional, quando causados por pressão excessiva, metas abusivas ou assédio. Nesses casos, laudos de psiquiatra ou psicólogo e a descrição da rotina de trabalho são provas importantes. Na doença, a data do acidente é a do início da incapacidade, a da segregação compulsória ou a do diagnóstico, a que vier primeiro (Lei 8.213/1991, art. 23).",
          ],
        },
        {
          title: "Sequela e auxílio-acidente",
          paragraphs: [
            "Quando a lesão se consolida e deixa sequela que reduz a capacidade para o trabalho habitual, o INSS deve conceder o auxílio-acidente, de 50% do salário de benefício, a partir do dia seguinte ao fim do auxílio-doença (Lei 8.213/1991, art. 86). Ele é uma indenização: pode ser recebido junto com o salário e vai até a aposentadoria. Na perda auditiva, é preciso provar a ligação com o trabalho e a redução da capacidade (art. 86, § 4º).",
          ],
        },
        {
          title: "Indenização: como ela é avaliada",
          paragraphs: [
            "A indenização pode ter três partes. O dano material cobre gastos com tratamento, lucros cessantes e a perda da capacidade de trabalhar, que pode virar uma pensão mensal ou ser paga de uma só vez, se o trabalhador preferir (Código Civil, arts. 949 e 950). O dano moral compensa a dor e o sofrimento. O dano estético cobre cicatrizes, amputações e deformidades.",
            "Em regra, é preciso mostrar que a empresa teve culpa, por exemplo por não fornecer equipamento de proteção ou treinamento (Constituição Federal, art. 7º, XXVIII; Código Civil, art. 186). Em atividades com exposição habitual a risco especial, o Supremo Tribunal Federal admite a responsabilidade da empresa mesmo sem culpa (Tema 932, com base no art. 927, parágrafo único, do Código Civil). Não há valor fixo: o juiz considera a gravidade da lesão, as consequências e as circunstâncias do caso.",
          ],
        },
        {
          title: "Quando vale pedir uma análise",
          paragraphs: [
            "Vale conferir o caso quando a empresa negar a CAT, quando o INSS não reconhecer a ligação com o trabalho, quando houver sequela permanente ou quando a demissão vier nos 12 meses depois do fim do benefício. Evite assinar documentos de demissão ou de acordo durante a estabilidade sem entender do que está abrindo mão, e procure orientação se o INSS der alta sem que você tenha condições de voltar ao trabalho. Quanto antes os documentos forem organizados, mais fácil fica mostrar o que aconteceu.",
          ],
        },
      ],
      titulos: { quando: "O que conta como acidente do trabalho", documentos: "Documentos que ajudam a provar", prazos: "Prazos da CAT e da indenização" },
    },
    relatedActions: ['demissao-sem-justa-causa', 'assedio-moral'],
    // Item 197 (29/12/2026): o artigo de burnout em 1º; a página da aposta de 29/12 (trabalhei-sem-carteira) continua em 3º,
    // como na lista automática de hoje (veredito em 05/01/2027); sai horas extras, que segue com links de muitas outras páginas.
    relacionadosFixos: ['trabalhista/burnout-no-trabalho-direitos', 'trabalhista/home-office-teletrabalho-direitos', 'trabalhista/trabalhei-sem-carteira-assinada-como-provar', 'trabalhista/estabilidade-provisoria-emprego'],
    updatedAt: '2026-12-29',
  },
  {
    id: 'horas-extras',
    nicheId: 'trabalhista',
    slug: 'horas-extras',
    title: 'Horas Extras Não Pagas: Como Cobrar Seus Direitos',
    metaTitle: 'Horas Extras Não Pagas | Como Cobrar na Justiça',
    metaDescription: 'Trabalhou horas extras e não recebeu? Saiba como calcular, provar e cobrar na Justiça. Advogado trabalhista explica seus direitos.',
    keywords: ['horas extras', 'hora extra não paga', 'adicional hora extra', 'banco de horas', 'jornada de trabalho', 'reclamação trabalhista'],
    excerpt: 'Entenda como funcionam as horas extras, quanto você deve receber por elas e como cobrar na Justiça caso não tenha sido pago corretamente.',
    content: {
      intro: 'Muitos trabalhadores realizam horas extras sem receber o pagamento correto. A CLT garante que toda hora trabalhada além da jornada normal deve ser paga com adicional mínimo de 50%.',
      whatIs: 'Hora extra é todo o tempo de trabalho que excede a jornada normal do empregado. A jornada padrão é de 8 horas diárias e, desde 16/12/2026, de 42 horas semanais, pela Emenda Constitucional 141/2026; até 15/12/2026, o limite era de 44 horas, e a partir de 16/12/2027 será de 40 horas, sem redução de salário. Tudo que ultrapassar o limite deve ser pago como hora extra.',
      whenYouHaveRight: [
        'Quando trabalha além das 8 horas diárias',
        'Quando trabalha além do limite semanal: 44 horas até 15/12/2026, 42 horas a partir de 16/12/2026 e 40 horas a partir de 16/12/2027 (Emenda Constitucional 141/2026)',
        'Quando trabalha em feriados ou domingos sem folga compensatória',
        'Quando não tem intervalo de almoço integral',
        'Quando é obrigado a responder mensagens fora do horário',
      ],
      documents: [
        'Contracheques/holerites',
        'Cartões de ponto',
        'E-mails e mensagens enviados fora do horário',
        'Testemunhos de colegas',
        'Contrato de trabalho',
        'Registros de entrada e saída',
      ],
      deadlines: 'Você pode cobrar horas extras dos últimos 5 anos. O prazo para entrar com a ação é de 2 anos após o término do contrato de trabalho.',
      faq: [
        {
          question: 'Qual o valor da hora extra?',
          answer: 'A hora extra deve ser paga com adicional mínimo de 50% sobre a hora normal. Aos domingos e feriados, o adicional é de 100%.',
        },
        {
          question: 'Banco de horas substitui o pagamento?',
          answer: 'Sim, se houver acordo individual escrito ou convenção coletiva. Mas o banco deve ser compensado em até 6 meses (acordo individual) ou 1 ano (convenção).',
        },
        {
          question: 'Como provar que fiz horas extras?',
          answer: 'Pode-se usar cartão de ponto, testemunhas, e-mails, mensagens de WhatsApp, registros eletrônicos e qualquer outro documento que comprove sua jornada.',
        },
        {
          question: 'Trabalho externo também tem direito?',
          answer: 'Sim, desde que seja possível controlar a jornada. Trabalhadores externos sem controle de jornada (como motoristas em certas condições) podem ter regras diferentes.',
        },
      ],
    },
    relatedActions: ['demissao-sem-justa-causa', 'verbas-rescissorias'],
    updatedAt: '2026-12-28',
  },
  // Reescrito em 29/12/2026 (item 207 do SEO-LOOP), juntando a expansão de 05/11/2026 (que saiu de
  // article-expansions/trabalhista.ts). Saíram a promessa "garante todos os direitos", o prazo mal explicado
  // ("5 anos durante a vigência do contrato"), "Fale com um advogado" e as frases de frequência sem fonte.
  // Título, palavras-chave e resumo ficaram iguais de propósito.
  // Conferidos em 29/12/2026: no Planalto, CLT, arts. 11, 163, 223-A, 223-B, 223-C, 223-E, 223-G, 483 e 487, § 4º;
  // Lei 14.457/2022, art. 23; Código Civil, arts. 932, III, e 933; Lei 8.036/1990, art. 20, I. No portal do STF,
  // a tese do Tema 237 (RE 583.937) e a decisão das ADIs 6.050, 6.069 e 6.082 (Plenário, sessão virtual de 16 a
  // 23/6/2023). Lei 8.213/1991, arts. 20 e 118, Lei 8.036/1990, art. 15, § 5º, e Constituição, art. 7º, XXIX,
  // conferidos em 29/12 para o artigo de acidente de trabalho (item 205).
  {
    id: 'assedio-moral',
    nicheId: 'trabalhista',
    slug: 'assedio-moral',
    title: 'Assédio Moral no Trabalho: Identificar e Combater',
    metaTitle: "Assédio moral no trabalho: como provar e o que fazer",
    metaDescription:
      "Humilhação, isolamento ou perseguição no trabalho? Veja o que caracteriza o assédio moral, como reunir provas, a rescisão indireta e o prazo para agir.",
    keywords: ['assédio moral', 'assédio no trabalho', 'humilhação trabalho', 'danos morais trabalho', 'perseguição no trabalho', 'ambiente hostil'],
    excerpt: 'Aprenda a identificar o assédio moral no trabalho, como reunir provas e quais medidas legais tomar para proteger seus direitos.',
    content: {
      intro:
        "Em resumo: assédio moral é a exposição repetida do trabalhador a humilhações, ameaças, isolamento ou perseguição no trabalho. A CLT protege a honra, a imagem, a autoestima e a saúde de quem trabalha (art. 223-C), e a empresa responde pelos atos de seus empregados e chefes praticados no trabalho, mesmo sem culpa própria (Código Civil, arts. 932, III, e 933). Quem sofre assédio pode pedir indenização por dano moral, continuando ou não no emprego, e pode pedir a rescisão indireta do contrato (CLT, art. 483). Depois que o contrato termina, o prazo para entrar com a ação é de 2 anos (Constituição Federal, art. 7º, XXIX).",
      whatIs:
        "A CLT não traz uma definição de assédio moral. O termo descreve condutas repetidas que humilham, isolam, ameaçam ou constrangem o trabalhador e que atingem bens protegidos pela lei, como a honra, a imagem, a intimidade, a liberdade de ação, a autoestima e a saúde (CLT, art. 223-C). Essa ofensa causa dano extrapatrimonial, que dá direito a reparação (art. 223-B). O assédio pode partir de um chefe, de colegas ou da própria forma de gestão da empresa.",
      whenYouHaveRight: [
        "Humilhações, xingamentos ou ofensas repetidas, em público ou em particular",
        "Tratamento com rigor excessivo por parte do empregador ou dos chefes (CLT, art. 483, b)",
        "Exigência de serviços acima das forças do trabalhador, proibidos por lei ou alheios ao contrato (art. 483, a)",
        "Ofensas à honra e à boa fama do trabalhador ou de pessoas da família dele (art. 483, e)",
        "Isolamento proposital, retirada de tarefas ou atribuição de tarefas humilhantes",
        "Metas impossíveis usadas para punir ou expor o trabalhador",
        "Gestão que humilha a equipe, como rankings públicos de “piores” ou castigos por não bater meta",
      ],
      documents: [
        "Prints de mensagens e e-mails, com data e remetente visíveis",
        "Gravação de conversa da qual o próprio trabalhador participou",
        "Anotações feitas na época, com data, horário, o que foi dito e quem estava presente",
        "Nomes de colegas que presenciaram os fatos",
        "Registro de reclamações ao RH, à ouvidoria ou ao canal de denúncias",
        "Atestados, laudos e receitas de médico ou psicólogo",
      ],
      deadlines:
        "Os pedidos ligados ao contrato de trabalho, como a indenização por assédio moral, prescrevem em 5 anos, até o limite de 2 anos depois do fim do contrato (CLT, art. 11; Constituição Federal, art. 7º, XXIX). Quem já saiu da empresa tem, portanto, até 2 anos para entrar com a ação. Quem continua no emprego também pode processar a empresa, observado o prazo de 5 anos.",
      faq: [
        {
          question: "O que caracteriza o assédio moral no trabalho?",
          answer:
            "A repetição de condutas que humilham, isolam, ameaçam ou constrangem o trabalhador, atingindo a honra, a imagem, a autoestima ou a saúde dele (CLT, art. 223-C). Uma discussão isolada, uma advertência fundamentada ou uma cobrança feita com respeito, em regra, não bastam para caracterizar assédio.",
        },
        {
          question: "Cobrança de metas é assédio moral?",
          answer:
            "Não, por si só. A cobrança pode virar assédio quando é feita com humilhação, ameaças ou exposição pública, ou quando metas impossíveis são usadas para punir o trabalhador.",
        },
        {
          question: "Posso gravar meu chefe me assediando?",
          answer:
            "Sim, se você participa da conversa. O Supremo Tribunal Federal fixou que é lícita a prova obtida por gravação ambiental feita por um dos interlocutores sem conhecimento do outro (RE 583.937, Tema 237 da repercussão geral). A tese trata da gravação feita por quem participa da conversa; gravar conversas de outras pessoas, sem estar presente, é outra situação.",
        },
        {
          question: "Preciso de testemunhas para provar o assédio?",
          answer:
            "Testemunhas ajudam, mas não são a única prova. Mensagens, e-mails, gravações feitas pelo próprio trabalhador, registros de denúncia ao RH e laudos médicos também podem ser usados, e é o conjunto das provas que mostra a repetição das condutas.",
        },
        {
          question: "A empresa responde pelo assédio feito por um chefe ou colega?",
          answer:
            "Sim. O empregador responde pelos atos de seus empregados e prepostos no exercício do trabalho ou em razão dele, ainda que não tenha culpa (Código Civil, arts. 932, III, e 933). A CLT também diz que respondem pelo dano todos os que colaboraram para a ofensa, na proporção da ação ou da omissão de cada um (art. 223-E).",
        },
        {
          question: "Posso pedir demissão por causa do assédio?",
          answer:
            "Antes de pedir demissão, vale saber que existe a rescisão indireta: o trabalhador pede na Justiça o fim do contrato por falta grave do empregador, como o tratamento com rigor excessivo ou o ato lesivo da honra e da boa fama (CLT, art. 483, b e e). Na rescisão indireta, há aviso prévio (art. 487, § 4º) e o FGTS pode ser sacado (Lei 8.036/1990, art. 20, I). Como ela depende da prova da falta da empresa, vale avaliar o caso antes de sair.",
        },
        {
          question: "Posso processar a empresa ainda trabalhando nela?",
          answer:
            "Sim. A ação pode ser proposta durante o contrato, observado o prazo de 5 anos (CLT, art. 11). Antes, vale pesar o convívio no ambiente de trabalho e guardar as provas de qualquer represália.",
        },
        {
          question: "Qual o valor da indenização por assédio moral?",
          answer:
            "Não há tabela. Ao decidir, o juiz considera, entre outros pontos, a intensidade do sofrimento ou da humilhação, a extensão e a duração dos efeitos da ofensa, o grau de dolo ou culpa e a situação social e econômica das partes (CLT, art. 223-G). O Supremo Tribunal Federal decidiu que esses critérios orientam a decisão e que o valor pode superar os limites do § 1º do art. 223-G, conforme as circunstâncias do caso (ADI 6.050).",
        },
        {
          question: "Assédio moral pode causar afastamento pelo INSS?",
          answer:
            "Sim, se causar doença que leve à incapacidade para o trabalho. Quando a doença tem relação com o trabalho, ela pode ser considerada doença do trabalho (Lei 8.213/1991, art. 20, II), e o benefício passa a ser acidentário: a empresa continua depositando o FGTS durante o afastamento (Lei 8.036/1990, art. 15, § 5º), e o empregado tem estabilidade de 12 meses depois que o benefício termina (Lei 8.213/1991, art. 118).",
        },
        {
          question: "O que fazer se o RH não fizer nada com a minha denúncia?",
          answer:
            "Guarde o registro da denúncia e da falta de resposta. As empresas com Cipa devem ter procedimentos para receber e acompanhar denúncias de assédio sexual e de outras formas de violência no trabalho, com anonimato de quem denuncia (Lei 14.457/2022, art. 23, II). Também é possível procurar o sindicato da categoria ou o Ministério Público do Trabalho.",
        },
        {
          question: "Quanto tempo tenho para processar por assédio moral?",
          answer:
            "Quem já saiu da empresa tem até 2 anos, contados do fim do contrato, para entrar com a ação, e a pretensão prescreve em 5 anos (CLT, art. 11; Constituição Federal, art. 7º, XXIX). Por isso, convém organizar as provas sem deixar para depois.",
        },
      ],
      sections: [
        {
          title: "O que é e o que não é assédio moral",
          paragraphs: [
            "Nem todo conflito no trabalho é assédio. Uma cobrança de meta feita com respeito, uma advertência fundamentada ou uma discussão isolada, em regra, não configuram assédio moral. O que o caracteriza é a repetição de condutas que humilham, isolam ou constrangem e que atingem a dignidade de quem trabalha.",
            "Há também o assédio organizacional, quando a própria forma de gestão humilha os empregados, como rankings públicos de “piores vendedores”, castigos por não bater meta ou ameaças coletivas de demissão. Nesses casos, a conduta é da empresa, mesmo que não haja um único chefe agressor.",
          ],
        },
        {
          title: "Como reunir provas de forma segura",
          paragraphs: [
            "Anote os fatos na época em que acontecem, com data, horário, o que foi dito e quem estava presente. Salve prints de mensagens com a data e o remetente visíveis e guarde os e-mails que tratam do assédio, sem levar documentos sigilosos da empresa.",
            "A gravação de conversa da qual o trabalhador participa pode ser usada como prova: o Supremo Tribunal Federal fixou que é lícita a gravação ambiental feita por um dos interlocutores sem conhecimento do outro (RE 583.937, Tema 237). Registre também as reclamações ao RH, à ouvidoria ou ao canal de denúncias, porque isso mostra que a empresa foi avisada.",
            "Se o assédio afetou a saúde, procure médico ou psicólogo e relate a origem do problema. Laudos que relacionam o adoecimento ao trabalho reforçam o pedido de indenização e podem levar ao reconhecimento de doença do trabalho (Lei 8.213/1991, art. 20, II).",
          ],
        },
        {
          title: "A empresa responde pelo assédio",
          paragraphs: [
            "O empregador responde pelos atos de seus empregados e prepostos no exercício do trabalho ou em razão dele, ainda que não tenha culpa (Código Civil, arts. 932, III, e 933). Por isso, a empresa pode ser chamada a indenizar mesmo quando o assédio partiu de um chefe ou de um colega.",
            "A CLT também diz que respondem pelo dano todos os que colaboraram para a ofensa, na proporção da ação ou da omissão de cada um (art. 223-E). Quando a empresa sabe do assédio e não faz nada, essa omissão entra na avaliação do caso; por isso, vale registrar que ela foi avisada.",
          ],
        },
        {
          title: "O dever da empresa de prevenir",
          paragraphs: [
            "Desde a Lei 14.457/2022, a Cipa se chama Comissão Interna de Prevenção de Acidentes e de Assédio (CLT, art. 163), e as empresas que têm Cipa devem adotar medidas de prevenção e combate ao assédio sexual e a outras formas de violência no trabalho (Lei 14.457/2022, art. 23).",
            "Entre essas medidas estão regras de conduta divulgadas aos empregados, procedimentos para receber e apurar denúncias com anonimato de quem denuncia, a inclusão do tema nas atividades da Cipa e ações de capacitação para todos os níveis da empresa, no mínimo a cada 12 meses.",
          ],
        },
        {
          title: "Rescisão indireta: sair sem pedir demissão",
          paragraphs: [
            "Quem sofre assédio não precisa pedir demissão para sair. A CLT permite ao empregado considerar o contrato rescindido e pedir a indenização devida quando é tratado com rigor excessivo, quando sofre ato lesivo da honra e da boa fama ou quando lhe exigem serviços acima das suas forças ou alheios ao contrato, entre outras faltas do empregador (art. 483, a, b e e).",
            "Na rescisão indireta, há aviso prévio (art. 487, § 4º) e o FGTS pode ser sacado (Lei 8.036/1990, art. 20, I). A CLT prevê expressamente que o empregado pode continuar no serviço até a decisão quando a falta é o descumprimento do contrato ou a redução do trabalho por peça ou tarefa (art. 483, § 3º); nos outros casos, a decisão de sair ou ficar precisa ser avaliada antes, porque a rescisão depende da prova da falta da empresa.",
          ],
        },
        {
          title: "Indenização: como o valor é avaliado",
          paragraphs: [
            "O valor não é tabelado. Ao decidir, o juiz considera a natureza do bem atingido, a intensidade do sofrimento ou da humilhação, a possibilidade de superação, os reflexos pessoais e sociais, a extensão e a duração dos efeitos da ofensa, o grau de dolo ou culpa, a situação social e econômica das partes e o grau de publicidade da ofensa, entre outros pontos (CLT, art. 223-G).",
            "Ao julgar as ADIs 6.050, 6.069 e 6.082, em 2023, o Supremo Tribunal Federal decidiu que esses critérios orientam a fundamentação da decisão e que o valor pode ficar acima dos limites do § 1º do art. 223-G, conforme as circunstâncias do caso e os princípios da razoabilidade, da proporcionalidade e da igualdade.",
          ],
        },
        {
          title: "Erros que prejudicam o caso",
          paragraphs: [
            "Pedir demissão por impulso, apagar conversas, confrontar o agressor de um jeito que possa ser usado contra o próprio trabalhador e deixar o adoecimento piorar sem tratamento. Pedir demissão, em vez de buscar a rescisão indireta, faz perder o aviso prévio e o saque do FGTS que ela permitiria.",
          ],
        },
        {
          title: "Quando vale pedir uma análise",
          paragraphs: [
            "Vale conferir o caso antes de pedir demissão, quando a empresa não responde às denúncias, quando o assédio já afetou a saúde ou levou a afastamento pelo INSS, quando há dúvida sobre a força das provas ou quando o contrato terminou há perto de 2 anos. Com as provas organizadas, é possível avaliar os caminhos e o risco de cada um.",
          ],
        },
      ],
      titulos: { quando: "Condutas que podem caracterizar assédio", documentos: "Provas que ajudam", prazos: "Prazo para agir" },
    },
    relatedActions: ['assedio-sexual', 'demissao-sem-justa-causa'],
    // Item 197 (29/12/2026): o artigo de burnout em 1º; a página da aposta de 28/12 (escala 6x1) continua em 4º, como na
    // lista automática de hoje (veredito em 04/01/2027); sai horas extras, que segue com links de muitas outras páginas.
    relacionadosFixos: ['trabalhista/burnout-no-trabalho-direitos', 'trabalhista/home-office-teletrabalho-direitos', 'trabalhista/adicional-noturno-calcular-direitos', 'trabalhista/fim-da-escala-6x1-jornada-40-horas'],
    updatedAt: '2026-12-29',
  },
  {
    "id": "rescisao-indireta",
    "nicheId": "trabalhista",
    "slug": "rescisao-indireta",
    "title": "Rescisão Indireta: Quando o Empregado Pode “Demitir” a Empresa",
    "metaTitle": "Rescisão Indireta: Art. 483 da CLT e Falta do Empregador",
    "metaDescription": "A empresa atrasa salário, não deposita FGTS ou comete assédio? Entenda a rescisão indireta (art. 483 da CLT), como pedir, as provas e os direitos envolvidos.",
    "keywords": [
      "rescisão indireta",
      "falta grave empregador",
      "justa causa da empresa",
      "art 483 clt",
      "demissão indireta",
      "rescisão por culpa do empregador",
      "FGTS não depositado",
      "atraso de salário"
    ],
    "excerpt": "Entenda quando a falta grave do empregador permite encerrar o contrato com os mesmos direitos da dispensa sem justa causa, e como fazer o pedido com segurança.",
    "content": {
      "intro": "A rescisão indireta é conhecida como a “justa causa do empregador”. Quando a empresa descumpre obrigações graves, como pagar salário, depositar o FGTS ou tratar o empregado com dignidade, o trabalhador pode encerrar o contrato e pedir na Justiça os mesmos direitos de quem é dispensado sem justa causa. É um caminho legítimo, mas exige preparo: se o juiz não reconhecer a falta grave, a saída pode ser tratada como pedido de demissão.",
      "whatIs": "A rescisão indireta está prevista no artigo 483 da CLT. É o término do contrato por culpa do empregador, reconhecido pela Justiça do Trabalho. Se a ação for julgada procedente, o empregado recebe as verbas da dispensa imotivada: saldo de salário, aviso prévio indenizado, férias vencidas e proporcionais com um terço, 13º proporcional, saque do FGTS com multa de 40% e guias para o seguro-desemprego, quando preenchidos os requisitos.",
      "sections": [
        {
          "title": "As hipóteses do artigo 483 da CLT",
          "paragraphs": [
            "A lei lista situações que autorizam a rescisão indireta: exigir serviços superiores às forças do empregado, proibidos por lei, contrários aos bons costumes ou alheios ao contrato; tratar o empregado com rigor excessivo; expô-lo a perigo manifesto de mal considerável; descumprir as obrigações do contrato; praticar ato lesivo à honra e à boa fama do empregado ou de sua família; ofendê-lo fisicamente; e reduzir o trabalho, quando pago por peça ou tarefa, de forma a afetar sensivelmente o salário.",
            "Na prática, os casos mais frequentes são atrasos salariais repetidos, ausência de depósitos de FGTS, assédio moral ou sexual, rebaixamento de função ou salário sem acordo e falta de condições mínimas de segurança. O Tribunal Superior do Trabalho entende que a ausência ou irregularidade reiterada dos depósitos de FGTS é falta grave suficiente, e o atraso salarial contumaz também costuma ser reconhecido."
          ]
        },
        {
          "title": "Continuar trabalhando ou sair?",
          "paragraphs": [
            "O §3º do artigo 483 permite que, nas hipóteses de descumprimento do contrato e de redução do trabalho por peça, o empregado continue trabalhando enquanto aguarda a decisão. Nas demais, o afastamento costuma ser necessário, principalmente quando a permanência expõe o trabalhador a risco, como no assédio.",
            "A escolha tem consequências: quem continua trabalhando segue recebendo salário, mas convive com o ambiente do conflito; quem se afasta deixa de receber e assume o risco de a falta não ser reconhecida. Essa decisão deve ser tomada com orientação jurídica, antes de qualquer comunicação à empresa."
          ]
        },
        {
          "title": "Imediatidade e perdão tácito",
          "paragraphs": [
            "No caso do empregador, a jurisprudência trabalhista tende a flexibilizar a exigência de reação imediata, porque o empregado depende do emprego e muitas vezes tolera a situação para não perder a renda. Ainda assim, é recomendável agir assim que a falta se tornar insustentável e documentar tudo, para evitar o argumento de que a situação foi aceita."
          ]
        },
        {
          "title": "Como funciona o pedido",
          "paragraphs": [
            "O empregado comunica a saída (ou permanece, quando a lei permite) e ajuíza reclamação trabalhista pedindo o reconhecimento da rescisão indireta e o pagamento das verbas. A prova é do trabalhador: extratos do FGTS, holerites com datas de pagamento, mensagens, testemunhas e registros de reclamações internas. Se houver urgência, é possível pedir tutela antecipada, por exemplo para liberação do FGTS. Também é comum haver tentativa de acordo na audiência inicial."
          ]
        },
        {
          "title": "Rescisão indireta, pedido de demissão e acordo: compare",
          "paragraphs": [
            "No pedido de demissão, o empregado recebe saldo de salário, férias vencidas e proporcionais com um terço e 13º proporcional, mas não saca o FGTS, não recebe a multa de 40% nem o seguro-desemprego, e ainda pode ter de cumprir ou indenizar o aviso prévio. No acordo previsto no artigo 484-A da CLT, as partes dividem algumas verbas: metade do aviso prévio indenizado, multa de 20% do FGTS, saque de até 80% do saldo e nenhum seguro-desemprego.",
            "Na rescisão indireta reconhecida, o trabalhador recebe tudo o que receberia numa dispensa sem justa causa. Por isso, quando há falta grave do empregador bem documentada, pedir demissão ou aceitar um acordo pode significar abrir mão de direitos. Antes de assinar qualquer documento de desligamento, vale comparar as três hipóteses com um advogado, considerando as provas disponíveis e o risco de a falta não ser reconhecida."
          ]
        }
      ],
      "whenYouHaveRight": [
        "Atrasos salariais repetidos ou falta de pagamento do salário",
        "FGTS não depositado ou depositado de forma irregular",
        "Assédio moral ou sexual no ambiente de trabalho",
        "Rebaixamento de função ou redução salarial sem acordo",
        "Exigência de serviços superiores às forças, ilegais ou alheios ao contrato",
        "Tratamento com rigor excessivo ou ofensas à honra",
        "Exposição a perigo sem condições de segurança",
        "Descumprimento grave de obrigações do contrato de trabalho"
      ],
      "documents": [
        "Carteira de trabalho e contrato",
        "Holerites e comprovantes que mostrem os atrasos",
        "Extrato do FGTS com a ausência de depósitos",
        "Mensagens, e-mails ou gravações que provem assédio ou ordens abusivas",
        "Atestados médicos relacionados às condições de trabalho",
        "Registros de reclamações ao RH, ouvidoria ou sindicato",
        "Nome e contato de colegas que possam testemunhar"
      ],
      "deadlines": "Não há prazo específico para pedir a rescisão indireta, mas é recomendável agir quando a falta se tornar insustentável, para afastar a tese de perdão tácito. Depois do fim do contrato, o prazo para ajuizar a ação é de 2 anos, podendo ser cobrados os últimos 5 anos de direitos.",
      "faq": [
        {
          "question": "O que é rescisão indireta?",
          "answer": "É o fim do contrato por culpa do empregador, reconhecido pela Justiça do Trabalho com base no art. 483 da CLT. O trabalhador recebe as mesmas verbas da dispensa sem justa causa."
        },
        {
          "question": "Atraso de salário dá rescisão indireta?",
          "answer": "Atrasos repetidos ou a falta de pagamento costumam ser reconhecidos como falta grave. Um atraso isolado e pequeno pode não bastar; o caso concreto é avaliado pelo juiz."
        },
        {
          "question": "FGTS não depositado é motivo suficiente?",
          "answer": "Segundo a jurisprudência do TST, a ausência ou irregularidade reiterada dos depósitos do FGTS é falta grave que autoriza a rescisão indireta."
        },
        {
          "question": "Preciso continuar trabalhando enquanto o processo corre?",
          "answer": "Depende da hipótese. No descumprimento do contrato a lei permite continuar trabalhando; em casos como assédio, o afastamento costuma ser necessário. Avalie com um advogado antes de agir."
        },
        {
          "question": "E se o juiz não reconhecer a rescisão indireta?",
          "answer": "Se o empregado se afastou, a saída tende a ser tratada como pedido de demissão, com perda de aviso prévio indenizado, multa de 40% e seguro-desemprego. Por isso a prova deve ser reunida antes."
        },
        {
          "question": "Recebo seguro-desemprego?",
          "answer": "Sim, se a rescisão indireta for reconhecida e os requisitos do seguro-desemprego estiverem preenchidos."
        },
        {
          "question": "Quanto tempo leva o processo?",
          "answer": "Varia conforme a vara e a complexidade. Pode haver acordo na primeira audiência, e pedidos urgentes podem ser analisados antes da sentença."
        }
      ]
    },
    "relatedActions": [
      "assedio-moral",
      "demissao-sem-justa-causa",
      "verbas-rescisorias"
    ],
    "relacionadosFixos": ["trabalhista/desvio-funcao-acumulo-funcoes", "trabalhista/pedido-demissao-vs-rescisao-acordo"],
    "updatedAt": "2026-11-05"
  },
  {
    id: 'verbas-rescisorias',
    nicheId: 'trabalhista',
    slug: 'verbas-rescisorias-o-que-voce-tem-direito',
    title: 'Verbas Rescisórias: Tudo Que Você Tem Direito na Demissão',
    metaTitle: 'Verbas Rescisórias | Calcular Rescisão Trabalhista',
    metaDescription: 'Saiba exatamente o que você deve receber na demissão: FGTS, multa 40%, férias, 13º. Entenda cada verba e como calcular sua rescisão.',
    keywords: ['verbas rescisórias', 'calcular rescisão', 'o que recebo demissão', 'quanto vou receber', 'rescisão trabalhista', 'acerto trabalhista'],
    excerpt: 'Guia completo sobre as verbas previstas em lei para quem é demitido ou pede demissão. Entenda cada parcela e como conferir o cálculo.',
    content: {
      intro: 'Ao encerrar um contrato de trabalho, o empregado tem direito a receber diversas verbas rescisórias. O valor e os direitos variam conforme o tipo de demissão. Conhecer seus direitos é fundamental para não sair no prejuízo.',
      whatIs: 'Verbas rescisórias são todos os valores que o empregado deve receber quando o contrato de trabalho é encerrado. Incluem salários pendentes, férias, 13º, FGTS e, dependendo do tipo de demissão, multa e aviso prévio.',
      whenYouHaveRight: [
        'Demissão sem justa causa: direito a todas as verbas + multa 40%',
        'Pedido de demissão: sem multa do FGTS e sem seguro-desemprego',
        'Demissão por justa causa: apenas saldo de salário e férias vencidas',
        'Acordo entre as partes (art. 484-A): multa de 20% e saque de 80% do FGTS',
        'Rescisão indireta: mesmos direitos da demissão sem justa causa',
      ],
      documents: [
        'Termo de Rescisão do Contrato de Trabalho (TRCT)',
        'Carteira de Trabalho',
        'Extrato do FGTS',
        'Últimos holerites/contracheques',
        'Guia do seguro-desemprego (se aplicável)',
        'Comprovante de aviso prévio',
      ],
      deadlines: 'A empresa tem até 10 dias corridos para pagar a rescisão. Se atrasar, deve pagar multa equivalente a um salário. O prazo para reclamar na Justiça é de 2 anos após a demissão.',
      faq: [
        {
          question: 'O que são verbas rescisórias?',
          answer: 'São todos os valores devidos ao trabalhador quando o contrato termina: saldo de salário, férias, 13º, FGTS, multa, aviso prévio, entre outros.',
        },
        {
          question: 'Qual a diferença nas verbas por tipo de demissão?',
          answer: 'Na demissão sem justa causa, você recebe tudo + multa 40%. No pedido de demissão, não tem multa nem seguro-desemprego. Na justa causa, recebe só saldo e férias vencidas.',
        },
        {
          question: 'Em quanto tempo a empresa deve pagar?',
          answer: 'Até 10 dias corridos após o término do contrato, independentemente se o aviso foi trabalhado ou indenizado.',
        },
        {
          question: 'O que fazer se a empresa não pagar?',
          answer: 'Você pode ingressar com reclamação trabalhista. Além das verbas devidas, a empresa pagará multa por atraso (art. 477 CLT) e correção monetária.',
        },
        {
          question: 'Como calcular minhas verbas rescisórias?',
          answer: 'Use nossa calculadora trabalhista ou consulte um advogado. Os cálculos envolvem: salário base, tempo de serviço, tipo de demissão e verbas pendentes.',
        },
      ],
    },
    relatedActions: ['demissao-sem-justa-causa', 'horas-extras'],
    // Item 204 (29/12/2026): a data nova do artigo demissao-sem-justa-causa ganhava o desempate e mudava esta lista,
    // de página em aposta (aposta de 28/12, veredito em 04/01/2027; saía o link para pedido-demissao-vs-rescisao-acordo).
    // Lista fixada igual à de antes; depois do veredito pode voltar a ter só aviso-previo fixado.
    relacionadosFixos: ['trabalhista/aviso-previo', 'trabalhista/decimo-terceiro-salario', 'trabalhista/multa-477-atraso-rescisao', 'trabalhista/pedido-demissao-vs-rescisao-acordo'],
    updatedAt: '2026-01-12',
  },
  {
    "id": "adicional-noturno",
    "nicheId": "trabalhista",
    "slug": "adicional-noturno-calcular-direitos",
    "title": "Adicional Noturno: Como Calcular e Quem Tem Direito",
    "metaTitle": "Adicional Noturno: Cálculo e Hora Reduzida",
    "metaDescription": "Trabalha à noite? Entenda o adicional noturno de 20%, a hora reduzida de 52min30s, a prorrogação após as 5h, os reflexos e como cobrar valores não pagos.",
    "keywords": [
      "adicional noturno",
      "trabalho noturno",
      "hora noturna reduzida",
      "cálculo adicional noturno",
      "horário noturno",
      "jornada 12x36 noturna",
      "hora extra noturna"
    ],
    "excerpt": "Entenda o horário noturno de cada categoria, a hora reduzida, como calcular o adicional e a hora extra noturna, e como cobrar o que não foi pago.",
    "content": {
      "intro": "O trabalho noturno desgasta mais o corpo e afeta a vida familiar e social. Por isso a lei garante a quem trabalha à noite uma remuneração maior e uma hora de trabalho mais curta. Mesmo assim, erros no pagamento são comuns, principalmente na hora reduzida, na prorrogação após as 5h e nos reflexos em outras verbas.",
      "whatIs": "O artigo 73 da CLT garante ao trabalhador urbano um adicional de pelo menos 20% sobre a hora diurna para o trabalho realizado entre 22h e 5h, e determina que a hora noturna seja computada como 52 minutos e 30 segundos. Na prática, 7 horas de relógio no período noturno correspondem a 8 horas para fins de pagamento. Convenções coletivas podem prever percentuais maiores.",
      "sections": [
        {
          "title": "Horário noturno de cada categoria",
          "paragraphs": [
            "Para o trabalhador urbano, o horário noturno vai das 22h às 5h. No trabalho rural, a Lei 5.889/1973 define horários diferentes: das 21h às 5h na lavoura (agricultura) e das 20h às 4h na pecuária. No meio rural, o adicional é de 25% e não há hora reduzida. Empregados domésticos seguem a regra urbana, conforme a Lei Complementar 150/2015. Na indústria petroquímica, no refino e no transporte de petróleo por dutos, o trabalho noturno segue a Lei 5.811/1972: o adicional é de pelo menos 20%, mas não há hora reduzida (Súmula 112 do TST)."
          ]
        },
        {
          "title": "Como calcular, passo a passo",
          "paragraphs": [
            "Primeiro, encontre o valor da hora normal: divida o salário mensal pelo divisor da jornada (220 para horas de até 15/12/2026, com jornada de 44 horas semanais; 210 desde 16/12/2026, com o limite de 42 horas da Emenda Constitucional 141/2026, conforme o Decreto 13.173/2026; e 200 para 40 horas semanais). Depois, acrescente o adicional de 20%. Exemplo ilustrativo: salário de R$ 2.100,00 dividido por 210 resulta em hora de R$ 10,00; com o adicional, a hora noturna vale R$ 12,00.",
            "Em seguida, converta as horas de relógio em horas noturnas. Quem trabalha das 22h às 5h cumpre 7 horas de relógio, que equivalem a 8 horas noturnas (420 minutos divididos por 52,5). No exemplo, seriam 8 horas de R$ 12,00 por noite. Os valores são apenas ilustrativos; o cálculo real depende do salário, da jornada e da norma coletiva."
          ]
        },
        {
          "title": "Prorrogação após as 5h e hora extra noturna",
          "paragraphs": [
            "Quando a jornada é cumprida integralmente no período noturno e se estende após as 5h, as horas seguintes também recebem o adicional noturno (art. 73, §5º, da CLT e Súmula 60, II, do TST). É o caso, por exemplo, de quem trabalha das 22h às 7h: as horas entre 5h e 7h continuam sendo noturnas para fins de pagamento.",
            "A hora extra feita à noite recebe os dois adicionais: o adicional noturno compõe a base de cálculo da hora extra (OJ 97 da SDI-1 do TST). Na jornada 12x36, o TST entende que também é devido o adicional sobre as horas prorrogadas após as 5h (OJ 388 da SDI-1)."
          ]
        },
        {
          "title": "Reflexos e mudança de turno",
          "paragraphs": [
            "O adicional noturno pago com habitualidade integra o salário para todos os efeitos (Súmula 60, I, do TST), refletindo em férias com um terço, 13º, FGTS, aviso prévio e descanso semanal remunerado. Se o empregado for transferido para o turno diurno, perde o direito ao adicional (Súmula 265 do TST), o que não caracteriza redução salarial ilícita. A transferência do dia para a noite, por outro lado, é alteração contratual que em regra depende de concordância do empregado (art. 468 da CLT)."
          ]
        },
        {
          "title": "Erros comuns no pagamento e como conferir o holerite",
          "paragraphs": [
            "Os erros mais frequentes são pagar o adicional apenas sobre as horas de relógio, ignorando a hora reduzida; deixar de pagar o adicional sobre as horas trabalhadas depois das 5h quando a jornada noturna se prorroga; calcular a hora extra noturna sem incluir o adicional na base; e não refletir a média do adicional nas férias, no 13º e no FGTS.",
            "Para conferir, compare os horários do cartão de ponto com as rubricas do holerite. Some os minutos trabalhados entre 22h e 5h, divida por 52,5 para encontrar as horas noturnas e multiplique pelo valor da hora com adicional. Verifique também se a convenção coletiva da sua categoria prevê percentual maior que 20%, o que é comum em alguns setores. Diferenças encontradas podem ser cobradas do empregador e, se não forem pagas, discutidas na Justiça do Trabalho, sempre com base nos registros de jornada e nas normas coletivas aplicáveis."
          ]
        }
      ],
      "whenYouHaveRight": [
        "Trabalho realizado entre 22h e 5h (trabalhador urbano e doméstico)",
        "Trabalho entre 21h e 5h na lavoura ou entre 20h e 4h na pecuária (rural)",
        "Horas trabalhadas após as 5h em prorrogação da jornada noturna",
        "Horas extras realizadas no período noturno",
        "Jornada em escala, plantão ou 12x36 que inclua horário noturno",
        "Adicional pago sem considerar a hora reduzida de 52min30s"
      ],
      "documents": [
        "Cartões de ponto ou registros eletrônicos de entrada e saída",
        "Holerites e contracheques",
        "Escalas de trabalho",
        "Contrato de trabalho",
        "Acordo ou convenção coletiva da categoria",
        "Nome e contato de colegas que possam testemunhar"
      ],
      "deadlines": "Podem ser cobradas as diferenças dos últimos 5 anos anteriores ao ajuizamento. Depois do fim do contrato, o prazo para entrar com a ação é de 2 anos (art. 7º, XXIX, da Constituição).",
      "faq": [
        {
          "question": "Qual o valor do adicional noturno?",
          "answer": "No mínimo 20% sobre a hora diurna para o trabalhador urbano e 25% para o rural. Convenções coletivas podem prever percentuais maiores."
        },
        {
          "question": "Qual o horário considerado noturno?",
          "answer": "Urbano: das 22h às 5h. Rural na lavoura: das 21h às 5h. Rural na pecuária: das 20h às 4h."
        },
        {
          "question": "O que é a hora noturna reduzida?",
          "answer": "No trabalho urbano, cada hora noturna é computada como 52 minutos e 30 segundos. Assim, 7 horas de relógio entre 22h e 5h equivalem a 8 horas para pagamento."
        },
        {
          "question": "E se eu continuar trabalhando depois das 5h?",
          "answer": "Se a jornada foi cumprida no período noturno e se prorrogou, as horas após as 5h também recebem o adicional noturno (Súmula 60, II, do TST)."
        },
        {
          "question": "Hora extra noturna tem adicional duplo?",
          "answer": "Sim. A hora extra feita à noite é calculada sobre a hora já acrescida do adicional noturno, somando os dois adicionais."
        },
        {
          "question": "O adicional noturno reflete nas férias e no 13º?",
          "answer": "Sim, quando pago com habitualidade ele integra o salário e reflete em férias, 13º, FGTS, aviso prévio e DSR."
        },
        {
          "question": "Posso ser obrigado a mudar para o turno da noite?",
          "answer": "Em regra, a transferência para o noturno é alteração contratual que depende de concordância do empregado. Já a volta ao turno diurno pode suprimir o adicional (Súmula 265 do TST)."
        }
      ]
    },
    "relatedActions": [
      "horas-extras",
      "intervalo-intrajornada"
    ],
    // Item 195 (29/12/2026): a lista automática de hoje, com o artigo de trabalho no feriado no lugar do home office
    // (que continua com links de outras 12 páginas).
    "relacionadosFixos": ["trabalhista/trabalho-no-feriado-pagamento-em-dobro", "trabalhista/horas-extras", "trabalhista/decimo-terceiro-salario", "trabalhista/intervalo-intrajornada-almoco"],
    "updatedAt": "2026-12-28"
  },
  {
    id: 'ferias-nao-pagas',
    nicheId: 'trabalhista',
    slug: 'ferias-nao-pagas-como-receber',
    title: 'Férias Vencidas e Não Pagas: Quando Recebe em Dobro e Como Cobrar',
    metaTitle: 'Férias Vencidas e Não Pagas: Quando Recebe em Dobro',
    metaDescription: 'Férias vencidas: prazo para a empresa conceder, quando são pagas em dobro (art. 137 da CLT), atraso no pagamento depois da ADPF 501 e férias na rescisão.',
    keywords: ['férias não pagas', 'férias vencidas', 'férias em dobro', 'período aquisitivo', 'férias atrasadas', 'direito a férias'],
    excerpt: 'Saiba quando você tem direito a receber férias em dobro e como cobrar férias não pagas ou vencidas do seu empregador.',
    content: {
      intro: 'As férias são um direito constitucional do trabalhador. Quando a empresa não concede as férias dentro do prazo legal (os 12 meses seguintes ao período aquisitivo), o empregado tem direito a receber o valor em dobro (art. 137 da CLT).',
      whatIs: 'Férias são o período de 30 dias de descanso remunerado a que todo trabalhador tem direito após 12 meses de trabalho (período aquisitivo). A empresa tem mais 12 meses para conceder as férias (período concessivo).',
      whenYouHaveRight: [
        'Férias não concedidas dentro do período concessivo (dobra)',
        'Férias pagas depois do prazo de 2 dias antes do descanso: cabe cobrança com correção, mas não mais em dobro (STF, ADPF 501)',
        'Falta de pagamento do terço constitucional',
        'Parcelamento irregular das férias',
        'Férias "vendidas" forçadamente pela empresa',
        'Na rescisão: férias vencidas e proporcionais',
      ],
      documents: [
        'Carteira de Trabalho (data de admissão)',
        'Recibos de férias anteriores',
        'Holerites mostrando (ou não) pagamento de férias',
        'Comunicação de férias',
        'Comprovante de depósito',
        'Contrato de trabalho',
      ],
      deadlines: 'O pagamento das férias deve ser feito até 2 dias antes do início do descanso. A empresa tem até o final do período concessivo (24 meses após admissão) para conceder as primeiras férias.',
      faq: [
        {
          question: 'Quando as férias devem ser pagas?',
          answer: 'Até 2 dias antes do início das férias (art. 145 da CLT). Se só o pagamento atrasar, o STF decidiu em 2022 (ADPF 501) que não cabe o pagamento em dobro, mas o atraso pode gerar outras consequências, como correção e multa administrativa.',
        },
        {
          question: 'Quando tenho direito a receber em dobro?',
          answer: 'Quando as férias são concedidas depois do período concessivo, ou seja, depois dos 12 meses seguintes ao período aquisitivo (art. 137 da CLT). Se as férias foram gozadas no prazo e só o pagamento atrasou, o STF decidiu em 2022 (ADPF 501) que não cabe a dobra.',
        },
        {
          question: 'O que são férias vencidas?',
          answer: 'São as férias de um período aquisitivo de 12 meses já completo que ainda não foram gozadas. A empresa tem os 12 meses seguintes para concedê-las (art. 134 da CLT); se passar desse prazo, paga em dobro (art. 137). O empregado também pode pedir ao juiz que marque a data das férias (art. 137, § 1º).',
        },
        {
          question: 'A empresa pode dividir as férias?',
          answer: 'Pode, se o empregado concordar: em até 3 períodos, um deles com pelo menos 14 dias corridos e os outros com pelo menos 5 dias cada (art. 134, § 1º, da CLT). As férias não podem começar nos 2 dias que antecedem feriado ou o descanso semanal (§ 3º).',
        },
        {
          question: 'O que são férias proporcionais?',
          answer: 'São as férias calculadas proporcionalmente ao tempo trabalhado quando o contrato termina antes de completar 12 meses do período aquisitivo.',
        },
        {
          question: 'Posso vender todas as minhas férias?',
          answer: 'Não. O abono pecuniário (venda de férias) é limitado a 1/3 do período, ou seja, 10 dias. Você deve descansar pelo menos 20 dias.',
        },
        {
          question: 'E se a empresa não conceder férias por anos?',
          answer: 'Cada período de férias vencido deve ser pago em dobro. Além disso, você pode pedir rescisão indireta por descumprimento do contrato.',
        },
      ],
    },
    relatedActions: ['verbas-rescisorias', 'rescisao-indireta'],
    // Item 191 (29/12/2026): a lista automática de hoje, com o artigo de férias coletivas no lugar do adicional noturno;
    // a página da aposta de 29/12 (trabalhei-sem-carteira) continua em 4º no HTML pronto (veredito em 05/01/2027).
    relacionadosFixos: ['trabalhista/ferias-coletivas', 'trabalhista/horas-extras', 'trabalhista/decimo-terceiro-salario', 'trabalhista/trabalhei-sem-carteira-assinada-como-provar'],
    updatedAt: '2026-11-08',
  },
  {
    "id": "desvio-funcao",
    "nicheId": "trabalhista",
    "slug": "desvio-funcao-acumulo-funcoes",
    "title": "Desvio e Acúmulo de Função: Quando Há Direito a Diferenças Salariais",
    "metaTitle": "Desvio de Função e Acúmulo de Função | Diferenças Salariais",
    "metaDescription": "Faz o trabalho de outro cargo ou acumula funções sem receber a mais? Entenda desvio e acúmulo de função, equiparação salarial, provas e prazos para cobrar.",
    "keywords": [
      "desvio de função",
      "acúmulo de função",
      "diferença salarial",
      "equiparação salarial",
      "reenquadramento",
      "função diferente da carteira",
      "plano de cargos"
    ],
    "excerpt": "Entenda a diferença entre desvio de função, acúmulo de função e equiparação salarial, quando cada um gera direito a diferenças e como provar.",
    "content": {
      "intro": "Muitos trabalhadores são contratados para um cargo e, com o tempo, passam a fazer tarefas de outro, geralmente mais complexo e mais bem pago, sem qualquer reajuste. Outros acumulam a própria função com a de um colega que saiu. Dependendo da situação, isso pode gerar direito a diferenças salariais, mas cada hipótese tem regras próprias.",
      "whatIs": "Desvio de função é exercer, de forma habitual, as atividades de um cargo diferente daquele registrado, sem a alteração contratual e o salário correspondentes. Acúmulo de função é exercer a própria função somada a outra distinta, que não faz parte das atribuições contratadas. Equiparação salarial (art. 461 da CLT) é receber menos que um colega que faz o mesmo trabalho, para o mesmo empregador, no mesmo estabelecimento. São três pedidos diferentes, com requisitos diferentes.",
      "sections": [
        {
          "title": "Desvio de função na prática",
          "paragraphs": [
            "O desvio é mais fácil de demonstrar quando a empresa tem plano de cargos e salários ou descrição formal de funções, porque fica claro qual é o salário do cargo efetivamente exercido. Exemplo: o empregado registrado como auxiliar administrativo que, todos os dias, faz o trabalho de analista. Nesse caso, a jurisprudência costuma reconhecer as diferenças salariais do período, com reflexos.",
            "A Orientação Jurisprudencial 125 da SDI-1 do TST esclarece que o desvio de função não gera direito a novo enquadramento, mas apenas às diferenças salariais. Ou seja, o pedido é de pagamento da diferença, e não de “promoção” forçada. No serviço público, a regra é ainda mais restrita, pois a mudança de cargo exige concurso."
          ]
        },
        {
          "title": "Acúmulo de função: quando gera adicional",
          "paragraphs": [
            "A CLT não prevê um adicional genérico por acúmulo. O parágrafo único do artigo 456 estabelece que, sem cláusula expressa, o empregado se obriga a todo serviço compatível com a sua condição pessoal. Por isso, tarefas acessórias e compatíveis com o cargo, executadas dentro da mesma jornada, normalmente não geram acréscimo.",
            "O adicional costuma ser reconhecido quando a nova atribuição é claramente distinta, mais complexa ou de maior responsabilidade, ou quando há previsão em convenção coletiva ou lei específica da profissão. Algumas categorias, como radialistas (Lei 6.615/1978), têm previsão legal de adicional por acúmulo."
          ]
        },
        {
          "title": "Equiparação salarial",
          "paragraphs": [
            "Para pedir equiparação, é preciso apontar um colega paradigma que exerça função idêntica, com igual produtividade e perfeição técnica, para o mesmo empregador e no mesmo estabelecimento. Após a Lei 13.467/2017, a diferença de tempo de serviço para o mesmo empregador não pode ser superior a quatro anos, e a diferença de tempo na função não pode ser superior a dois anos. Se a empresa tiver quadro de carreira válido, a equiparação não se aplica."
          ]
        },
        {
          "title": "Como provar",
          "paragraphs": [
            "A prova mais forte combina documentos e testemunhas: e-mails com delegação de tarefas, assinaturas em relatórios do cargo superior, organogramas, descrições de cargo, crachás e prints de sistemas que mostrem os acessos. Colegas que acompanharam a rotina podem confirmar o que era feito. Contracheques de quem ocupa o cargo exercido ajudam a calcular a diferença, mas não é necessário obtê-los antes da ação."
          ]
        },
        {
          "title": "Como é calculada a diferença e o que a empresa costuma alegar",
          "paragraphs": [
            "O cálculo parte do salário do cargo efetivamente exercido, conforme plano de cargos, norma coletiva ou salário pago a quem ocupa a função, e subtrai o salário recebido. A diferença mensal, no período comprovado e dentro do limite de 5 anos, gera reflexos em férias com um terço, 13º, FGTS, aviso prévio e horas extras, quando habituais. No acúmulo, quando reconhecido, os tribunais costumam fixar um percentual sobre o salário, definido por norma coletiva ou pelo juiz conforme a extensão das novas tarefas.",
            "As defesas mais comuns das empresas são que as tarefas eram compatíveis com o cargo, que eram eventuais, que se tratava de substituição temporária ou que a empresa não tem plano de cargos. Por isso, a prova da habitualidade e da diferença real entre as atribuições é decisiva. Substituições meramente eventuais, como cobrir um colega por poucos dias, em regra não geram diferenças; já a substituição que não tem caráter meramente eventual, inclusive nas férias do titular, garante ao substituto o mesmo salário do substituído enquanto durar (Súmula 159 do TST)."
          ]
        }
      ],
      "whenYouHaveRight": [
        "Exerce habitualmente as funções de cargo diferente do registrado na carteira",
        "Realiza tarefas de cargo superior sem promoção nem reajuste",
        "Acumula sua função com outra distinta e de maior responsabilidade",
        "Recebe menos que colega que faz o mesmo trabalho, no mesmo estabelecimento",
        "Foi promovido apenas verbalmente, sem registro nem aumento",
        "Substitui de forma permanente um colega de cargo mais bem remunerado"
      ],
      "documents": [
        "Carteira de trabalho com a função registrada",
        "Descrição de cargos ou plano de cargos e salários da empresa",
        "E-mails e mensagens com delegação de tarefas",
        "Relatórios, documentos assinados e registros de sistema",
        "Organograma da empresa",
        "Holerites seus e, se possível, de quem ocupa o cargo exercido",
        "Nome e contato de colegas que possam testemunhar"
      ],
      "deadlines": "Podem ser cobradas as diferenças dos últimos 5 anos anteriores ao ajuizamento da ação. Depois do fim do contrato, o prazo para entrar com a ação é de 2 anos (art. 7º, XXIX, da Constituição).",
      "faq": [
        {
          "question": "Qual a diferença entre desvio e acúmulo de função?",
          "answer": "No desvio, você exerce as tarefas de outro cargo no lugar das suas. No acúmulo, faz as suas e mais as de outra função. Os dois podem gerar diferenças, mas o acúmulo só gera adicional quando a nova tarefa é realmente distinta ou há previsão em norma coletiva ou lei."
        },
        {
          "question": "Desvio de função garante promoção?",
          "answer": "Não. Segundo a OJ 125 da SDI-1 do TST, o desvio gera direito às diferenças salariais do período, e não ao reenquadramento no novo cargo."
        },
        {
          "question": "Quanto posso receber de diferença?",
          "answer": "A diferença entre o seu salário e o do cargo efetivamente exercido, no período comprovado, com reflexos em férias, 13º, FGTS e outras verbas. O valor depende das provas e de cada caso."
        },
        {
          "question": "Preciso de testemunhas?",
          "answer": "Ajudam bastante, mas não são a única prova. E-mails, relatórios, organogramas e registros de sistema também demonstram as tarefas realizadas."
        },
        {
          "question": "A empresa pode me demitir se eu reclamar?",
          "answer": "Não há estabilidade por esse motivo, mas a dispensa comprovadamente retaliatória pode ser considerada discriminatória e gerar indenização."
        }
      ]
    },
    "relatedActions": [
      "horas-extras",
      "demissao-sem-justa-causa"
    ],
    "updatedAt": "2026-11-05"
  },
  {
    "id": "pejotizacao",
    "nicheId": "trabalhista",
    "slug": "pejotizacao-vinculo-empregaticio",
    "title": "Pejotização: Quando o Contrato PJ Esconde um Vínculo de Emprego",
    "metaTitle": "Pejotização e Vínculo Empregatício | Quando o PJ é Fraude",
    "metaDescription": "Trabalha como PJ ou MEI, mas cumpre horário e recebe ordens? Entenda quando a pejotização é fraude, como provar o vínculo e quais direitos podem ser cobrados.",
    "keywords": [
      "pejotização",
      "vínculo empregatício",
      "PJ fraude",
      "MEI CLT",
      "reconhecimento de vínculo",
      "CLT disfarçada",
      "fraude trabalhista",
      "trabalho PJ direitos"
    ],
    "excerpt": "Entenda quando a contratação como PJ ou MEI é legítima, quando é fraude trabalhista e como buscar o reconhecimento do vínculo de emprego com os direitos da CLT.",
    "content": {
      "intro": "A pejotização acontece quando a empresa exige que o trabalhador abra um CNPJ (MEI, ME ou LTDA) para prestar serviços que, na prática, são de empregado. O contrato diz “prestação de serviços”, as notas fiscais saem todo mês, mas o dia a dia é de emprego: chefe, horário, metas, exclusividade. Quando isso acontece, a Justiça do Trabalho olha para a realidade, e não para o papel.",
      "whatIs": "Pejotização é a contratação de uma pessoa física por meio de pessoa jurídica para afastar a aplicação da CLT. Contratar um PJ é lícito quando há autonomia de verdade: o profissional organiza o próprio trabalho, atende vários clientes, assume o risco do negócio e pode se fazer substituir. A contratação é fraudulenta quando estão presentes os requisitos da relação de emprego dos artigos 2º e 3º da CLT, e o artigo 9º da CLT declara nulos os atos praticados para desvirtuar esses direitos. Nesse caso, o que se busca é o reconhecimento do vínculo, com anotação na carteira e pagamento de todas as verbas do período.",
      "sections": [
        {
          "title": "Os quatro requisitos do vínculo de emprego",
          "paragraphs": [
            "A CLT considera empregado quem presta serviço com pessoalidade, não eventualidade, onerosidade e subordinação. Pessoalidade significa que é você quem precisa fazer o trabalho, sem poder mandar outra pessoa no seu lugar. Não eventualidade é a prestação contínua, ligada à rotina da empresa. Onerosidade é o pagamento pelo serviço, ainda que chamado de honorário ou “valor do contrato”. Subordinação é estar sujeito a ordens, controle de horário, metas, cobrança de resultado e punições.",
            "A subordinação é o ponto que costuma decidir o caso. Grupos de WhatsApp com ordens diárias, obrigação de bater ponto ou avisar ausências, necessidade de pedir “férias” ao gestor, uso de crachá, e-mail corporativo e equipamento da empresa, e participação obrigatória em reuniões internas são indícios comuns. A dependência econômica de um único contratante também pesa, embora sozinha não baste."
          ]
        },
        {
          "title": "Quando o contrato PJ é válido",
          "paragraphs": [
            "Nem toda contratação como PJ é fraude. A reforma trabalhista (Lei 13.467/2017) e decisões do Supremo Tribunal Federal reconheceram a licitude de outras formas de divisão do trabalho, como a terceirização (ADPF 324 e Tema 725). O profissional que negocia o próprio preço, define como e quando trabalha, atende outros clientes e não está inserido na hierarquia da empresa tende a ser considerado autônomo.",
            "A discussão sobre contratos de PJ chegou ao STF no Tema 1.389 da repercussão geral, que trata da competência da Justiça do Trabalho, da licitude da contratação de autônomo ou pessoa jurídica e do ônus da prova da fraude. Em 2025, o relator determinou a suspensão nacional dos processos sobre o tema até o julgamento. Por isso, antes de ajuizar a ação, é importante verificar com o advogado o andamento atualizado desse julgamento e como ele afeta o seu caso."
          ]
        },
        {
          "title": "O que pode ser cobrado se o vínculo for reconhecido",
          "paragraphs": [
            "Reconhecido o vínculo, o trabalhador passa a ter direito a tudo o que um empregado teria recebido no período: anotação da carteira, 13º salário, férias com um terço, depósitos de FGTS, recolhimentos previdenciários, horas extras e adicionais, se houver. Se o contrato terminou por iniciativa da empresa, somam-se aviso prévio, multa de 40% do FGTS e liberação das guias de seguro-desemprego, conforme o caso.",
            "O valor exato depende da remuneração, do tempo de serviço, da convenção coletiva da categoria e das provas produzidas. Não existe resultado garantido: o juiz avalia a prova de cada processo. Por isso o trabalho de reunir documentos antes de sair da empresa faz diferença."
          ]
        },
        {
          "title": "Como reunir provas sem se expor",
          "paragraphs": [
            "Guarde cópias do contrato, das notas fiscais e dos comprovantes de pagamento, que mostram a regularidade e o valor fixo. Salve prints de conversas com gestores contendo ordens, cobranças de horário e escalas. Anote nomes de colegas que viveram a mesma situação e possam testemunhar. Evite copiar documentos sigilosos da empresa ou dados de clientes: a prova deve ser sobre a sua relação de trabalho, obtida de forma lícita."
          ]
        }
      ],
      "whenYouHaveRight": [
        "Cumpre horário fixo definido pela empresa ou precisa justificar ausências",
        "Recebe ordens diretas de superiores e tem metas cobradas",
        "Não pode enviar outra pessoa em seu lugar (pessoalidade)",
        "Presta serviço de forma contínua, ligada à rotina da empresa",
        "Recebe valor fixo mensal, como se fosse salário",
        "Trabalha com exclusividade ou depende economicamente de um único contratante",
        "Usa equipamentos, e-mail, crachá e estrutura da empresa",
        "Foi obrigado a abrir MEI ou CNPJ como condição para ser contratado"
      ],
      "documents": [
        "Contrato de prestação de serviços e aditivos",
        "Notas fiscais emitidas e comprovantes de pagamento regulares",
        "E-mails, mensagens e prints de grupos com ordens e cobranças",
        "Escalas, controles de horário ou registros de acesso",
        "Crachá, e-mail corporativo ou outra identificação da empresa",
        "Nome e contato de colegas que possam testemunhar",
        "Extrato do CNIS, para conferir os recolhimentos ao INSS"
      ],
      "deadlines": "O prazo para ajuizar a reclamação trabalhista é de 2 anos contados do fim da prestação de serviços, e podem ser cobradas as verbas dos últimos 5 anos anteriores ao ajuizamento (art. 7º, XXIX, da Constituição). O pedido de reconhecimento do vínculo em si é declaratório e abrange todo o período trabalhado. Como o Tema 1.389 do STF pode influenciar o andamento, convém buscar orientação antes que o prazo de 2 anos se aproxime.",
      "faq": [
        {
          "question": "O que é pejotização?",
          "answer": "É a contratação de um trabalhador como pessoa jurídica para evitar os encargos da CLT. Se há pessoalidade, habitualidade, pagamento e subordinação, o contrato PJ pode ser considerado fraude (art. 9º da CLT)."
        },
        {
          "question": "Posso ter o vínculo reconhecido mesmo tendo emitido notas fiscais?",
          "answer": "Sim. A emissão de notas e a assinatura do contrato PJ não impedem o reconhecimento. A Justiça do Trabalho analisa como o trabalho era prestado na realidade."
        },
        {
          "question": "MEI também pode pedir vínculo?",
          "answer": "Pode. Ser MEI não impede o reconhecimento. Se a abertura do MEI foi exigida para trabalhar como empregado subordinado, a contratação pode ser considerada fraudulenta."
        },
        {
          "question": "Quais direitos recebo se o vínculo for reconhecido?",
          "answer": "Os direitos de qualquer empregado no período: anotação na carteira, FGTS, férias com um terço, 13º, recolhimentos ao INSS, horas extras e, se a empresa encerrou o contrato, aviso prévio, multa de 40% e guias do seguro-desemprego."
        },
        {
          "question": "Posso entrar com ação enquanto ainda trabalho como PJ?",
          "answer": "Pode, não é preciso esperar o fim do contrato. Mas os riscos de continuar na empresa durante o processo devem ser avaliados com um advogado antes."
        },
        {
          "question": "O que é o Tema 1.389 do STF?",
          "answer": "É o recurso em que o Supremo vai definir regras sobre a contratação de autônomos e pessoas jurídicas, incluindo competência e ônus da prova da fraude. Em 2025 houve ordem de suspensão nacional dos processos sobre o assunto; confira a situação atualizada com seu advogado."
        }
      ]
    },
    "relatedActions": [
      "demissao-sem-justa-causa",
      "horas-extras",
      "verbas-rescisorias"
    ],
    "updatedAt": "2026-11-05"
  },

  // FAMÍLIA
  {
    id: 'divorcio-consensual',
    nicheId: 'familia',
    slug: 'divorcio-consensual',
    // Revisto em 07/11/2026 no CPC (art. 733) e na Resolução CNJ 35/2007 com a redação da
    // Resolução 571/2024 (arts. 6º a 8º e 33 a 36, em atos.cnj.jus.br). Antes dizia que, com
    // filhos menores, o divórcio só podia ser judicial, o que mudou em agosto de 2024.
    title: 'Divórcio Consensual em Cartório ou na Justiça: Passo a Passo',
    metaTitle: 'Divórcio Consensual em Cartório e Online | Passo a Passo',
    metaDescription: 'Divórcio consensual em cartório, inclusive online e, desde 2024, com filhos menores: requisitos, documentos, gratuidade, advogado e quando precisa de juiz.',
    keywords: ['divórcio consensual', 'divórcio em cartório', 'divórcio extrajudicial', 'divórcio online', 'divórcio em cartório com filhos menores', 'divórcio gratuito', 'documentos divórcio'],
    excerpt: 'Quando o casal está de acordo, o divórcio pode ser feito em cartório, inclusive online pelo e-Notariado e, desde 2024, com filhos menores se guarda, visitas e pensão já foram resolvidas na Justiça. Veja requisitos, documentos e custos.',
    content: {
      intro: 'Em resumo: quando os dois estão de acordo com o divórcio e com as condições dele, o divórcio pode ser feito em cartório de notas, por escritura pública, com advogado (art. 733 do CPC). Dá para fazer online, por videoconferência no e-Notariado, e não é obrigatório que os dois estejam presentes: um pode ir por procurador com procuração pública. Desde agosto de 2024 (Resolução 571 do CNJ), filhos menores não impedem o cartório se a guarda, as visitas e a pensão já tiverem sido resolvidas na Justiça; se não foram, o divórcio consensual é feito na Vara de Família. Quem não pode pagar os emolumentos tem direito à gratuidade com uma simples declaração.',
      whatIs: 'Divórcio consensual é aquele em que o casal está de acordo com o fim do casamento e com todas as condições: partilha dos bens, pensão entre os cônjuges, uso do nome e, se houver filhos, guarda, convivência e pensão. Desde a Emenda Constitucional 66/2010 não é preciso separação prévia nem tempo mínimo de casamento. Pode ser extrajudicial, no cartório de notas, ou judicial, na Vara de Família.',
      whenYouHaveRight: [
        'No cartório: os dois concordam com o divórcio e com a partilha e estão assistidos por advogado ou defensor público (art. 733 do CPC e art. 8º da Resolução CNJ 35/2007)',
        'No cartório com filhos menores ou incapazes: só se guarda, visitas e alimentos já tiverem sido resolvidos antes na Justiça (art. 34, § 2º, da Resolução 35, com a redação de 2024)',
        'Sem gravidez: as partes declaram ao tabelião que a esposa não está grávida ou não tem conhecimento disso (art. 34, § 1º)',
        'Gratuidade no cartório para quem declara não poder pagar os emolumentos, mesmo tendo advogado (arts. 6º e 7º)',
        'Presença dispensável: um ou os dois podem ser representados por procurador, com procuração pública de poderes especiais válida por 30 dias (art. 36)',
        'Na Justiça: sempre possível; é o caminho quando há filhos menores sem guarda e pensão definidas',
      ],
      documents: [
        'Certidão de casamento atualizada',
        'Documento de identidade e CPF dos dois',
        'Pacto antenupcial, se houver',
        'Certidão de nascimento ou documento de identidade dos filhos, se houver',
        'Certidões dos imóveis e documentos dos demais bens a partilhar',
        'Decisão judicial sobre guarda, visitas e pensão, se houver filhos menores e o divórcio for no cartório',
      ],
      deadlines: 'Não há tempo mínimo de casamento nem de separação para pedir o divórcio. No cartório, com os documentos em ordem, a escritura costuma sair em poucos dias ou semanas; na Justiça, depende da pauta da vara. Depois da escritura ou da sentença, o divórcio é averbado na certidão de casamento, e a partilha de imóveis é registrada no cartório de imóveis.',
      faq: [
        {
          question: 'Posso fazer divórcio em cartório?',
          answer: 'Sim, se os dois estiverem de acordo com o divórcio e com a partilha, com advogado ou defensor público, e se a esposa não estiver grávida. Com filhos menores ou incapazes, o cartório só pode lavrar a escritura se a guarda, as visitas e a pensão já tiverem sido resolvidas na Justiça (art. 34 da Resolução CNJ 35/2007, com a redação de 2024).',
        },
        {
          question: 'Quanto custa um divórcio consensual?',
          answer: 'No cartório há emolumentos fixados por tabela estadual, que variam conforme haja ou não bens a partilhar, além dos honorários do advogado, combinados por escrito. Quem declara não poder pagar os emolumentos tem direito à gratuidade (arts. 6º e 7º da Resolução CNJ 35/2007). Na Justiça há custas judiciais, e a Defensoria Pública atende quem não pode pagar.',
        },
        {
          question: 'Preciso de advogado para divórcio consensual?',
          answer: 'Sim, mesmo no cartório (art. 733, § 2º, do CPC). O mesmo advogado pode atender os dois, e a Defensoria Pública atende quem não pode pagar.',
        },
        {
          question: 'E se tivermos filhos menores?',
          answer: 'Se a guarda, a convivência e a pensão dos filhos já tiverem sido definidas por decisão judicial, o divórcio pode ser feito em cartório, e a escritura menciona essa decisão. Se ainda não foram definidas, o divórcio consensual é feito na Vara de Família, com participação do Ministério Público, e o acordo trata de tudo de uma vez.',
        },
        {
          question: 'Divórcio em cartório pode ser gratuito?',
          answer: 'Sim. Basta declarar ao cartório que não tem condições de pagar os emolumentos, ainda que esteja com advogado (art. 7º da Resolução CNJ 35/2007). A gratuidade vale para as escrituras de divórcio, inventário, partilha, separação e extinção de união estável consensuais.',
        },
        {
          question: 'Os dois precisam ir ao cartório?',
          answer: 'Não. O comparecimento pessoal é dispensável: cada um pode ser representado por procurador, com procuração pública que tenha poderes especiais, descreva as cláusulas essenciais e valha por 30 dias (art. 36 da Resolução CNJ 35/2007). Também é possível assinar por videoconferência no e-Notariado.',
        },
        {
          question: 'E se a esposa estiver grávida?',
          answer: 'Aí o divórcio não pode ser feito em cartório: o CPC exclui os casos com nascituro (art. 733), e as partes precisam declarar ao tabelião que não há gravidez conhecida. O caminho é o divórcio judicial.',
        },
      ],
    },
    relatedActions: ['divorcio-litigioso', 'pensao-alimenticia', 'guarda'],
    updatedAt: '2026-11-07',
  },
  {
    id: 'pensao-alimenticia',
    nicheId: 'familia',
    slug: 'pensao-alimenticia',
    title: 'Pensão Alimentícia: Direitos, Valores e Como Pedir',
    metaTitle: 'Pensão Alimentícia | Valor, Como Pedir e Execução',
    metaDescription: 'Precisa pedir pensão alimentícia para seu filho? Saiba qual o valor correto, como fazer o pedido e o que fazer se não pagarem.',
    keywords: ['pensão alimentícia', 'alimentos', 'pensão para filho', 'quanto de pensão', 'não paga pensão', 'execução de alimentos'],
    excerpt: 'Saiba como funciona a pensão alimentícia, como calcular o valor adequado, como fazer o pedido e o que fazer quando o devedor não paga.',
    content: {
      intro: 'A pensão alimentícia é um direito fundamental das crianças e adolescentes, garantindo recursos para alimentação, moradia, educação, saúde e lazer. Pode ser fixada de comum acordo ou judicialmente.',
      whatIs: 'Alimentos são valores pagos para suprir as necessidades básicas de quem não pode se sustentar. Inclui alimentação, moradia, educação, saúde, vestuário, transporte e lazer. Pode ser paga a filhos, ex-cônjuges e até pais idosos.',
      whenYouHaveRight: [
        'Filhos menores de idade (direito inquestionável)',
        'Filhos maiores que estejam estudando (até certa idade)',
        'Ex-cônjuge que necessite de auxílio temporário',
        'Parentes próximos em situação de necessidade',
      ],
      documents: [
        'Certidão de nascimento do filho',
        'Comprovantes de despesas (escola, saúde, etc.)',
        'Comprovante de renda do guardião',
        'Informações sobre renda do alimentante',
        'Comprovante de residência',
        'Documentos pessoais',
      ],
      deadlines: 'O pedido pode ser feito a qualquer momento. A pensão é devida desde a citação do devedor. Para execução por não pagamento, não há prazo.',
      faq: [
        {
          question: 'Qual o valor da pensão alimentícia?',
          answer: 'Não existe um percentual fixo em lei. O valor é calculado com base na necessidade de quem recebe e na possibilidade de quem paga. Geralmente varia de 20% a 30% do salário.',
        },
        {
          question: 'O que acontece se não pagar a pensão?',
          answer: 'O devedor pode ser executado judicialmente, ter nome negativado, salário penhorado e até ser preso (única dívida que leva à prisão civil no Brasil).',
        },
        {
          question: 'Posso pedir revisão do valor?',
          answer: 'Sim, se houve mudança significativa na situação financeira de qualquer das partes, pode-se pedir aumento, redução ou até exoneração.',
        },
        {
          question: 'Pensão pode ser descontada em folha?',
          answer: 'Sim, o juiz pode determinar o desconto diretamente no salário do alimentante, sendo repassado à conta do alimentado.',
        },
      ],
    },
    relatedActions: ['guarda', 'revisao-pensao', 'divorcio-consensual'],
    updatedAt: '2025-01-01',
  },
  {
    "id": "guarda-filhos-tipos",
    "nicheId": "familia",
    "slug": "guarda-filhos-compartilhada-unilateral",
    "title": "Guarda de Filhos: Compartilhada, Unilateral e Alternada",
    "metaTitle": "Guarda de Filhos | Compartilhada, Unilateral e Alternada",
    "metaDescription": "Separou e precisa definir a guarda? Entenda a guarda compartilhada, unilateral e alternada, a convivência, a mudança de cidade e como pedir ou revisar a guarda.",
    "keywords": [
      "guarda de filhos",
      "guarda compartilhada",
      "guarda unilateral",
      "guarda alternada",
      "direito de visita",
      "regulamentação de visitas",
      "convivência",
      "modificação de guarda"
    ],
    "excerpt": "Conheça os tipos de guarda, como o juiz decide pelo melhor interesse da criança, como funciona a convivência e quando é possível pedir a mudança da guarda.",
    "content": {
      "intro": "A definição da guarda é uma das decisões mais delicadas de uma separação. A lei brasileira adota a guarda compartilhada como regra, mas a escolha final sempre parte do melhor interesse da criança ou do adolescente. Entender os tipos de guarda e como o Judiciário decide ajuda os pais a construir um acordo realista ou a se preparar para um processo.",
      "whatIs": "Guarda é o conjunto de direitos e deveres dos pais de cuidar, proteger, educar e tomar as decisões importantes da vida dos filhos. Ela está regulada nos artigos 1.583 a 1.590 do Código Civil. A guarda não se confunde com a pensão alimentícia, nem com a residência da criança: mesmo na guarda compartilhada a criança normalmente tem uma casa de referência, e o outro genitor tem convivência ampla. O poder familiar continua com os dois pais em qualquer modalidade.",
      "sections": [
        {
          "title": "Guarda compartilhada: a regra desde 2014",
          "paragraphs": [
            "Com a Lei 13.058/2014, o artigo 1.584, §2º, do Código Civil passou a determinar que, não havendo acordo, o juiz aplique a guarda compartilhada quando ambos os pais estiverem aptos a exercer o poder familiar. Ela só não será aplicada se um dos genitores declarar que não deseja a guarda ou se houver elementos que indiquem risco à criança, como violência doméstica (regra reforçada pela Lei 14.713/2023).",
            "Na guarda compartilhada, decisões sobre escola, saúde, religião, viagens e mudança de cidade são tomadas em conjunto. O tempo de convivência deve ser dividido de forma equilibrada, considerando a rotina da criança, e o juiz fixa a cidade considerada base de moradia. Compartilhar a guarda não elimina a pensão: quem tem mais recursos continua contribuindo na proporção das possibilidades."
          ]
        },
        {
          "title": "Guarda unilateral e guarda alternada",
          "paragraphs": [
            "Na guarda unilateral, apenas um dos pais detém a guarda, e o outro mantém o direito de convivência e o dever de supervisionar os interesses do filho, podendo pedir informações e prestação de contas (art. 1.583, §5º). Ela é aplicada quando um dos pais não quer ou não pode exercer a guarda, ou quando a compartilhada não atende ao melhor interesse da criança.",
            "A guarda alternada, em que a criança muda de casa em períodos iguais e cada genitor decide sozinho enquanto está com ela, não tem previsão expressa no Código Civil e costuma ser vista com cautela pelos tribunais, pela instabilidade que pode gerar na rotina. Não confunda com a compartilhada com convivência equilibrada, que é a regra."
          ]
        },
        {
          "title": "Como o juiz decide",
          "paragraphs": [
            "O juiz analisa a rotina da criança, os vínculos afetivos, a disponibilidade de cada genitor, a escola, a saúde e, conforme a idade e maturidade, a opinião do próprio filho. Em casos de conflito, é comum a realização de estudo psicossocial por equipe técnica. Indícios de alienação parental (Lei 12.318/2010), violência ou negligência são levados em conta. Não existe preferência legal pela mãe ou pelo pai.",
            "A guarda também pode ser atribuída a terceiros, como avós ou tios, quando os pais não tiverem condições, sempre considerando o grau de parentesco e a relação de afinidade e afetividade (art. 1.584, §5º)."
          ]
        },
        {
          "title": "Mudança de cidade e revisão da guarda",
          "paragraphs": [
            "Mudar de cidade com o filho, quando isso altera a convivência, depende de concordância do outro genitor ou de autorização judicial. A mudança unilateral pode levar a pedido de modificação da guarda e, conforme o caso, ser apontada como ato de alienação parental. Viagens ao exterior exigem autorização de ambos os pais ou do juiz.",
            "A guarda pode ser revista a qualquer tempo quando houver mudança relevante das circunstâncias, como alteração de rotina, descumprimento reiterado da convivência ou situação de risco. O pedido é feito na Vara de Família, com provas da nova realidade."
          ]
        },
        {
          "title": "Acordo ou processo judicial",
          "paragraphs": [
            "Quando os pais chegam a um consenso, o acordo de guarda e convivência pode ser homologado pelo juiz, junto com o divórcio ou de forma autônoma, com participação do Ministério Público por envolver interesse de criança. Um bom acordo detalha a residência de referência, os dias de convivência, feriados, férias escolares, aniversários, viagens e a forma de comunicação entre os pais. Quanto mais claro, menor a chance de novos conflitos."
          ]
        }
      ],
      "whenYouHaveRight": [
        "Separação, divórcio ou dissolução de união estável com filhos menores",
        "Pais que nunca viveram juntos e precisam regularizar guarda e convivência",
        "Necessidade de modificar uma guarda já fixada por mudança de circunstâncias",
        "Descumprimento reiterado do regime de convivência",
        "Situações de risco, negligência ou violência contra a criança",
        "Avós e outros parentes, em situações especiais e no melhor interesse da criança"
      ],
      "documents": [
        "Certidão de nascimento dos filhos",
        "Documentos pessoais dos genitores",
        "Comprovante de residência",
        "Comprovantes de renda",
        "Documentos escolares e de saúde da criança",
        "Provas relevantes em caso de conflito (mensagens, relatórios, boletins)",
        "Laudo psicológico ou estudo psicossocial, quando houver"
      ],
      "deadlines": "Não há prazo para pedir a guarda ou a regulamentação da convivência. A revisão pode ser solicitada sempre que houver mudança relevante nas circunstâncias. Em situações de risco, é possível pedir medida de urgência ao juiz.",
      "faq": [
        {
          "question": "A guarda compartilhada é obrigatória?",
          "answer": "É a regra legal desde 2014, mesmo sem acordo, quando os dois pais estão aptos. Não se aplica se um deles declarar que não quer a guarda ou houver elementos de risco, como violência doméstica."
        },
        {
          "question": "Qual a diferença entre guarda compartilhada e alternada?",
          "answer": "Na compartilhada, os pais decidem juntos e a criança tem uma casa de referência, com convivência equilibrada. Na alternada, a criança muda de casa por períodos iguais e cada um decide sozinho no seu período; ela não está prevista no Código Civil e é pouco aplicada."
        },
        {
          "question": "A mãe tem preferência na guarda?",
          "answer": "Não. A lei não dá preferência a nenhum dos genitores. A decisão segue o melhor interesse da criança."
        },
        {
          "question": "Na guarda compartilhada ainda existe pensão?",
          "answer": "Sim. A guarda compartilhada não afasta o dever de sustento. A pensão é fixada conforme as necessidades do filho e as possibilidades de cada genitor."
        },
        {
          "question": "Posso mudar de cidade com meu filho?",
          "answer": "Se a mudança afeta a convivência, é preciso concordância do outro genitor ou autorização judicial. A mudança sem acordo pode levar a pedido de modificação da guarda."
        },
        {
          "question": "Posso perder a guarda?",
          "answer": "Em casos graves, como abandono, maus-tratos ou negligência, a guarda pode ser modificada por decisão judicial, com direito de defesa e produção de provas."
        },
        {
          "question": "Avós podem pedir guarda?",
          "answer": "Sim, em situações especiais, como falecimento ou impossibilidade dos pais, desde que demonstrem que a medida atende ao melhor interesse da criança."
        }
      ]
    },
    "relatedActions": [
      "pensao-alimenticia",
      "divorcio-consensual",
      "guarda-netos-avos"
    ],
    "updatedAt": "2026-11-05"
  },

  // CIVIL
  {
    id: 'danos-morais',
    nicheId: 'civil',
    slug: 'danos-morais',
    title: 'Danos Morais: Quando Você Tem Direito a Indenização',
    metaTitle: 'Danos Morais | Quando Posso Processar? Valores',
    metaDescription: 'Sofreu ofensa, humilhação ou constrangimento? Saiba quando você tem direito a indenização por danos morais e quanto pode receber.',
    keywords: ['danos morais', 'indenização', 'processo por danos morais', 'quanto recebo danos morais', 'ofensa', 'humilhação'],
    excerpt: 'Entenda o que caracteriza dano moral, quando você tem direito a indenização, como calcular o valor e como entrar com a ação.',
    content: {
      intro: 'O dano moral ocorre quando há lesão a direitos da personalidade, como honra, imagem, dignidade, privacidade ou intimidade. A pessoa prejudicada tem direito a uma compensação financeira.',
      whatIs: 'Dano moral é a lesão que atinge a esfera íntima e pessoal do indivíduo, causando dor, sofrimento, angústia, humilhação ou constrangimento. Não envolve prejuízo financeiro direto, mas sim emocional.',
      whenYouHaveRight: [
        'Ofensas e difamação (inclusive nas redes sociais)',
        'Negativação indevida do nome (SPC/Serasa)',
        'Cobranças vexatórias e abusivas',
        'Falha em serviços que cause transtorno grave',
        'Vazamento de dados pessoais',
        'Recusa indevida de atendimento médico',
      ],
      documents: [
        'Prints de publicações ofensivas',
        'Protocolos de reclamação',
        'Cartas de cobrança indevida',
        'Laudos médicos ou psicológicos',
        'Testemunhos',
        'Qualquer prova da situação vivida',
      ],
      deadlines: 'O prazo para entrar com ação de danos morais é de 3 anos a partir do conhecimento do fato danoso (prescrição).',
      faq: [
        {
          question: 'Quanto posso receber de indenização?',
          answer: 'Não há tabela. O juiz fixa o valor em cada caso, considerando a gravidade, a repercussão e a condição das partes.',
        },
        {
          question: 'Mero aborrecimento dá dano moral?',
          answer: 'Não. A jurisprudência diferencia mero aborrecimento (situações cotidianas) de dano moral (sofrimento intenso). Nem toda frustração gera indenização.',
        },
        {
          question: 'Posso processar por ofensa no WhatsApp?',
          answer: 'Sim, ofensas em redes sociais e aplicativos de mensagem podem configurar dano moral, especialmente se divulgadas para terceiros.',
        },
        {
          question: 'Preciso de advogado para pedir danos morais?',
          answer: 'Para causas até 20 salários mínimos no Juizado Especial, não é obrigatório. Acima disso ou na Justiça comum, é necessário advogado.',
        },
      ],
    },
    relatedActions: ['danos-materiais', 'cobranca'],
    updatedAt: '2025-01-01',
  },
  {
    id: 'cobranca',
    nicheId: 'civil',
    slug: 'cobranca',
    title: 'Ação de Cobrança: Como Recuperar Seu Dinheiro',
    metaTitle: 'Ação de Cobrança | Como Cobrar Dívida na Justiça',
    metaDescription: 'Alguém te deve dinheiro e não paga? Saiba como fazer ação de cobrança, quais documentos precisa e como recuperar o valor.',
    keywords: ['ação de cobrança', 'cobrar dívida', 'processo de cobrança', 'recuperar dinheiro', 'execução de dívida', 'título executivo'],
    excerpt: 'Aprenda como cobrar uma dívida judicialmente, quais provas são necessárias e como funciona o processo de cobrança.',
    content: {
      intro: 'Quando alguém não paga uma dívida, você tem o direito de cobrar judicialmente. A ação de cobrança permite recuperar o valor devido com juros, correção e custas processuais.',
      whatIs: 'A ação de cobrança é o processo judicial para obrigar o devedor a pagar uma dívida. Pode ser uma ação de conhecimento (prova da dívida) ou execução (quando já há título executivo).',
      whenYouHaveRight: [
        'Empréstimos não pagos',
        'Serviços prestados e não pagos',
        'Produtos vendidos e não quitados',
        'Cheques devolvidos',
        'Notas promissórias não honradas',
        'Aluguéis em atraso',
      ],
      documents: [
        'Contrato ou comprovante da dívida',
        'Recibos de pagamento parcial',
        'Mensagens comprovando a dívida',
        'Cheques devolvidos',
        'Notas promissórias',
        'Dados do devedor (nome, CPF, endereço)',
      ],
      deadlines: 'O prazo para cobrar dívidas varia: cheques (6 meses), notas promissórias (3 anos), contratos em geral (5 anos). A contagem começa do vencimento.',
      faq: [
        {
          question: 'Posso cobrar juros sobre a dívida?',
          answer: 'Sim. Incidem juros de mora (o que foi contratado ou, na falta, a taxa legal do art. 406 do Código Civil, alterado pela Lei 14.905/2024) e correção monetária desde o vencimento.',
        },
        {
          question: 'E se o devedor não tiver bens?',
          answer: 'Mesmo sem bens, a dívida continua existindo. Pode-se penhorar futuramente rendas, salário (até 30%) ou bens que o devedor adquirir.',
        },
        {
          question: 'Quanto tempo demora uma ação de cobrança?',
          answer: 'Depende do tipo de ação e da defesa do devedor. Pode variar de alguns meses a alguns anos.',
        },
        {
          question: 'Posso negativar o devedor no SPC/Serasa?',
          answer: 'Sim, desde que haja prova da dívida vencida. A negativação pode ser feita extrajudicialmente enquanto a ação tramita.',
        },
      ],
    },
    relatedActions: ['danos-morais', 'rescisao-contratual'],
    updatedAt: '2025-01-01',
  },

  // PREVIDENCIÁRIO
  // 29/12/2026 (item 120 do SEO-LOOP): arts. 15 e 16 da Emenda Constitucional 103/2019 conferidos no Planalto;
  // pontos e idade mínima progressiva passaram a trazer 2026 e 2027 lado a lado, e o artigo de 2027 virou relacionado fixo.
  {
    "id": "aposentadoria",
    "nicheId": "previdenciario",
    "slug": "aposentadoria",
    "title": "Aposentadoria pelo INSS: Regras Atuais e Regras de Transição",
    "metaTitle": "Aposentadoria INSS: Idade, Pontos e Regras de Transição",
    "metaDescription": "Entenda as regras de aposentadoria após a Reforma de 2019: idade mínima, regra dos pontos, idade progressiva, pedágios de 50% e 100% e como pedir.",
    "keywords": [
      "aposentadoria",
      "regras de transição",
      "aposentadoria por idade",
      "tempo de contribuição",
      "regra dos pontos",
      "pedágio 50%",
      "pedágio 100%",
      "reforma da previdência",
      "cálculo aposentadoria"
    ],
    "excerpt": "Guia das regras de aposentadoria após a Reforma da Previdência: regra definitiva, as cinco transições, como o valor é calculado e como escolher a melhor opção.",
    "content": {
      "intro": "A Reforma da Previdência (Emenda Constitucional 103/2019) mudou as regras de aposentadoria a partir de 13 de novembro de 2019. A aposentadoria apenas por tempo de contribuição, sem idade mínima, deixou de existir para quem começou a contribuir depois disso, mas quem já contribuía ganhou regras de transição. Escolher a regra certa pode mudar a data da aposentadoria e o valor do benefício.",
      "whatIs": "Aposentadoria é o benefício pago pelo INSS ao segurado que cumpre os requisitos de idade, tempo de contribuição e carência. Hoje existem a regra definitiva por idade, as regras de transição para quem já era segurado antes da reforma, a aposentadoria especial para atividades nocivas à saúde, a aposentadoria da pessoa com deficiência, a aposentadoria rural e a aposentadoria por incapacidade permanente. Quem completou todos os requisitos até 13/11/2019 tem direito adquirido às regras antigas.",
      "sections": [
        {
          "title": "Regra definitiva (para quem entrou depois da reforma)",
          "paragraphs": [
            "A regra permanente exige 62 anos de idade para mulheres e 65 para homens. O tempo mínimo de contribuição é de 15 anos para mulheres e de 20 anos para homens que se filiaram após a reforma. Homens já filiados antes de 13/11/2019 que se aposentam pela regra de transição por idade continuam com o mínimo de 15 anos.",
            "Trabalhadores rurais e segurados especiais mantêm idade reduzida: 55 anos para mulheres e 60 para homens, com 15 anos de atividade rural comprovada."
          ]
        },
        {
          "title": "As regras de transição",
          "paragraphs": [
            "Regra dos pontos: soma de idade e tempo de contribuição, com mínimo de 30 anos de contribuição para mulheres e 35 para homens. A pontuação sobe um ponto por ano: são 93 pontos para mulheres e 103 para homens em 2026 e 94 e 104 em 2027, até o limite de 100 pontos para mulheres, em 2033, e de 105 para homens, em 2028.",
            "Idade mínima progressiva: 30 anos de contribuição (mulher) ou 35 (homem) e uma idade mínima que aumenta seis meses por ano. A idade exigida é de 59 anos e meio para mulheres e 64 anos e meio para homens em 2026 e de 60 e 65 anos em 2027. Os homens chegam ao limite de 65 anos em 2027, e a idade das mulheres continua subindo até 62 anos, em 2031.",
            "Pedágio de 50%: vale para quem, em 13/11/2019, estava a no máximo dois anos de completar 30 (mulher) ou 35 (homem) anos de contribuição. Basta cumprir o tempo que faltava mais metade dele, sem idade mínima, mas o valor sofre a incidência do fator previdenciário.",
            "Pedágio de 100%: exige 57 anos de idade (mulher) ou 60 (homem), 30 ou 35 anos de contribuição e o dobro do tempo que faltava na data da reforma. O valor é de 100% da média salarial, o que pode compensar para quem ganha mais.",
            "Transição por idade: para quem já era segurado, a idade da mulher subiu de 60 para 62 anos até 2023 e a do homem permaneceu em 65, com 15 anos de contribuição."
          ]
        },
        {
          "title": "Como o valor é calculado",
          "paragraphs": [
            "Na maioria das regras, o INSS calcula a média de todos os salários de contribuição desde julho de 1994 e aplica 60% mais 2% por ano de contribuição que exceder 15 anos (mulheres) ou 20 anos (homens). Por exemplo, um homem com 30 anos de contribuição recebe 80% da média. As exceções são o pedágio de 100%, que paga 100% da média, e o pedágio de 50%, que usa o fator previdenciário. O benefício nunca é inferior ao salário mínimo.",
            "Desde a reforma, é possível excluir da média os salários que reduzam o valor, desde que mantido o tempo mínimo exigido, mas o tempo descartado deixa de contar para o acréscimo de 2%. Essa e outras escolhas de cálculo são o motivo pelo qual vale simular todas as regras antes de pedir."
          ]
        },
        {
          "title": "Como pedir e o que fazer se o INSS negar",
          "paragraphs": [
            "O pedido é feito pelo Meu INSS (site ou aplicativo) ou pela central 135. Antes, confira o extrato do CNIS: vínculos faltando, salários errados e períodos especiais não reconhecidos são as causas mais comuns de indeferimento ou de valor menor. A data de entrada do requerimento define o início dos pagamentos, por isso não convém adiar o pedido sem motivo.",
            "Se o pedido for negado, cabe recurso administrativo ao Conselho de Recursos da Previdência Social em 30 dias, ou ação judicial. Causas até 60 salários mínimos tramitam no Juizado Especial Federal."
          ]
        }
      ],
      "whenYouHaveRight": [
        "Regra definitiva: 62 anos (mulher) ou 65 anos (homem) com o tempo mínimo de contribuição",
        "Regra dos pontos: soma de idade e contribuição, com 30 ou 35 anos de contribuição",
        "Idade mínima progressiva com 30 ou 35 anos de contribuição",
        "Pedágio de 50% para quem estava a até 2 anos de completar o tempo em 2019",
        "Pedágio de 100% com 57 anos (mulher) ou 60 anos (homem)",
        "Aposentadoria especial para atividades nocivas à saúde",
        "Aposentadoria rural com idade reduzida",
        "Direito adquirido para quem completou os requisitos até 13/11/2019"
      ],
      "documents": [
        "Documento de identidade e CPF",
        "Extrato do CNIS atualizado",
        "Todas as carteiras de trabalho",
        "Carnês e comprovantes de contribuição como autônomo ou facultativo",
        "Certidão de Tempo de Contribuição, se houve serviço público",
        "PPP e laudos técnicos para períodos especiais",
        "Documentos de atividade rural, se for o caso"
      ],
      "deadlines": "Não há prazo para pedir aposentadoria, e os pagamentos começam na data do requerimento. O INSS deve observar os prazos de análise fixados no acordo homologado pelo STF, que variam conforme o benefício. Se o pedido for negado, o recurso administrativo deve ser apresentado em 30 dias. Na Justiça, as parcelas atrasadas prescrevem em 5 anos.",
      "faq": [
        {
          "question": "Qual a idade mínima para se aposentar hoje?",
          "answer": "Na regra definitiva, 62 anos para mulheres e 65 para homens. Nas regras de transição, a idade pode ser menor, como na idade progressiva (60 anos para mulheres e 65 para homens em 2027; em 2026, 59 anos e meio e 64 anos e meio) ou no pedágio de 50%, que não tem idade mínima."
        },
        {
          "question": "Ainda existe aposentadoria só por tempo de contribuição?",
          "answer": "Para quem se filiou depois da reforma, não. Quem já contribuía antes pode usar as transições; a do pedágio de 50% é a única sem idade mínima, mas com fator previdenciário."
        },
        {
          "question": "O que é a regra dos pontos?",
          "answer": "É a soma da idade com o tempo de contribuição. Em 2027, são exigidos 94 pontos para mulheres e 104 para homens (em 2026, 93 e 103), com mínimo de 30 e 35 anos de contribuição. A exigência sobe um ponto por ano, até 100 pontos para mulheres e 105 para homens."
        },
        {
          "question": "Quanto vou receber?",
          "answer": "Em regra, 60% da média de todos os salários desde 1994, mais 2% por ano que passar de 15 anos (mulher) ou 20 anos (homem) de contribuição. O pedágio de 100% paga 100% da média."
        },
        {
          "question": "Como saber qual regra é melhor para mim?",
          "answer": "É preciso simular todas as regras com o CNIS corrigido, comparando data e valor. O Meu INSS faz uma simulação básica, e um advogado previdenciário pode conferir períodos que o INSS deixou de considerar."
        },
        {
          "question": "O INSS negou minha aposentadoria. E agora?",
          "answer": "Você pode recorrer ao Conselho de Recursos da Previdência Social em 30 dias ou ajuizar ação. Antes, verifique o motivo da negativa e se faltou algum documento ou período no CNIS."
        }
      ]
    },
    "relatedActions": [
      "simulacao-aposentadoria",
      "aposentadoria-especial",
      "revisao-aposentadoria"
    ],
    "relacionadosFixos": ["previdenciario/aposentadoria-2026-regras"],
    "updatedAt": "2026-12-29"
  },
  // Reescrito em 29/12/2026 (item 202 do SEO-LOOP), juntando a expansão de novembro (que saiu de
  // article-expansions/previdenciario.ts) e corrigindo "O benefício é retroativo à data do agendamento ou DII" e o
  // "Não" seco sobre trabalhar recebendo o benefício. Título, palavras-chave e resumo ficaram iguais de propósito:
  // escolhem os relacionados e as perguntas das outras páginas.
  // Conferidos em 29/12/2026 no Planalto: Lei 8.213/1991, arts. 15 (II e §§ 1º e 2º), 25, I, 26, II, 29, § 10, 33,
  // 59 (caput e § 1º), 60 (caput e §§ 1º, 3º, 6º a 10, 11-A, 11-F a 11-I e 15), 61, 118 e 151; Lei 8.036/1990,
  // art. 15, § 5º. No DOU:
  // Portarias Conjuntas MPS/INSS 13/2026 (arts. 2º, 3º, 6º e 9º), 14/2026, 43/2026 e 54/2026.
  {
    id: 'auxilio-doenca',
    nicheId: 'previdenciario',
    slug: 'auxilio-doenca',
    title: 'Auxílio-Doença: Como Pedir e Quando Você Tem Direito',
    metaTitle: "Auxílio-doença: quem tem direito, como pedir e o valor",
    metaDescription:
      "Auxílio-doença (auxílio por incapacidade temporária): quem tem direito, carência, como pedir no Meu INSS, quanto se recebe e o que fazer se o INSS negar.",
    keywords: ['auxílio-doença', 'benefício por incapacidade', 'perícia INSS', 'afastamento doença', 'recurso auxílio-doença', 'BPC incapacidade'],
    excerpt: 'Entenda como funciona o auxílio-doença, quais os requisitos, como agendar a perícia e o que fazer se o benefício for negado.',
    content: {
      intro:
        "Em resumo: o auxílio-doença, hoje chamado de auxílio por incapacidade temporária, é pago pelo INSS a quem fica incapaz para o trabalho ou para a atividade habitual por mais de 15 dias seguidos (Lei 8.213/1991, art. 59). Em regra, exige qualidade de segurado e 12 contribuições de carência, dispensadas em acidente de qualquer natureza, em doença profissional ou do trabalho e nas doenças graves da lista legal (arts. 25, I, e 26, II). O empregado recebe da empresa os primeiros 15 dias, e o INSS paga a partir do 16º; se o pedido for feito com mais de 30 dias de afastamento, o benefício conta da data do pedido (art. 60, caput e § 1º). O valor é de 91% do salário de benefício, limitado à média dos últimos 12 salários de contribuição (arts. 61 e 29, § 10).",
      whatIs:
        "É o benefício do INSS para quem fica temporariamente incapaz de trabalhar por doença ou acidente. Hoje o INSS e as leis mais novas o chamam de auxílio por incapacidade temporária (Lei 8.213/1991, art. 60, § 11-F), mas as regras são as mesmas. O pedido é feito pelo Meu INSS ou pelo telefone 135, e a incapacidade é avaliada pela Perícia Médica Federal, na perícia, presencial ou por telemedicina, ou na análise dos documentos médicos enviados (art. 60, § 11-A).",
      whenYouHaveRight: [
        "Incapacidade para o trabalho ou para a atividade habitual por mais de 15 dias seguidos (Lei 8.213/1991, art. 59)",
        "Qualidade de segurado: estar contribuindo ou dentro do período de graça, de 12 a 36 meses depois da última contribuição, conforme o caso (art. 15)",
        "Carência de 12 contribuições mensais, dispensada em acidente de qualquer natureza, em doença profissional ou do trabalho e nas doenças graves da lista legal (arts. 25, I, 26, II, e 151)",
        "Doença ou lesão que não seja anterior à filiação ao INSS, salvo se a incapacidade vier da progressão ou do agravamento dela (art. 59, § 1º)",
      ],
      documents: [
        "Documento oficial com foto",
        "Atestado ou laudo com nome, data, a doença ou o CID, assinatura e registro do profissional no conselho",
        "Exames, receitas e relatórios de tratamento",
        "Carteira de trabalho, carnês ou outros comprovantes de contribuição",
        "Comunicação de Acidente de Trabalho (CAT), se a doença ou o acidente tiver relação com o trabalho",
      ],
      deadlines:
        "O empregado pede o benefício a partir do 16º dia de afastamento; se pedir com mais de 30 dias de afastamento, recebe só a partir da data do pedido (Lei 8.213/1991, art. 60, § 1º). O benefício concedido sem data de término acaba em 120 dias, salvo pedido de prorrogação (art. 60, § 9º), que deve ser feito antes da data marcada para o fim. Contra a decisão do INSS, o recurso tem prazo de 30 dias (na análise documental, Portaria Conjunta MPS/INSS 13/2026, art. 9º); se a negativa veio da análise só dos documentos, dá para pedir a reanálise em até 10 dias, antes do recurso (Portaria Conjunta MPS/INSS 54/2026).",
      faq: [
        {
          question: "Desde quando o INSS paga o auxílio-doença?",
          answer:
            "Para o empregado, a partir do 16º dia de afastamento, porque os primeiros 15 dias são pagos pela empresa; para os demais segurados, desde o início da incapacidade (Lei 8.213/1991, art. 60, caput e § 3º). Se o pedido for feito com mais de 30 dias de afastamento, o benefício conta da data do pedido (art. 60, § 1º). Por isso não vale esperar para pedir.",
        },
        {
          question: "Preciso de carência para o auxílio-doença?",
          answer:
            "Em regra, 12 contribuições mensais (art. 25, I). A carência é dispensada em acidente de qualquer natureza, em doença profissional ou do trabalho e nas doenças graves da lista legal, como tuberculose ativa, hanseníase, câncer (neoplasia maligna), cardiopatia grave, esclerose múltipla, doença de Parkinson e aids, se a doença surgiu depois da filiação ao INSS (arts. 26, II, e 151).",
        },
        {
          question: "Posso pedir sem perícia presencial?",
          answer:
            "Sim, pela análise documental: o Meu INSS permite enviar atestado ou laudo, e o INSS pode conceder só com ele. A lei limita a 30 dias o benefício concedido assim e exige perícia, presencial ou por telemedicina, para prazos maiores, mas o governo pode ampliar esse limite por prazo determinado (Lei 8.213/1991, art. 60, §§ 11-F, 11-G e 11-I). Desde março de 2026, a soma dos benefícios concedidos só por documentos, mesmo em pedidos separados, pode chegar a 90 dias, ampliação prorrogada por 365 dias em setembro de 2026 (Portarias Conjuntas MPS/INSS 13/2026, 14/2026 e 43/2026). Se o documento não bastar, ou se o limite já foi atingido, o pedido vai para a perícia.",
        },
        {
          question: "O INSS negou. O que fazer?",
          answer:
            "Leia o motivo no Meu INSS. Se a negativa veio da análise só dos documentos, dá para pedir a reanálise em até 10 dias da ciência da decisão, com documentos novos; quem recorre antes perde essa opção (Portaria Conjunta MPS/INSS 54/2026), e um novo pedido só por documentos é aceito 30 dias depois da decisão (Portaria Conjunta MPS/INSS 13/2026, art. 6º, VI). Nos demais casos, cabe recurso à Junta de Recursos em 30 dias ou ação no Juizado Especial Federal, onde um perito nomeado pelo juiz faz novo exame.",
        },
        {
          question: "O benefício vai acabar e eu continuo doente. O que fazer?",
          answer:
            "Peça a prorrogação pelo Meu INSS ou pelo telefone 135 antes da data marcada para o fim do benefício. Sem data marcada, ele acaba em 120 dias, salvo pedido de prorrogação (art. 60, § 9º). Se a data passou, faça um novo pedido com laudos atualizados.",
        },
        {
          question: "Posso trabalhar recebendo auxílio-doença?",
          answer:
            "Quem volta a exercer atividade que garanta o seu sustento pode ter o benefício cancelado a partir do retorno (art. 60, § 6º). Quem tem mais de uma atividade e passa a exercer outra, diferente da que gerou o benefício, tem a incapacidade avaliada em cada uma delas (art. 60, § 7º). Se você se sentir apto antes da data prevista, peça o fim do benefício pelo Meu INSS ou pelo 135.",
        },
        {
          question: "Qual a diferença entre o auxílio-doença comum e o acidentário?",
          answer:
            "O acidentário é concedido quando a incapacidade vem de acidente do trabalho ou de doença ocupacional. Nele, a carência é dispensada (art. 26, II), a empresa continua depositando o FGTS durante a licença (Lei 8.036/1990, art. 15, § 5º) e o empregado tem a manutenção do contrato por no mínimo 12 meses depois do fim do benefício (Lei 8.213/1991, art. 118). Se o INSS concedeu como comum algo que tem relação com o trabalho, dá para pedir a revisão, com a CAT e os laudos.",
        },
        {
          question: "Desempregado tem direito ao auxílio-doença?",
          answer:
            "Sim, se ainda tiver a qualidade de segurado. Depois da última contribuição, ela se mantém por 12 meses, por 24 meses para quem pagou mais de 120 contribuições sem perder essa qualidade, e por mais 12 meses para o desempregado que comprova essa situação no registro próprio do Ministério do Trabalho (art. 15, II e §§ 1º e 2º).",
        },
        {
          question: "Quem tem aids, Alzheimer, Parkinson ou ELA precisa passar por reavaliação?",
          answer:
            "Não. O INSS pode convocar quem recebe o benefício para reavaliar as condições a qualquer momento (art. 60, § 10), mas os segurados com síndrome da imunodeficiência adquirida, doença de Alzheimer, doença de Parkinson e esclerose lateral amiotrófica são dispensados dessa reavaliação (art. 60, § 15, incluído pela Lei 15.157/2025).",
        },
        {
          question: "Quanto vou receber?",
          answer:
            "91% do salário de benefício, que é calculado sobre os salários de contribuição, mas o valor não pode passar da média dos últimos 12 salários de contribuição (arts. 61 e 29, § 10). O benefício nunca é menor que o salário mínimo nem maior que o teto do INSS (art. 33).",
        },
      ],
      sections: [
        {
          title: "Passo a passo para pedir pelo Meu INSS",
          paragraphs: [
            "Entre no site ou no aplicativo Meu INSS com a conta gov.br, procure por benefício por incapacidade e faça o pedido. O sistema permite enviar os documentos médicos para a análise documental ou agendar a perícia. Pelo telefone 135, o pedido fica pendente até você anexar os documentos (Portaria Conjunta MPS/INSS 13/2026, art. 1º, § 3º).",
            "O atestado ou laudo deve estar legível e sem rasuras e trazer a sua identificação, a data de emissão, a doença por extenso ou o CID, a assinatura do profissional e a identificação dele, com nome e registro no conselho, ou carimbo (Portaria Conjunta MPS/INSS 13/2026, art. 2º). O prazo estimado de afastamento não é obrigatório, mas ajuda na análise. Depois, acompanhe o pedido em Consultar pedidos, onde aparece a data prevista para o fim do benefício.",
          ],
        },
        {
          title: "Como preparar o laudo médico",
          paragraphs: [
            "A perícia não avalia só a doença: avalia se ela impede o seu trabalho ou a sua atividade habitual. Por isso, o laudo deve explicar a relação entre o problema de saúde e a função que você exerce. Um pedreiro com hérnia de disco tem limitações diferentes das de um atendente de telemarketing com o mesmo diagnóstico.",
            "Peça ao seu médico que descreva sintomas, limitações (não pode carregar peso, não pode ficar muito tempo em pé, não pode dirigir), tratamento em curso, medicamentos e prazo previsto de recuperação. Exames de imagem, receitas e relatórios de fisioterapia ou de psicoterapia ajudam a mostrar a evolução do quadro.",
          ],
        },
        {
          title: "Quanto se recebe e o que muda no acidente de trabalho",
          paragraphs: [
            "O valor é de 91% do salário de benefício, sem passar da média dos últimos 12 salários de contribuição, e nunca fica abaixo do salário mínimo nem acima do teto do INSS (Lei 8.213/1991, arts. 61, 29, § 10, e 33).",
            "Quando a incapacidade vem de acidente do trabalho ou de doença ocupacional, o benefício é acidentário: a empresa continua depositando o FGTS durante a licença (Lei 8.036/1990, art. 15, § 5º) e o empregado tem a manutenção do contrato por no mínimo 12 meses depois do fim do benefício (Lei 8.213/1991, art. 118).",
          ],
        },
        {
          title: "Motivos de negativa que dá para evitar",
          paragraphs: [
            "Entre os motivos de negativa estão o atestado sem CID ou sem a identificação do profissional, a perda da qualidade de segurado por ficar muito tempo sem contribuir (o período de graça vai de 12 a 36 meses, conforme o caso), a doença anterior à filiação ao INSS e a falta à perícia sem justificativa.",
            "Também é um erro voltar a trabalhar e continuar recebendo, porque o benefício pode ser cancelado a partir do retorno e os valores podem ser cobrados. Se o benefício acabou e você ainda não consegue trabalhar, junte laudos atualizados e faça um novo pedido, a reanálise, o recurso ou a ação judicial, conforme o caso.",
          ],
        },
        {
          title: "Quando vale pedir uma análise",
          paragraphs: [
            "Vale conferir o caso quando o INSS nega mesmo com laudos claros, quando há dúvida sobre a qualidade de segurado, quando o benefício deveria ser acidentário ou quando a incapacidade parece permanente, caso em que pode caber a aposentadoria por incapacidade permanente. Na Justiça Federal, a perícia é feita por um médico nomeado pelo juiz, e o segurado pode apresentar perguntas ao perito e os laudos do seu médico.",
          ],
        },
      ],
      titulos: { quando: "Quem tem direito ao auxílio-doença", documentos: "Documentos para o pedido", prazos: "Prazos do pedido, da prorrogação e do recurso" },
    },
    relatedActions: ['aposentadoria', 'bpc-loas'],
    updatedAt: '2026-12-29',
  },
  // Revisto em 28/12/2026: Lei 8.742/1993, arts. 20 (caput e §§ 1º, 3º, 3º-A, 12, 12-A e 15), 21 e 37,
  // e Decreto 13.219/2026 (salário mínimo de 2027), conferidos no Planalto.
  {
    id: 'bpc-loas',
    nicheId: 'previdenciario',
    slug: 'bpc-loas',
    title: 'BPC/LOAS em 2027: Valor, Limite de Renda e Quem Tem Direito (Idoso e Pessoa com Deficiência)',
    metaTitle: 'BPC/LOAS 2027: valor de R$ 1.743 e limite de renda',
    metaDescription: 'BPC/LOAS 2027: R$ 1.743,00 por mês ao idoso de 65 anos ou mais e à pessoa com deficiência. Renda por pessoa de até R$ 435,75, CadÚnico e como pedir.',
    keywords: ['BPC', 'LOAS', 'BPC 2027', 'valor do BPC 2027', 'LOAS 2027', 'limite de renda BPC', 'benefício assistencial', 'salário mínimo idoso', 'benefício deficiente', 'baixa renda INSS'],
    excerpt: 'O BPC/LOAS paga um salário mínimo por mês, R$ 1.743,00 a partir de 1º de janeiro de 2027, ao idoso com 65 anos ou mais e à pessoa com deficiência de baixa renda. Veja o limite de renda e como pedir.',
    content: {
      intro: 'O Benefício de Prestação Continuada (BPC), previsto na Lei Orgânica da Assistência Social (LOAS), garante um salário mínimo mensal ao idoso com 65 anos ou mais e à pessoa com deficiência que comprovem não ter meios de se manter nem de ser mantidos pela família (art. 20 da Lei 8.742/1993). A partir de 1º de janeiro de 2027, o valor é de R$ 1.743,00, o novo salário mínimo (Decreto 13.219/2026); em 2026, era R$ 1.621,00. O limite de renda é de 1/4 do salário mínimo por pessoa da família: até R$ 435,75 em 2027 (R$ 405,25 em 2026).',
      whatIs: 'É um benefício assistencial (não é aposentadoria) que paga um salário mínimo mensal a quem não pode se sustentar nem ser sustentado pela família. Não exige contribuição ao INSS.',
      whenYouHaveRight: [
        'Idosos com 65 anos ou mais em baixa renda',
        'Pessoas com deficiência de qualquer idade em baixa renda',
        'Renda por pessoa da família igual ou inferior a 1/4 do salário mínimo: até R$ 435,75 em 2027 (art. 20, § 3º)',
        'Inscrição no CPF e no Cadastro Único, mantida atualizada (art. 20, § 12)',
      ],
      documents: [
        'Documentos pessoais de todos da família',
        'Comprovantes de renda de todos',
        'Comprovante de residência',
        'Laudos médicos (se deficiência)',
        'Número do CadÚnico/NIS',
        'Biometria cadastrada na Carteira de Identidade Nacional, no título de eleitor ou na CNH, que a lei passou a pedir em 2024 (art. 20, § 12-A)',
        'Receitas e relatórios médicos',
      ],
      deadlines: 'A lei manda pagar o benefício em até 45 dias depois de cumpridas as exigências, com toda a documentação apresentada (art. 37 da Lei 8.742/1993); na prática, a análise depende da fila do INSS e, no BPC da pessoa com deficiência, da perícia médica e da avaliação social. Se o pedido for negado, dá para recorrer em 30 dias ou entrar com ação na Justiça Federal. Depois de concedido, o benefício é revisto a cada 2 anos (art. 21).',
      faq: [
        {
          question: 'Qual o valor do BPC/LOAS em 2027?',
          answer: 'R$ 1.743,00 por mês a partir de 1º de janeiro de 2027, porque o benefício é de um salário mínimo (art. 20 da Lei 8.742/1993 e Decreto 13.219/2026). Em 2026, era R$ 1.621,00. Mais de uma pessoa da mesma família pode receber, se cada uma cumprir os requisitos (art. 20, § 15).',
        },
        {
          question: 'Qual o limite de renda do BPC em 2027?',
          answer: 'A renda mensal por pessoa da família precisa ser igual ou inferior a 1/4 do salário mínimo (art. 20, § 3º, da Lei 8.742/1993): até R$ 435,75 em 2027 e R$ 405,25 em 2026. Some a renda de todos os que moram na mesma casa e entram no conceito de família (art. 20, §§ 1º e 3º-A) e divida pelo número dessas pessoas. Exemplo: casa com 4 pessoas e renda total de R$ 1.700,00 dá R$ 425,00 por pessoa, dentro do limite de 2027.',
        },
        {
          question: 'Preciso ter contribuído ao INSS?',
          answer: 'Não, o BPC é um benefício assistencial que independe de contribuição. Por isso, não dá direito a 13º salário nem deixa pensão para dependentes.',
        },
        {
          question: 'O que conta como renda familiar?',
          answer: 'Conta a renda de todos que moram na mesma casa: salários, benefícios, pensões, aposentadorias. Alguns programas como Bolsa Família não contam.',
        },
        {
          question: 'Deficiência temporária dá direito?',
          answer: 'Não, a deficiência deve ser de longo prazo (2 anos ou mais) ou permanente, com impedimento para participação plena na sociedade.',
        },
        {
          question: 'Se eu trabalhar, perco o BPC?',
          answer: 'Pode perder, mas há regras de transição. Para pessoas com deficiência, o benefício pode ser suspenso e retomado se perder o emprego.',
        },
      ],
    },
    relatedActions: ['auxilio-doenca', 'pensao-morte'],
    relacionadosFixos: ["previdenciario/o-que-muda-em-2027-inss-e-trabalho", "previdenciario/calendario-inss-2027", "previdenciario/bpc-loas-negado-o-que-fazer"],
    updatedAt: '2026-12-28',
  },

  // PENAL
  {
    "id": "prisao-flagrante",
    "nicheId": "penal",
    "slug": "prisao-flagrante-direitos",
    "title": "Prisão em Flagrante: Direitos do Preso e o Que a Família Deve Fazer",
    "metaTitle": "Prisão em Flagrante | Direitos, Audiência de Custódia e Fiança",
    "metaDescription": "Familiar preso em flagrante? Entenda os direitos do preso, a audiência de custódia, a fiança, a liberdade provisória e o que fazer nas primeiras horas.",
    "keywords": [
      "prisão em flagrante",
      "preso em flagrante",
      "audiência de custódia",
      "direitos do preso",
      "liberdade provisória",
      "fiança",
      "relaxamento de prisão",
      "advogado criminal"
    ],
    "excerpt": "Entenda o que é o flagrante, os direitos de quem é preso, como funciona a audiência de custódia e quais são os caminhos para a liberdade.",
    "content": {
      "intro": "A prisão em flagrante costuma pegar a família de surpresa, normalmente à noite ou no fim de semana. As primeiras horas são decisivas: é nelas que se lavra o auto de prisão, se decide sobre fiança na delegacia e se prepara a audiência de custódia. Conhecer os direitos do preso e os passos seguintes ajuda a agir com calma e a evitar erros.",
      "whatIs": "O artigo 302 do Código de Processo Penal considera em flagrante quem está cometendo a infração, quem acaba de cometê-la, quem é perseguido logo após em situação que faça presumir ser o autor, e quem é encontrado logo depois com instrumentos, armas ou objetos que façam presumir a autoria. A prisão em flagrante pode ser feita sem ordem judicial, mas precisa seguir o procedimento legal e é obrigatoriamente analisada por um juiz.",
      "sections": [
        {
          "title": "Direitos de quem é preso",
          "paragraphs": [
            "A Constituição garante ao preso o direito de permanecer em silêncio, de ser informado de seus direitos, de ter a assistência da família e de advogado, e de conhecer a identidade de quem o prendeu (art. 5º, LXII a LXIV). A prisão deve ser comunicada imediatamente ao juiz e à família ou pessoa indicada. O preso também tem direito à integridade física e moral, e o uso de algemas só é admitido nas hipóteses da Súmula Vinculante 11 do STF.",
            "O silêncio não pode ser interpretado em prejuízo da defesa. A orientação mais segura é não dar versão dos fatos antes de conversar reservadamente com um advogado, que tem direito de acesso ao preso e aos autos do flagrante."
          ]
        },
        {
          "title": "Na delegacia: auto de prisão e nota de culpa",
          "paragraphs": [
            "O delegado ouve o condutor, as testemunhas e o preso, e lavra o auto de prisão em flagrante. Em até 24 horas, o auto deve ser encaminhado ao juiz e, se o preso não tiver advogado, à Defensoria Pública, e o preso recebe a nota de culpa com o motivo da prisão (art. 306 do CPP).",
            "Nos crimes com pena máxima de até 4 anos, o próprio delegado pode arbitrar fiança (art. 322). Nas infrações de menor potencial ofensivo, com pena máxima de até 2 anos, em regra é lavrado termo circunstanciado e a pessoa é liberada se se comprometer a comparecer ao Juizado (Lei 9.099/1995)."
          ]
        },
        {
          "title": "Audiência de custódia: as três decisões possíveis",
          "paragraphs": [
            "O artigo 310 do CPP determina que o juiz, em até 24 horas após a prisão, realize audiência de custódia com a presença do preso, do Ministério Público e da defesa; desde a Lei 15.358/2026, ela é feita por videoconferência em tempo real. Nela, o juiz deve relaxar a prisão se for ilegal; converter o flagrante em preventiva, apenas se presentes os requisitos do artigo 312 e se as medidas cautelares não bastarem; ou conceder liberdade provisória, com ou sem fiança e com ou sem medidas cautelares, como comparecimento periódico em juízo ou monitoração eletrônica.",
            "A audiência não discute se a pessoa é culpada, mas a legalidade da prisão, eventuais abusos e a necessidade de manter alguém preso. Por isso, documentos que mostrem residência fixa, trabalho e vínculos familiares ajudam a defesa a demonstrar que a liberdade não oferece risco ao processo."
          ]
        },
        {
          "title": "O que a família pode fazer nas primeiras horas",
          "paragraphs": [
            "Descubra em qual delegacia a pessoa está e o número do procedimento. Reúna documento de identidade, comprovante de residência, carteira de trabalho ou declaração do empregador, certidões de nascimento de filhos e receitas ou laudos de saúde, se houver. Procure um advogado criminal ou a Defensoria Pública. Evite conversar sobre os fatos por telefone ou mensagens e não entregue objetos ou valores sem orientação.",
            "Se a prisão for mantida, a defesa pode pedir revogação da preventiva ao juiz e, sendo o caso, impetrar habeas corpus no tribunal. Cada caso é diferente, e não há como garantir o resultado: a decisão depende do crime imputado, dos antecedentes e das provas."
          ]
        }
      ],
      "whenYouHaveRight": [
        "Permanecer em silêncio sem que isso prejudique a defesa",
        "Ter advogado ou defensor desde a prisão, com entrevista reservada",
        "Comunicação imediata da prisão à família e ao juiz",
        "Receber a nota de culpa em até 24 horas",
        "Audiência de custódia em até 24 horas",
        "Relaxamento da prisão se o flagrante for ilegal",
        "Liberdade provisória, com ou sem fiança, quando cabível",
        "Integridade física e moral, sem tortura ou maus-tratos"
      ],
      "documents": [
        "Documento de identidade do preso",
        "Comprovante de residência fixa",
        "Comprovante de trabalho ou declaração do empregador",
        "Certidões de nascimento de filhos e prova de dependentes",
        "Laudos ou receitas, se houver problema de saúde",
        "Certidão de antecedentes",
        "Cópia do auto de prisão em flagrante, obtida pelo advogado"
      ],
      "deadlines": "O auto de prisão deve ser enviado ao juiz em até 24 horas, com entrega da nota de culpa ao preso no mesmo prazo, e a audiência de custódia deve ocorrer em até 24 horas após a prisão (arts. 306 e 310 do CPP). A partir daí, a defesa pode pedir a revogação de eventual preventiva a qualquer tempo.",
      "faq": [
        {
          "question": "Posso ficar em silêncio durante a prisão?",
          "answer": "Sim, é direito constitucional, e o silêncio não pode ser usado contra você. O recomendado é falar sobre os fatos apenas depois de conversar com o advogado."
        },
        {
          "question": "O que é audiência de custódia?",
          "answer": "É a apresentação do preso ao juiz em até 24 horas, com Ministério Público e defesa, para verificar a legalidade da prisão e decidir entre relaxamento, liberdade provisória ou preventiva."
        },
        {
          "question": "Posso pagar fiança e sair?",
          "answer": "Depende do crime. Em crimes com pena máxima de até 4 anos, o delegado pode fixar fiança. Nos demais, quem decide é o juiz. Crimes como racismo, tortura, tráfico, terrorismo e hediondos são inafiançáveis, o que não impede a liberdade provisória sem fiança."
        },
        {
          "question": "Quando a prisão em flagrante é ilegal?",
          "answer": "Quando não há situação de flagrante prevista no art. 302 do CPP, quando o procedimento legal não é respeitado, quando o flagrante é forjado ou provocado, ou quando há abuso na abordagem. Nesses casos, a defesa pede o relaxamento."
        },
        {
          "question": "O que é liberdade provisória?",
          "answer": "É a soltura enquanto o processo tramita, com ou sem fiança, podendo vir acompanhada de medidas cautelares como comparecimento em juízo, proibição de contato ou tornozeleira."
        },
        {
          "question": "Crime de menor potencial ofensivo leva à prisão?",
          "answer": "Em regra não. Para infrações com pena máxima de até 2 anos, lavra-se termo circunstanciado e a pessoa é liberada se assumir o compromisso de comparecer ao Juizado."
        }
      ]
    },
    "relatedActions": [
      "habeas-corpus",
      "acompanhamento-delegacia"
    ],
    "updatedAt": "2026-11-08"
  },
  {
    "id": "habeas-corpus",
    "nicheId": "penal",
    "slug": "habeas-corpus",
    "title": "Habeas Corpus: Quando e Como Pedir a Liberdade",
    "metaTitle": "Habeas Corpus | Quando Cabe e Como Pedir Liberdade",
    "metaDescription": "Prisão ilegal, sem fundamentação ou com excesso de prazo? Entenda quando cabe habeas corpus, preventivo ou liberatório, quem pode impetrar e como é julgado.",
    "keywords": [
      "habeas corpus",
      "pedido de liberdade",
      "prisão ilegal",
      "prisão preventiva",
      "excesso de prazo",
      "habeas corpus preventivo",
      "liminar habeas corpus",
      "soltura"
    ],
    "excerpt": "O habeas corpus é a ação constitucional que protege a liberdade de locomoção. Entenda quando cabe, quem pode impetrar, como é julgado e seus limites.",
    "content": {
      "intro": "O habeas corpus é a garantia constitucional mais conhecida da liberdade. Ele serve para fazer cessar, ou impedir, qualquer prisão ou ameaça de prisão ilegal ou abusiva. Por envolver a liberdade, tem tramitação prioritária e pode ser decidido por liminar. Mas não é um recurso para qualquer insatisfação com o processo: tem hipóteses próprias e limites.",
      "whatIs": "Previsto no artigo 5º, LXVIII, da Constituição e nos artigos 647 a 667 do Código de Processo Penal, o habeas corpus é concedido sempre que alguém sofrer ou se achar ameaçado de sofrer violência ou coação em sua liberdade de locomoção, por ilegalidade ou abuso de poder. Quem impetra é chamado de impetrante, a pessoa beneficiada é o paciente, e a autoridade responsável pela coação é a autoridade coatora. É gratuito e pode ser impetrado por qualquer pessoa, inclusive sem advogado.",
      "sections": [
        {
          "title": "As hipóteses do artigo 648 do CPP",
          "paragraphs": [
            "A lei considera a coação ilegal quando não houver justa causa; quando alguém estiver preso por mais tempo do que a lei determina; quando quem ordenou a coação não tiver competência; quando houver cessado o motivo que autorizou a coação; quando não se admitir fiança nos casos em que a lei a permite; quando o processo for manifestamente nulo; e quando estiver extinta a punibilidade.",
            "Na prática, os casos mais comuns são prisão preventiva sem fundamentação concreta (art. 315 do CPP), prisão quando bastariam medidas cautelares alternativas (art. 319), excesso de prazo na formação da culpa, falta de revisão periódica da preventiva a cada 90 dias (art. 316, parágrafo único) e prisão por fato que não constitui crime."
          ]
        },
        {
          "title": "Preventivo ou liberatório",
          "paragraphs": [
            "O habeas corpus liberatório (ou repressivo) é usado quando a prisão já aconteceu, e busca a soltura. O preventivo é usado quando há ameaça concreta e iminente de prisão ilegal, e o resultado é um salvo-conduto. A ameaça precisa ser real: um temor genérico de ser preso não basta.",
            "Também é possível usar o habeas corpus para trancar inquérito ou ação penal sem justa causa, desde que a ilegalidade seja demonstrada de plano, sem necessidade de produzir provas."
          ]
        },
        {
          "title": "Quem julga e os limites",
          "paragraphs": [
            "A competência depende da autoridade coatora. Contra ato de delegado, o pedido vai ao juiz de primeiro grau; contra ato de juiz, ao Tribunal de Justiça ou ao Tribunal Regional Federal; contra ato desses tribunais, ao Superior Tribunal de Justiça; e, em hipóteses previstas na Constituição, ao Supremo Tribunal Federal. A Súmula 691 do STF, como regra, impede o Supremo de conhecer habeas corpus contra decisão que apenas negou liminar em tribunal superior, salvo flagrante ilegalidade.",
            "O habeas corpus não admite dilação probatória: a prova da ilegalidade deve vir pronta, com cópia da decisão de prisão e dos documentos do processo. Ele também não substitui, em regra, o recurso próprio, embora os tribunais possam conceder a ordem de ofício quando constatam ilegalidade evidente."
          ]
        },
        {
          "title": "O que deve constar no pedido",
          "paragraphs": [
            "O artigo 654 do CPP exige o nome do paciente e de quem exerce a coação, a descrição da ameaça ou da prisão, as razões da ilegalidade e a assinatura do impetrante. Embora qualquer pessoa possa impetrar, o pedido técnico, com cópia integral das decisões e argumentos baseados na jurisprudência atual, aumenta a chance de ser bem compreendido. A defesa deve também avaliar, em paralelo, pedidos ao próprio juiz da causa, como revogação da preventiva ou liberdade provisória, que às vezes são mais rápidos."
          ]
        },
        {
          "title": "Habeas corpus e outros pedidos da defesa",
          "paragraphs": [
            "O habeas corpus convive com outros instrumentos. Ao juiz da causa, a defesa pode pedir o relaxamento da prisão ilegal, a revogação da preventiva quando os motivos desaparecem, a substituição por medidas cautelares e, em situações de saúde ou de responsabilidade por filhos pequenos, a prisão domiciliar (arts. 317 e 318 do CPP). Esses pedidos muitas vezes resolvem a situação mais rápido, e uma eventual negativa abre caminho para o habeas corpus no tribunal.",
            "Também é possível usar o habeas corpus em favor de várias pessoas na mesma situação, o chamado habeas corpus coletivo, já admitido pelo STF, por exemplo, em favor de gestantes e mães de crianças presas preventivamente (HC 143.641). A escolha do instrumento adequado e o momento certo de usá-lo fazem parte da estratégia da defesa."
          ]
        }
      ],
      "whenYouHaveRight": [
        "Prisão preventiva sem fundamentação concreta",
        "Prisão quando medidas cautelares alternativas seriam suficientes",
        "Excesso de prazo na prisão provisória ou na formação da culpa",
        "Prisão sem ordem judicial válida e fora das hipóteses de flagrante",
        "Prisão decretada por autoridade incompetente",
        "Falta de revisão periódica da preventiva",
        "Ameaça concreta de prisão ilegal (habeas corpus preventivo)",
        "Processo manifestamente nulo ou punibilidade extinta"
      ],
      "documents": [
        "Cópia da decisão que decretou ou manteve a prisão",
        "Mandado de prisão, se houver",
        "Cópia do inquérito ou da ação penal",
        "Documentos pessoais do paciente",
        "Comprovantes de residência fixa e de trabalho",
        "Certidão de antecedentes",
        "Documentos que provem a ilegalidade alegada"
      ],
      "deadlines": "Não há prazo para impetrar habeas corpus: ele cabe enquanto durar a ilegalidade ou a ameaça. Por envolver liberdade, tem prioridade de julgamento, e a liminar pode ser analisada rapidamente, inclusive em regime de plantão. O tempo de decisão varia conforme o tribunal.",
      "faq": [
        {
          "question": "Qualquer pessoa pode impetrar habeas corpus?",
          "answer": "Sim. O próprio preso, familiares ou qualquer pessoa podem impetrar, sem advogado e sem custas. A atuação técnica de um advogado, porém, costuma tornar o pedido mais completo."
        },
        {
          "question": "Existe habeas corpus preventivo?",
          "answer": "Sim. Quando há ameaça concreta e iminente de prisão ilegal, é possível pedir um salvo-conduto antes que a prisão aconteça."
        },
        {
          "question": "Quanto tempo demora o julgamento?",
          "answer": "O habeas corpus tem prioridade. A liminar pode ser apreciada em horas ou dias, e o mérito em seguida; o tempo exato depende do tribunal e da complexidade do caso."
        },
        {
          "question": "Se o habeas corpus for negado, o que fazer?",
          "answer": "Contra a decisão de tribunal cabe recurso ordinário ou nova impetração na instância superior (TJ, depois STJ e STF), observando os limites da jurisprudência, como a Súmula 691 do STF."
        },
        {
          "question": "Habeas corpus serve para discutir se sou culpado?",
          "answer": "Em regra não. Ele não admite produção de provas; serve para ilegalidades demonstráveis de plano. A discussão de mérito ocorre no processo e nos recursos próprios."
        },
        {
          "question": "Qual a diferença entre habeas corpus e relaxamento de prisão?",
          "answer": "O relaxamento é pedido ao próprio juiz quando a prisão é ilegal, por exemplo um flagrante irregular. O habeas corpus é dirigido à instância superior à autoridade que mantém a coação."
        }
      ]
    },
    "relatedActions": [
      "prisao-flagrante",
      "acompanhamento-delegacia"
    ],
    "updatedAt": "2026-11-05"
  },
  {
    id: 'violencia-domestica',
    nicheId: 'penal',
    slug: 'violencia-domestica',
    title: 'Violência Doméstica: Proteção e Direitos da Vítima',
    metaTitle: 'Violência Doméstica | Medida Protetiva Lei Maria da Penha',
    metaDescription: 'Está sofrendo violência doméstica? Saiba como pedir medida protetiva, onde denunciar e quais seus direitos pela Lei Maria da Penha.',
    keywords: ['violência doméstica', 'Lei Maria da Penha', 'medida protetiva', 'agressão mulher', 'denunciar violência', 'proteção vítima'],
    excerpt: 'Conheça seus direitos contra a violência doméstica, como pedir medida protetiva e onde buscar ajuda pela Lei Maria da Penha.',
    content: {
      intro: 'A Lei Maria da Penha (Lei 11.340/06) protege mulheres em situação de violência doméstica e familiar. A lei prevê medidas de proteção urgentes e punições mais severas aos agressores.',
      whatIs: 'Violência doméstica é qualquer ação ou omissão baseada no gênero que cause morte, lesão, sofrimento físico, sexual ou psicológico à mulher no âmbito doméstico, familiar ou em relação íntima de afeto.',
      whenYouHaveRight: [
        'Violência física (tapas, socos, empurrões)',
        'Violência psicológica (ameaças, humilhações)',
        'Violência sexual (estupro, coerção)',
        'Violência patrimonial (destruição de bens)',
        'Violência moral (calúnia, difamação)',
      ],
      documents: [
        'Boletim de ocorrência',
        'Laudos médicos de lesões',
        'Fotos de agressões',
        'Prints de mensagens ameaçadoras',
        'Testemunhos',
        'Documentos pessoais',
      ],
      deadlines: 'A medida protetiva deve ser decidida pelo juiz em até 48 horas. Pode ser pedida na delegacia, no Ministério Público ou diretamente ao juiz.',
      faq: [
        {
          question: 'O que é medida protetiva?',
          answer: 'São ordens judiciais que obrigam o agressor a manter distância, não ter contato, sair de casa, entre outras. O descumprimento é crime e leva à prisão.',
        },
        {
          question: 'Onde denunciar violência doméstica?',
          answer: 'Delegacia da Mulher, qualquer delegacia, pelo 180 (Central de Atendimento à Mulher), Ministério Público ou diretamente no fórum.',
        },
        {
          question: 'Homens podem ser protegidos pela Lei Maria da Penha?',
          answer: 'A Lei Maria da Penha protege especificamente mulheres. Homens vítimas são protegidos pelo Código Penal comum.',
        },
        {
          question: 'Posso retirar a queixa depois?',
          answer: 'Para crimes de lesão corporal, a ação é pública incondicionada e prossegue mesmo sem sua vontade. Você pode desistir de representar em crimes condicionados, mas isso não é recomendado.',
        },
      ],
    },
    relatedActions: ['defesa-flagrante', 'acompanhamento-delegacia'],
    updatedAt: '2025-01-01',
  },

  // ============ NOVOS ARTIGOS SEO 2025 ============

  // TRABALHISTA - Artigos de Alta Demanda
  {
    id: 'adicional-insalubridade',
    nicheId: 'trabalhista',
    slug: 'adicional-insalubridade-periculosidade',
    title: 'Adicional de Insalubridade e Periculosidade: Seus Direitos',
    metaTitle: 'Insalubridade e Periculosidade | Adicional CLT',
    metaDescription: 'Trabalha em ambiente insalubre ou perigoso? Saiba se tem direito ao adicional de 10%, 20%, 30% ou 40%. Guia completo com advogado.',
    keywords: ['adicional insalubridade', 'trabalho insalubre', 'periculosidade CLT', 'adicional 30%', 'laudo insalubridade', 'trabalho perigoso direitos', 'NR-15'],
    excerpt: 'Conheça as diferenças entre insalubridade e periculosidade, quando cada adicional é devido e como calcular o adicional.',
    content: {
      intro: 'Milhares de trabalhadores brasileiros têm direito a adicionais de insalubridade ou periculosidade e não recebem. Esses adicionais são devidos quando o trabalho expõe a pessoa a agentes nocivos à saúde ou a riscos de vida.',
      whatIs: 'Insalubridade é a exposição a agentes físicos, químicos ou biológicos prejudiciais à saúde (ruído, calor, produtos químicos, vírus). Periculosidade é a exposição a risco de vida (eletricidade, explosivos, inflamáveis, segurança). São adicionais diferentes que não se acumulam.',
      whenYouHaveRight: [
        'Exposição a ruído acima dos limites legais',
        'Contato com produtos químicos sem proteção adequada',
        'Trabalho em ambientes muito quentes ou frios',
        'Contato com agentes biológicos (hospitais, laboratórios)',
        'Trabalho com eletricidade de alta tensão',
        'Manuseio de explosivos ou inflamáveis',
        'Atividades de segurança pessoal ou patrimonial',
      ],
      documents: [
        'Carteira de trabalho',
        'Holerites e contracheques',
        'Descrição das atividades realizadas',
        'Fotos do ambiente de trabalho',
        'PGR (antigo PPRA) e PCMSO da empresa',
        'Testemunhos de colegas',
      ],
      deadlines: 'Prazo de 2 anos após a demissão para entrar com ação, podendo cobrar os últimos 5 anos. Durante o contrato, pode ser pedido a qualquer momento.',
      faq: [
        {
          question: 'Qual o valor do adicional de insalubridade?',
          answer: 'Depende do grau: 10% (mínimo), 20% (médio) ou 40% (máximo) sobre o salário mínimo. Algumas convenções coletivas calculam sobre o salário base.',
        },
        {
          question: 'E o adicional de periculosidade?',
          answer: 'É sempre 30% sobre o salário base (não o mínimo). É maior que insalubridade na maioria dos casos.',
        },
        {
          question: 'Posso receber os dois adicionais?',
          answer: 'Não, a lei permite escolher apenas um. A empresa geralmente paga o de menor valor, mas você pode pedir o mais vantajoso.',
        },
        {
          question: 'Preciso de perícia para provar?',
          answer: 'Sim, o juiz nomeia um perito para avaliar as condições de trabalho. Você pode indicar assistente técnico.',
        },
      ],
    },
    relatedActions: ['acidente-trabalho', 'demissao-sem-justa-causa', 'horas-extras'],
    updatedAt: '2025-01-01',
  },
  {
    id: 'multa-477-clt',
    nicheId: 'trabalhista',
    slug: 'multa-477-atraso-rescisao',
    title: 'Multa do Artigo 477: Atraso nas Verbas Rescisórias',
    metaTitle: 'Multa 477 CLT | Atraso no Pagamento da Rescisão',
    metaDescription: 'A empresa atrasou o pagamento das verbas rescisórias? A lei prevê multa de um salário nesse caso. Entenda quando ela se aplica.',
    keywords: ['multa 477 CLT', 'atraso verbas rescisórias', 'multa rescisão', 'prazo pagamento demissão', 'TRCT atrasado', 'homologação rescisão'],
    excerpt: 'Entenda o prazo legal para pagamento das verbas rescisórias e como cobrar a multa quando a empresa atrasa.',
    content: {
      intro: 'O artigo 477 da CLT determina que as verbas rescisórias devem ser pagas em até 10 dias após o término do contrato. Se a empresa atrasar, deve pagar multa equivalente a um salário do empregado.',
      whatIs: 'A multa do art. 477 é uma penalidade imposta ao empregador que não paga as verbas rescisórias no prazo legal. Funciona como uma compensação ao trabalhador pelos transtornos do atraso e como forma de desestimular a prática.',
      whenYouHaveRight: [
        'Quando o TRCT não é entregue em 10 dias',
        'Quando as verbas rescisórias não são pagas em 10 dias',
        'Quando a empresa paga valor inferior ao devido',
        'Quando há atraso na entrega das guias de FGTS/seguro-desemprego',
        'Quando o pagamento e a entrega dos documentos da rescisão não são feitos no prazo',
      ],
      documents: [
        'Carteira de trabalho com data de saída',
        'Termo de Rescisão (TRCT)',
        'Comprovante de depósito das verbas',
        'Carta de demissão ou aviso prévio',
        'Extrato bancário mostrando a data do pagamento',
      ],
      deadlines: 'O prazo é de 10 dias corridos a partir do término do contrato, independente de ser demissão, pedido de demissão ou término de contrato por prazo determinado.',
      faq: [
        {
          question: 'Qual o valor da multa do artigo 477?',
          answer: 'O valor é de um salário do empregado (art. 477, §8º, da CLT).',
        },
        {
          question: 'Sábados e domingos contam no prazo de 10 dias?',
          answer: 'Sim, o prazo é em dias corridos. Mas se o décimo dia cair em final de semana ou feriado, prorroga para o próximo dia útil.',
        },
        {
          question: 'A multa é automática ou preciso processar?',
          answer: 'Você precisa cobrar. Pode tentar acordo com a empresa ou entrar com reclamação trabalhista.',
        },
        {
          question: 'Atraso de poucos dias já dá direito à multa?',
          answer: 'Sim, qualquer atraso, mesmo de um dia, dá direito à multa integral.',
        },
      ],
    },
    relatedActions: ['demissao-sem-justa-causa', 'verbas-rescissorias', 'horas-extras'],
    // Item 199 (29/12/2026): o artigo de salário atrasado em 1º; a página da aposta de 28/12 (verbas rescisórias) continua
    // em 2º, como na lista automática de hoje (veredito em 04/01/2027); sai o 13º salário.
    relacionadosFixos: ['trabalhista/salario-atrasado-o-que-fazer', 'trabalhista/verbas-rescisorias-o-que-voce-tem-direito', 'trabalhista/rescisao-indireta', 'trabalhista/demissao-sem-justa-causa'],
    updatedAt: '2025-01-01',
  },

  {
    id: 'trabalho-sem-carteira-assinada',
    nicheId: 'trabalhista',
    slug: 'trabalhei-sem-carteira-assinada-como-provar',
    title: 'Trabalhei Sem Carteira Assinada: Como Provar e o Que Cobrar',
    metaTitle: 'Trabalhei sem carteira assinada | Como provar o vínculo',
    metaDescription: 'Trabalhou sem registro? Veja o que é vínculo de emprego, que provas servem (mensagens, Pix, testemunhas), o prazo para cobrar e o que pode ser pedido.',
    keywords: ['trabalhei sem carteira assinada', 'reconhecimento de vínculo empregatício', 'como provar vínculo de emprego', 'trabalho sem registro direitos', 'prazo ação trabalhista sem carteira', 'anotação CTPS'],
    excerpt: 'O que a lei considera vínculo de emprego, quais provas servem para quem nunca teve um papel assinado, qual é o prazo e o que pode ser cobrado.',
    content: {
      intro: 'Falta de registro na carteira não apaga o contrato de trabalho. Para a Justiça do Trabalho vale o que aconteceu de fato, não o que está (ou não está) no papel. Quem trabalhou como empregado sem anotação pode pedir o reconhecimento do vínculo e as verbas do período.',
      whatIs: 'Vínculo de emprego existe quando a pessoa física trabalha com pessoalidade (é ela, e não outra, quem presta o serviço), de forma habitual, recebendo salário e sob as ordens de quem a contratou (arts. 2º e 3º da CLT). Presentes esses elementos, o nome dado à relação, "bico", "diária", "PJ" ou "prestador", não muda a natureza dela.',
      whenYouHaveRight: [
        'Quando havia horário, escala ou rotina definida por quem contratava',
        'Quando o pagamento era fixo ou periódico (semana, quinzena, mês), mesmo em dinheiro ou Pix',
        'Quando o serviço tinha de ser feito pela própria pessoa, sem poder mandar outra no lugar',
        'Quando havia ordens, metas, cobrança ou punição por falta',
        'Quando a empresa registrou só parte do período ou anotou salário menor que o pago',
        'No trabalho doméstico, quando o serviço era prestado por mais de dois dias na semana na mesma casa (LC 150/2015)',
      ],
      documents: [
        'Conversas de WhatsApp com o patrão ou o encarregado (ordens, escala, cobrança)',
        'Comprovantes de Pix, depósitos ou recibos de pagamento',
        'Fotos e vídeos no local de trabalho, com uniforme ou crachá',
        'Nome e contato de colegas, clientes ou vizinhos que viam o trabalho',
        'Registros de entrada (portaria, aplicativo, grupo de escala)',
        'Qualquer documento com o nome da empresa: ordem de serviço, nota, cartão',
      ],
      deadlines: 'A ação tem de ser proposta em até 2 anos depois do fim do trabalho, e alcança as verbas dos 5 anos anteriores ao ajuizamento (art. 7º, XXIX, da Constituição). O pedido apenas de reconhecimento e anotação do vínculo, para servir de prova junto à Previdência, não se sujeita a esse prazo (art. 11, § 1º, da CLT).',
      faq: [
        {
          question: 'Não tenho nenhum documento. Dá para provar?',
          answer: 'A prova pode ser feita por qualquer meio admitido, inclusive só por testemunhas. Mensagens e comprovantes de pagamento ajudam bastante, mas a falta deles não impede a ação.',
        },
        {
          question: 'O que pode ser cobrado quando o vínculo é reconhecido?',
          answer: 'Em regra, a anotação da carteira com as datas e o salário reais, os depósitos de FGTS do período, 13º salário, férias com um terço, as verbas da rescisão conforme a forma da saída e os recolhimentos previdenciários. O que cabe em cada caso depende do que foi pago e de como o contrato terminou.',
        },
        {
          question: 'Ainda estou trabalhando sem registro. Preciso sair para reclamar?',
          answer: 'Não. É possível pedir o registro com o contrato em curso. Como isso costuma tensionar a relação, vale conversar com um advogado antes para avaliar o momento e reunir as provas.',
        },
        {
          question: 'O tempo sem carteira conta para a aposentadoria?',
          answer: 'O vínculo reconhecido pode ser levado ao INSS para contar como tempo de contribuição. O INSS costuma exigir início de prova material do período, e não apenas a sentença, por isso guardar documentos da época é importante.',
        },
        {
          question: 'Eu recebia como PJ ou MEI. Posso ter vínculo?',
          answer: 'Depende de como o trabalho acontecia na prática. Se havia subordinação, habitualidade, pessoalidade e salário, a existência de um CNPJ não impede, por si só, o reconhecimento. Cada situação precisa ser analisada.',
        },
      ],
    },
    // Item 205 (29/12/2026): a data nova do artigo acidente-trabalho ganhava o desempate e mudava esta lista, de página em
    // aposta (aposta de 29/12, veredito em 05/01/2027; saía o link para quanto-tempo-demora-processo-trabalhista). Lista fixada igual à de antes; pode voltar a ser automática depois do veredito.
    relacionadosFixos: ['trabalhista/pejotizacao-vinculo-empregaticio', 'trabalhista/horas-extras', 'trabalhista/empresa-nao-deu-baixa-na-carteira-o-que-fazer', 'trabalhista/quanto-tempo-demora-processo-trabalhista'],
    relatedActions: ['demissao-sem-justa-causa', 'verbas-rescissorias', 'horas-extras'],
    updatedAt: '2026-12-14',
  },

  {
    id: 'inss-negou-auxilio-doenca',
    nicheId: 'previdenciario',
    slug: 'inss-negou-auxilio-doenca-o-que-fazer',
    title: 'INSS Negou ou Cortou o Auxílio-Doença: O Que Fazer',
    metaTitle: 'INSS negou o auxílio-doença | O que fazer agora',
    metaDescription: 'O INSS negou ou cortou o auxílio-doença? Veja como ler o motivo da negativa, os caminhos (novo pedido, recurso ou Justiça) e os documentos que ajudam.',
    keywords: ['inss negou auxilio doença', 'auxilio doença negado', 'pericia inss negada', 'auxilio doença cortado', 'recurso auxilio doença negado', 'beneficio por incapacidade negado'],
    excerpt: 'Como ler o motivo da negativa, quais são os caminhos depois dela e que documentos pesam na hora de mostrar que a pessoa não tem condição de trabalhar.',
    content: {
      intro: 'A resposta negativa do INSS não encerra o assunto. Ela vem com um motivo escrito, e é esse motivo que define o que fazer em seguida. Antes de qualquer passo, vale abrir o Meu INSS, baixar a carta de decisão e o laudo da perícia e ler o que foi registrado.',
      whatIs: 'O auxílio-doença, hoje chamado de auxílio por incapacidade temporária, é devido ao segurado que fica incapaz para o seu trabalho por mais de 15 dias seguidos (Lei 8.213/1991, art. 59). Em regra exige 12 contribuições mensais (art. 25, I), exigência que a lei dispensa em caso de acidente e de algumas doenças graves (art. 26, II). Os motivos mais comuns de negativa são três: a perícia não reconheceu a incapacidade, o INSS entendeu que faltava carência ou que a pessoa já não tinha a qualidade de segurado.',
      whenYouHaveRight: [
        'Quando a perícia concluiu que não há incapacidade, mas os laudos do médico que acompanha o caso dizem o contrário',
        'Quando o benefício foi cortado na data marcada e a pessoa ainda não tem condição de voltar ao trabalho',
        'Quando o INSS negou por falta de carência, mas há contribuições que não aparecem no extrato (CNIS)',
        'Quando o INSS disse que a pessoa perdeu a qualidade de segurado, sem considerar o período em que ela continua protegida depois de parar de contribuir',
        'Quando a doença tem relação com o trabalho e isso não foi considerado',
      ],
      documents: [
        'Carta de decisão do INSS e laudo da perícia (os dois saem pelo Meu INSS)',
        'Laudos e relatórios médicos recentes, com diagnóstico, CID, tratamento e tempo de afastamento indicado',
        'Exames, receitas e comprovantes de tratamento',
        'Extrato de contribuições (CNIS) e carteira de trabalho',
        'Em caso de acidente ou doença do trabalho: a CAT, se foi emitida',
        'Descrição da função exercida: o que a pessoa faz no trabalho e por que não consegue fazer agora',
      ],
      deadlines: 'O recurso ao Conselho de Recursos da Previdência Social deve ser apresentado em 30 dias, contados da data em que a pessoa tomou ciência da decisão. Quem ainda recebe o benefício e não melhorou pode pedir a prorrogação nos 15 dias anteriores à data marcada para o fim do pagamento. A ação na Justiça não depende de esgotar o recurso administrativo, mas depende de ter havido o pedido no INSS. Por causa desses prazos, a data da carta de decisão é a primeira informação a conferir.',
      faq: [
        {
          question: 'É melhor recorrer no INSS ou ir à Justiça?',
          answer: 'Depende do motivo da negativa e dos documentos. Quando a discussão é médica, na Justiça o juiz nomeia um perito que não é do INSS, o que dá uma segunda avaliação. Quando o problema é de contribuição que não aparece no extrato, muitas vezes dá para resolver no próprio INSS. A escolha deve ser feita depois de ler a decisão.',
        },
        {
          question: 'Posso fazer um novo pedido em vez de recorrer?',
          answer: 'Pode, principalmente quando há laudo novo ou piora do quadro. O novo pedido, porém, vale dali para a frente: em regra não recupera o período da negativa anterior. Se o que se quer é o pagamento desde o primeiro pedido, o caminho é o recurso ou a ação.',
        },
        {
          question: 'O INSS deu alta, mas a empresa não me aceita de volta. E agora?',
          answer: 'É a situação em que o INSS diz que a pessoa pode trabalhar e o médico da empresa diz que não. Nesse intervalo o trabalhador fica sem benefício e sem salário. O caso costuma envolver as duas frentes, a previdenciária e a trabalhista, e deve ser analisado com os documentos das duas.',
        },
        {
          question: 'Sou MEI ou autônomo. Tenho direito ao auxílio-doença?',
          answer: 'Quem contribui como MEI ou contribuinte individual é segurado e pode pedir o benefício, desde que cumpra a carência e esteja com a qualidade de segurado. A diferença é que o benefício é devido desde o início da incapacidade, se pedido dentro do prazo, e não a partir do 16º dia como no caso do empregado.',
        },
        {
          question: 'Preciso de advogado para recorrer?',
          answer: 'Não é obrigatório no recurso administrativo, e no Juizado Especial Federal a própria pessoa pode entrar com a ação em causas de até 60 salários mínimos (Lei 10.259/2001). A ajuda de um advogado pesa na escolha do caminho, na organização da prova médica e na formulação dos quesitos para a perícia.',
        },
      ],
    },
    relatedActions: ['auxilio-doenca', 'bpc-loas', 'revisao-aposentadoria'],
    updatedAt: '2026-12-14',
  },
  {
    id: 'bpc-loas-negado',
    nicheId: 'previdenciario',
    slug: 'bpc-loas-negado-o-que-fazer',
    title: 'BPC/LOAS Negado: Motivos Mais Comuns e o Que Fazer',
    metaTitle: 'BPC/LOAS negado | Motivos e o que fazer',
    metaDescription: 'O INSS negou o BPC/LOAS? Veja os motivos mais comuns (renda, CadÚnico, avaliação da deficiência), o que conferir na decisão e os caminhos depois da negativa.',
    keywords: ['bpc negado', 'loas negado', 'bpc loas negado o que fazer', 'recurso bpc negado', 'bpc negado por renda', 'bpc autismo negado'],
    excerpt: 'Os motivos mais comuns de negativa do BPC, o que conferir na decisão do INSS e quais são os caminhos: corrigir o cadastro, recorrer ou ir à Justiça.',
    content: {
      intro: 'O BPC é negado com frequência por motivos que dá para identificar na própria decisão: renda acima do limite, cadastro desatualizado ou avaliação que não reconheceu a deficiência. Cada motivo pede uma resposta diferente, por isso o primeiro passo é baixar a decisão no Meu INSS e ler o que está escrito.',
      whatIs: 'O Benefício de Prestação Continuada garante um salário mínimo por mês ao idoso com 65 anos ou mais e à pessoa com deficiência que não têm meios de se manter nem de ser mantidos pela família (Lei 8.742/1993, art. 20). Não exige contribuição ao INSS. A lei pede renda por pessoa da família igual ou inferior a um quarto do salário mínimo (art. 20, § 3º) e inscrição atualizada no Cadastro Único. Para a pessoa com deficiência, pede impedimento de longo prazo, entendido como o que dura pelo menos dois anos.',
      whenYouHaveRight: [
        'Quando a renda foi calculada com pessoas que não moram na casa ou com valores que não entram na conta',
        'Quando o CadÚnico estava desatualizado e a situação real da família é outra',
        'Quando a família tem gastos altos e contínuos com saúde, remédios, fraldas ou alimentação especial que não foram considerados',
        'Quando a avaliação médica ou social não registrou as limitações que a pessoa tem no dia a dia',
        'Quando se trata de criança com deficiência, inclusive autismo, e a avaliação olhou só o diagnóstico, sem considerar o impacto na vida da criança e da família',
      ],
      documents: [
        'Decisão do INSS com o motivo da negativa (Meu INSS)',
        'Folha resumo do CadÚnico atualizada (CRAS)',
        'RG e CPF de todas as pessoas que moram na casa',
        'Comprovantes de renda de quem trabalha ou recebe benefício',
        'Laudos e relatórios médicos com diagnóstico, CID e descrição das limitações',
        'Relatórios de escola, terapias e acompanhamentos, no caso de criança',
        'Notas e recibos de gastos com saúde, remédios, fraldas e transporte para tratamento',
      ],
      deadlines: 'O recurso administrativo deve ser apresentado em 30 dias a partir da ciência da decisão. Quando o problema é cadastro, corrigir o CadÚnico e fazer novo pedido pode ser mais rápido, mas o novo pedido vale dali para a frente. A ação na Justiça pode ser proposta depois da negativa, sem necessidade de aguardar o julgamento do recurso.',
      faq: [
        {
          question: 'A renda da casa passa um pouco de um quarto do salário mínimo. Não tem jeito?',
          answer: 'O limite de renda é o critério da lei, mas a situação de necessidade pode ser demonstrada por outros elementos, como os gastos com saúde e cuidado. É uma discussão de prova, e o resultado depende do que a família consegue documentar.',
        },
        {
          question: 'O Bolsa Família entra na conta da renda?',
          answer: 'O regulamento do BPC exclui do cálculo os valores de programas de transferência de renda. Vale conferir na decisão quais rendas o INSS considerou.',
        },
        {
          question: 'Meu filho tem autismo e o BPC foi negado. Por quê?',
          answer: 'O diagnóstico sozinho não garante o benefício. O que se avalia é o impedimento de longo prazo e as barreiras que a criança enfrenta, além da renda da família. Relatórios de quem acompanha a criança (médico, terapeutas, escola), descrevendo o que ela consegue e o que não consegue fazer, costumam ser a prova mais importante.',
        },
        {
          question: 'Quem recebe BPC pode trabalhar?',
          answer: 'O BPC não pode ser acumulado com salário de emprego comum: o benefício é suspenso quando a pessoa com deficiência começa a trabalhar. Há regra própria para o contrato de aprendizagem. Antes de aceitar um emprego, vale entender o efeito sobre o benefício.',
        },
        {
          question: 'O BPC paga 13º e deixa pensão?',
          answer: 'Não. São 12 parcelas por ano e o benefício não gera pensão por morte, porque é assistencial e não previdenciário.',
        },
      ],
    },
    // Item 202 (29/12/2026): a data nova do artigo auxilio-doenca ganhava o desempate e mudava esta lista, de página em
    // aposta (aposta de 29/12, veredito em 05/01/2027; saía o link para pericia-inss). Lista fixada igual à de antes; pode voltar a ser automática depois do veredito.
    relacionadosFixos: ['previdenciario/inss-negou-auxilio-doenca-o-que-fazer', 'previdenciario/bpc-loas', 'previdenciario/bpc-suspenso-bloqueado-ou-cortado-o-que-fazer', 'previdenciario/pericia-inss'],
    relatedActions: ['bpc-loas', 'auxilio-doenca', 'revisao-aposentadoria'],
    updatedAt: '2026-12-14',
  },
  {
    id: 'empresa-nao-depositou-fgts',
    nicheId: 'trabalhista',
    slug: 'empresa-nao-depositou-fgts-o-que-fazer',
    title: 'Empresa Não Depositou o FGTS: Como Conferir e o Que Fazer',
    metaTitle: 'Empresa não depositou o FGTS | O que fazer',
    metaDescription: 'A empresa não depositou o FGTS? Veja como conferir o extrato, o que pode ser cobrado, o efeito na multa de 40% e quando a falta permite sair do emprego.',
    keywords: ['empresa não depositou fgts', 'fgts não depositado o que fazer', 'fgts atrasado', 'cobrar fgts na justiça', 'rescisão indireta fgts', 'extrato fgts'],
    excerpt: 'Como conferir os depósitos, o que pode ser cobrado quando faltam, como isso afeta a multa de 40% e em que situação a falta permite pedir a rescisão por culpa da empresa.',
    content: {
      intro: 'Muita gente só descobre que o FGTS não foi depositado na hora de sacar, depois da demissão. Conferir o extrato leva poucos minutos e mostra, mês a mês, o que a empresa recolheu. Se houver falhas, o valor pode ser cobrado.',
      whatIs: 'O empregador é obrigado a depositar todo mês, em conta vinculada do trabalhador, o equivalente a 8% da remuneração (Lei 8.036/1990, art. 15). Na dispensa sem justa causa, deve ainda pagar multa de 40% sobre o total dos depósitos do contrato (art. 18, § 1º). Como a multa é calculada sobre o que deveria estar na conta, depósito faltando significa também multa menor do que a devida.',
      whenYouHaveRight: [
        'Quando o extrato mostra meses sem depósito durante o contrato',
        'Quando o depósito foi feito sobre valor menor que o salário realmente pago (por exemplo, parte paga por fora)',
        'Quando horas extras, comissões e adicionais habituais não entraram na base do depósito',
        'Quando a pessoa trabalhou um período sem registro e nesse período nada foi recolhido',
        'Quando a empresa demitiu, pagou a rescisão e a multa de 40% foi calculada sobre saldo incompleto',
      ],
      documents: [
        'Extrato analítico do FGTS (aplicativo FGTS, da Caixa)',
        'Carteira de trabalho, física ou digital',
        'Holerites e comprovantes de pagamento',
        'Termo de rescisão, se o contrato já acabou',
        'Mensagens ou e-mails em que a falta de depósito foi cobrada da empresa',
      ],
      deadlines: 'A ação trabalhista deve ser proposta em até 2 anos depois do fim do contrato (Constituição, art. 7º, XXIX). Sobre quantos anos para trás é possível cobrar os depósitos, a regra mudou ao longo do tempo e depende da data em que cada depósito deveria ter sido feito; isso precisa ser calculado no caso concreto. Quem ainda está empregado não precisa esperar a saída para cobrar.',
      faq: [
        {
          question: 'Como vejo se a empresa está depositando?',
          answer: 'Pelo aplicativo FGTS, da Caixa, na opção de extrato. Ele lista cada depósito com a data e o valor. Vale comparar com os holerites: o depósito deve corresponder a 8% da remuneração do mês.',
        },
        {
          question: 'Ainda trabalho na empresa. Posso cobrar sem ser demitido?',
          answer: 'Pode. É possível cobrar os depósitos com o contrato em andamento. Como isso pode gerar desgaste, convém avaliar antes a forma de fazer: há quem comece por um pedido por escrito à empresa.',
        },
        {
          question: 'A falta de FGTS me permite sair e receber tudo?',
          answer: 'A CLT permite ao empregado considerar o contrato rescindido quando o empregador não cumpre as obrigações do contrato (art. 483, alínea d). É a chamada rescisão indireta, em que o trabalhador pede na Justiça as mesmas verbas da dispensa sem justa causa. Não é automática: depende de prova e de decisão judicial, e sair do emprego antes de avaliar o caso é um risco.',
        },
        {
          question: 'Vou receber o FGTS atrasado em dinheiro?',
          answer: 'Em regra, não: os valores cobrados são depositados na conta vinculada, e o saque segue as hipóteses da lei, como a dispensa sem justa causa. Se o contrato já terminou por dispensa sem justa causa, o saque fica liberado.',
        },
        {
          question: 'A empresa fechou. Ainda dá para cobrar?',
          answer: 'Dá para propor a ação contra a empresa e, conforme o caso, buscar os responsáveis por ela. A chance de receber depende de haver patrimônio, e por isso o tempo conta.',
        },
      ],
    },
    relatedActions: ['verbas-rescissorias', 'demissao-sem-justa-causa', 'multa-477-atraso-rescisao'],
    // Item 199 (29/12/2026): o artigo de salário atrasado em 3º (quem não recebe o FGTS muitas vezes também confere o salário);
    // sai o 13º salário, que segue com links de muitas outras páginas.
    relacionadosFixos: ['trabalhista/revisao-fgts-correcao-ipca', 'trabalhista/contrato-temporario-direitos', 'trabalhista/salario-atrasado-o-que-fazer', 'trabalhista/rescisao-indireta'],
    updatedAt: '2026-12-14',
  },

  // CONSUMIDOR - Nova Categoria de Alta Demanda
  {
    id: 'atraso-cancelamento-voo',
    nicheId: 'consumidor',
    slug: 'atraso-cancelamento-voo-direitos',
    title: 'Atraso e Cancelamento de Voo: Todos os Seus Direitos',
    metaTitle: 'Atraso de Voo | Cancelamento | Indenização',
    metaDescription: 'Voo atrasou ou foi cancelado? Saiba seus direitos: assistência material, reacomodação e indenização. Veja o que a ANAC e o CDC garantem.',
    keywords: ['atraso de voo indenização', 'voo cancelado direitos', 'direitos passageiro', 'ANAC atraso voo', 'indenização companhia aérea', 'no-show passageiro'],
    excerpt: 'Conheça todos os seus direitos quando um voo atrasa, é cancelado ou há overbooking. Saiba quanto você pode receber de indenização.',
    content: {
      intro: 'Problemas com voos são extremamente comuns no Brasil. A ANAC estabelece regras claras de assistência material e reacomodação. Além disso, os Tribunais reconhecem o direito a indenização por danos morais em casos de transtornos significativos.',
      whatIs: 'Os direitos do passageiro aéreo são regulados pela Resolução 400 da ANAC e pelo Código de Defesa do Consumidor. Incluem assistência material (alimentação, comunicação, hospedagem), reacomodação em outro voo ou reembolso integral, além de indenização por danos morais.',
      whenYouHaveRight: [
        'Atraso superior a 1 hora: direito a comunicação',
        'Atraso superior a 2 horas: direito a alimentação',
        'Atraso superior a 4 horas: direito a hospedagem e transporte',
        'Cancelamento de voo sem aviso prévio de 72 horas',
        'Preterição de embarque (overbooking)',
        'Alteração significativa de itinerário',
        'Perda de conexão por culpa da companhia',
      ],
      documents: [
        'Cartão de embarque e passagem aérea',
        'Comprovantes de atraso (fotos do painel)',
        'Recibos de despesas extras (alimentação, taxi)',
        'Protocolo de reclamação à companhia',
        'Prints de comunicados da empresa',
        'Comprovantes de compromissos perdidos',
      ],
      deadlines: 'O prazo para ação no Juizado Especial é de 5 anos. Recomendamos agir o quanto antes, enquanto as provas estão frescas.',
      faq: [
        {
          question: 'Quanto posso receber de indenização?',
          answer: 'Não há valor tabelado. Segundo o STJ (REsp 1.796.716) e o art. 251-A do Código Brasileiro de Aeronáutica, o dano moral por atraso ou cancelamento não é presumido: é preciso demonstrar o prejuízo concreto. O valor depende das circunstâncias de cada caso e é fixado pelo juiz; não há valor garantido.',
        },
        {
          question: 'Preciso de advogado para processar a companhia aérea?',
          answer: 'No Juizado Especial (causas até 20 salários mínimos), não é obrigatório. Acima disso, ou em recurso, o advogado é obrigatório.',
        },
        {
          question: 'A companhia ofereceu voucher. Devo aceitar?',
          answer: 'Você tem direito a reembolso em dinheiro, não é obrigado a aceitar voucher. Avalie se o valor cobre seus prejuízos.',
        },
        {
          question: 'Mau tempo isenta a companhia de indenizar?',
          answer: 'Isenta apenas da indenização, não da assistência. E mesmo assim, se você provar transtorno grave, pode haver indenização.',
        },
      ],
    },
    relatedActions: ['overbooking-extravio', 'danos-morais'],
    updatedAt: '2025-01-01',
  },
  {
    "id": "overbooking-extravio",
    "nicheId": "consumidor",
    "slug": "overbooking-extravio-bagagem",
    "title": "Overbooking e Extravio de Bagagem: Direitos do Passageiro",
    "metaTitle": "Overbooking e Bagagem Extraviada | Direitos e Indenização",
    "metaDescription": "Foi impedido de embarcar por overbooking ou teve a mala extraviada? Entenda a Resolução ANAC 400, a compensação, a assistência material, os prazos e a indenização.",
    "keywords": [
      "overbooking",
      "preterição de embarque",
      "bagagem extraviada",
      "mala perdida",
      "extravio bagagem indenização",
      "bagagem danificada",
      "resolução anac 400",
      "convenção de montreal"
    ],
    "excerpt": "Entenda seus direitos na preterição de embarque e no extravio, atraso ou dano da bagagem, os prazos da ANAC e como buscar ressarcimento e indenização.",
    "content": {
      "intro": "Ser impedido de embarcar com passagem confirmada ou chegar ao destino sem a mala são problemas frequentes na aviação. A Resolução 400/2016 da ANAC, o Código Brasileiro de Aeronáutica, o Código de Defesa do Consumidor e, nos voos internacionais, a Convenção de Montreal garantem ao passageiro assistência, alternativas de viagem e ressarcimento. Conhecer os passos certos no aeroporto faz diferença depois.",
      "whatIs": "Overbooking é a venda de mais passagens do que assentos disponíveis. Quando um passageiro com reserva confirmada e apresentação no horário é impedido de embarcar, ocorre a preterição de embarque. Extravio é quando a bagagem despachada não chega ao destino com o passageiro; ela pode ser localizada depois ou ser considerada perdida. Também há danos à mala e violação, com furto de itens.",
      "sections": [
        {
          "title": "Preterição de embarque: o que a companhia deve fazer",
          "paragraphs": [
            "Antes de impedir alguém de embarcar, a companhia deve procurar voluntários que aceitem viajar em outro voo mediante compensação negociada. Se houver preterição, a Resolução ANAC 400/2016 obriga o pagamento imediato de compensação financeira ao passageiro preterido, fixada em Direitos Especiais de Saque (DES): 250 DES em voos domésticos e 500 DES em voos internacionais, valor convertido em reais conforme a cotação do dia. Essa compensação pode ser paga em dinheiro, transferência ou, se o passageiro concordar, em crédito.",
            "Além disso, o passageiro escolhe entre reacomodação no próximo voo, inclusive de outra companhia, reembolso integral, ou execução do serviço por outro meio de transporte. A assistência material é devida enquanto ele aguarda: comunicação a partir de 1 hora, alimentação a partir de 2 horas e hospedagem com traslado a partir de 4 horas, quando houver pernoite."
          ]
        },
        {
          "title": "Bagagem extraviada, atrasada ou danificada",
          "paragraphs": [
            "Ao perceber o problema, registre ainda no aeroporto o Registro de Irregularidade de Bagagem (RIB) ou protesto junto à companhia, e guarde o número. Pela Resolução 400, a companhia tem até 7 dias para localizar e entregar a bagagem em voos domésticos e até 21 dias em voos internacionais. Se a mala não for encontrada nesse prazo, a companhia deve indenizar em até 7 dias.",
            "Enquanto a mala não chega, o passageiro que está fora do seu domicílio deve ser ressarcido de despesas emergenciais, como roupas e itens de higiene; guarde todas as notas fiscais. Para bagagem danificada ou violada, o protesto deve ser feito em até 7 dias do recebimento."
          ]
        },
        {
          "title": "Limites de indenização e danos morais",
          "paragraphs": [
            "Em voos internacionais, a Convenção de Montreal fixa limites de responsabilidade para a bagagem, em DES, e o STF decidiu (Tema 210) que ela prevalece sobre o CDC quanto aos danos materiais. O passageiro pode ampliar esse limite fazendo declaração especial de valor no check-in. Já em relação aos danos morais, o STF entendeu (Tema 1.240) que a convenção não se aplica, valendo a legislação brasileira.",
            "Nos voos domésticos, o artigo 251-A do Código Brasileiro de Aeronáutica, incluído pela Lei 14.034/2020, exige a demonstração do efetivo prejuízo e de sua extensão para que haja indenização por dano extrapatrimonial. Por isso, provas como compromissos perdidos, tempo de espera, ausência de assistência e gastos realizados são essenciais. O valor é fixado pelo juiz conforme o caso, sem garantia de resultado."
          ]
        },
        {
          "title": "Objetos de valor e documentação",
          "paragraphs": [
            "Joias, dinheiro, eletrônicos e documentos devem viajar na bagagem de mão. Se forem despachados e se perderem, o passageiro precisará comprovar a existência e o valor dos itens, o que nem sempre é simples, e poderá esbarrar nos limites de indenização. Fotos da mala e do conteúdo antes da viagem ajudam a demonstrar o prejuízo."
          ]
        },
        {
          "title": "Como reclamar antes de ir à Justiça",
          "paragraphs": [
            "Além do atendimento da companhia, o passageiro pode registrar reclamação no consumidor.gov.br, plataforma acompanhada pela ANAC, e no Procon. Esses registros, com protocolos e respostas, também servem de prova num eventual processo, que pode tramitar no Juizado Especial Cível."
          ]
        }
      ],
      "whenYouHaveRight": [
        "Impedido de embarcar mesmo com reserva confirmada e check-in no prazo",
        "Companhia não pagou a compensação imediata ou não ofereceu alternativas",
        "Falta de assistência material durante a espera",
        "Bagagem que não chegou no mesmo voo",
        "Bagagem não localizada em 7 dias (doméstico) ou 21 dias (internacional)",
        "Bagagem danificada ou violada, com furto de itens",
        "Gastos emergenciais enquanto aguardava a mala",
        "Compromissos perdidos por causa da preterição ou do extravio"
      ],
      "documents": [
        "Passagem, cartão de embarque ou comprovante de check-in",
        "E-mail de confirmação da reserva",
        "Comprovante de despacho da bagagem (etiqueta)",
        "Registro de Irregularidade de Bagagem (RIB) ou protesto",
        "Fotos da mala danificada e do conteúdo",
        "Notas fiscais de itens perdidos e de compras emergenciais",
        "Comprovantes de gastos extras e de compromissos perdidos",
        "Prints da comunicação com a companhia"
      ],
      "deadlines": "Registre o RIB ainda no aeroporto. A companhia tem 7 dias (doméstico) ou 21 dias (internacional) para localizar a mala e, se não localizar, 7 dias para indenizar. Danos à bagagem devem ser protestados em até 7 dias. Para a ação judicial, voos internacionais seguem o prazo de 2 anos da Convenção de Montreal quanto aos danos materiais; voos domésticos seguem em regra o prazo de 5 anos do CDC.",
      "faq": [
        {
          "question": "Quanto recebo por overbooking?",
          "answer": "A Resolução ANAC 400 garante compensação imediata de 250 DES (doméstico) ou 500 DES (internacional), além de reacomodação ou reembolso e assistência material. Danos morais dependem da prova do prejuízo concreto e são fixados pelo juiz."
        },
        {
          "question": "A companhia pode oferecer voucher em vez de dinheiro?",
          "answer": "Pode oferecer, mas o passageiro não é obrigado a aceitar. A compensação e o reembolso podem ser exigidos em dinheiro."
        },
        {
          "question": "Quais assistências são obrigatórias?",
          "answer": "Comunicação a partir de 1 hora de espera, alimentação a partir de 2 horas e hospedagem com traslado a partir de 4 horas, quando houver necessidade de pernoite."
        },
        {
          "question": "E se perderem minha mala definitivamente?",
          "answer": "Você tem direito a ser indenizado pelos itens perdidos, comprovando seu valor. Em voos internacionais incidem os limites da Convenção de Montreal para os danos materiais, salvo declaração especial de valor."
        },
        {
          "question": "Posso comprar roupas se a mala atrasou?",
          "answer": "Sim. Fora do seu domicílio, as despesas emergenciais devem ser ressarcidas. Guarde todas as notas fiscais."
        },
        {
          "question": "Objetos de valor na mala são indenizados?",
          "answer": "Podem ser, mas é preciso comprovar a existência e o valor, e há limites nos voos internacionais. O ideal é levá-los na bagagem de mão."
        }
      ]
    },
    "relatedActions": [
      "atraso-cancelamento-voo",
      "danos-morais"
    ],
    "updatedAt": "2026-11-05"
  },
  {
    "id": "negativacao-indevida",
    "nicheId": "consumidor",
    "slug": "negativacao-indevida-spc-serasa",
    "title": "Negativação Indevida no SPC e Serasa: Como Limpar o Nome e Buscar Indenização",
    "metaTitle": "Negativação Indevida SPC Serasa | Limpar Nome e Danos Morais",
    "metaDescription": "Nome sujo por dívida que você não tem ou já pagou? Entenda a negativação indevida, a Súmula 385 do STJ, os prazos de baixa e como pedir exclusão e indenização.",
    "keywords": [
      "negativação indevida",
      "nome sujo indevido",
      "SPC Serasa",
      "limpar nome",
      "danos morais negativação",
      "dívida já paga",
      "Súmula 385 STJ",
      "fraude no CPF"
    ],
    "excerpt": "Entenda quando a inclusão no SPC, Serasa ou Boa Vista é indevida, o que dizem as súmulas do STJ, os prazos para retirada e como agir para limpar o nome.",
    "content": {
      "intro": "Ter o nome incluído no SPC, na Serasa ou na Boa Vista por uma dívida que você não reconhece, já pagou ou que nasceu de fraude é uma situação comum e traz consequências reais: crédito negado, compras recusadas, constrangimento. O Código de Defesa do Consumidor e a jurisprudência do Superior Tribunal de Justiça dão ferramentas para retirar a restrição e, em muitos casos, buscar indenização.",
      "whatIs": "Negativação indevida é a inclusão do nome do consumidor em cadastro de inadimplentes sem dívida válida que a justifique, ou em desacordo com as regras do artigo 43 do CDC. Isso ocorre quando a dívida é inexistente, já foi paga, foi contratada por terceiro com os seus dados, é cobrada em valor errado ou continua registrada depois do prazo legal. Na maioria desses casos, o STJ entende que o dano moral é presumido (in re ipsa), ou seja, decorre da própria inscrição indevida.",
      "sections": [
        {
          "title": "O que diz a lei e o STJ",
          "paragraphs": [
            "O artigo 43 do CDC exige que o consumidor seja comunicado por escrito antes da abertura do registro (§2º), que os dados sejam verdadeiros, e que as informações negativas não fiquem registradas por mais de 5 anos (§1º), nem depois de consumada a prescrição da cobrança (§5º). Se houver erro, o consumidor pode exigir a correção imediata (§3º).",
            "Algumas súmulas do STJ são decisivas. A Súmula 359 diz que cabe ao órgão mantenedor do cadastro notificar o devedor antes da inscrição, e a Súmula 404 dispensa o aviso de recebimento nessa carta. A Súmula 548 fixa que, quitada a dívida, o credor deve pedir a exclusão do registro em até 5 dias úteis a partir do pagamento. A Súmula 323 limita a permanência do registro a 5 anos."
          ]
        },
        {
          "title": "A Súmula 385 e quem já tem outras restrições",
          "paragraphs": [
            "Pela Súmula 385 do STJ, quem já possui inscrição legítima preexistente não tem direito a indenização por dano moral em razão de nova anotação irregular, ressalvado o direito ao cancelamento. Em outras palavras: se o seu nome já estava negativado por uma dívida verdadeira, a nova restrição indevida deve ser excluída, mas a indenização, em regra, não é devida.",
            "Por isso, antes de qualquer ação, é importante consultar o relatório completo dos três birôs e verificar se as outras anotações também são indevidas ou estão sendo questionadas. Essa análise muda a estratégia e evita pedidos sem chance de êxito."
          ]
        },
        {
          "title": "Fraude com seus dados",
          "paragraphs": [
            "Quando a dívida foi contratada por terceiro com documentos falsos ou dados vazados, a responsabilidade da empresa é objetiva. A Súmula 479 do STJ estabelece que as instituições financeiras respondem objetivamente pelos danos causados por fraudes praticadas por terceiros em operações bancárias, por se tratar de risco do negócio. Registre boletim de ocorrência, conteste a dívida por escrito e guarde os protocolos."
          ]
        },
        {
          "title": "Passo a passo para agir",
          "paragraphs": [
            "Primeiro, emita o relatório gratuito nos sites da Serasa, do SPC e da Boa Vista e identifique credor, valor e data. Segundo, conteste a cobrança junto à empresa por canal que gere protocolo e, se possível, também pelo consumidor.gov.br ou pelo Procon. Terceiro, guarde comprovantes de pagamento, contratos e mensagens.",
            "Se a restrição não for retirada, a ação judicial pode pedir a declaração de inexistência do débito, a exclusão do nome por tutela de urgência e indenização por danos morais. Causas de até 40 salários mínimos podem ir ao Juizado Especial Cível, sem custas em primeiro grau, sendo obrigatória a assistência de advogado acima de 20 salários mínimos. O valor de eventual indenização é fixado pelo juiz conforme as circunstâncias e não há resultado garantido."
          ]
        },
        {
          "title": "Cadastro positivo e score",
          "paragraphs": [
            "A exclusão da restrição não apaga imediatamente o histórico de pontuação de crédito. O score é calculado por cada birô com base em vários fatores e pode levar algum tempo para refletir a retirada. O consumidor pode consultar seus dados no Cadastro Positivo (Lei 12.414/2011) e pedir a correção de informações erradas."
          ]
        }
      ],
      "whenYouHaveRight": [
        "Dívida que você nunca contraiu, inclusive por fraude com seus dados",
        "Dívida já paga e não baixada em até 5 dias úteis",
        "Negativação após acordo de quitação ou renegociação cumprida",
        "Cobrança de valor errado ou em duplicidade",
        "Registro mantido por mais de 5 anos ou após a prescrição da cobrança",
        "Negativação sem a comunicação prévia exigida pelo art. 43, §2º, do CDC",
        "Cobrança de produto ou serviço não contratado"
      ],
      "documents": [
        "Relatório da Serasa, do SPC e da Boa Vista mostrando a restrição",
        "Carta de comunicação da negativação, se recebida",
        "Comprovantes de pagamento ou do acordo",
        "Boletim de ocorrência, em caso de fraude",
        "Protocolos de reclamação à empresa, ao Procon ou ao consumidor.gov.br",
        "Contrato, faturas e mensagens trocadas com a empresa",
        "Documentos pessoais"
      ],
      "deadlines": "Quitada a dívida, o credor tem 5 dias úteis para pedir a exclusão do registro (Súmula 548 do STJ). Nenhuma informação negativa pode permanecer por mais de 5 anos. Para a ação de indenização em relação de consumo, aplica-se em regra o prazo de 5 anos do art. 27 do CDC; fora do CDC, o prazo pode ser de 3 anos. Como há divergências, é melhor agir assim que descobrir a restrição.",
      "faq": [
        {
          "question": "Preciso provar que sofri constrangimento?",
          "answer": "Em regra, não. Para o STJ, o dano moral pela inscrição indevida é presumido. Basta provar que a negativação foi irregular."
        },
        {
          "question": "E se eu já tiver outras dívidas verdadeiras no nome?",
          "answer": "Pela Súmula 385 do STJ, quem tem inscrição legítima anterior não recebe dano moral pela nova anotação irregular, mas mantém o direito de exigir o cancelamento dela."
        },
        {
          "question": "Preciso provar que não devo?",
          "answer": "Não é possível provar um fato negativo. Cabe à empresa demonstrar que a dívida existe e foi contratada por você, com contrato, gravação ou documentos válidos."
        },
        {
          "question": "Quanto tempo a empresa tem para tirar meu nome depois que eu pago?",
          "answer": "Cinco dias úteis a partir do pagamento, conforme a Súmula 548 do STJ."
        },
        {
          "question": "Dívida antiga pode ficar no meu nome?",
          "answer": "Não por mais de 5 anos, nem depois de prescrita a cobrança (art. 43, §§1º e 5º, do CDC). Passado esse prazo, a anotação deve ser retirada."
        },
        {
          "question": "Como limpar meu nome rapidamente?",
          "answer": "Reclame com a empresa e no consumidor.gov.br. Se não resolver, a ação judicial pode incluir pedido de tutela de urgência para exclusão do nome enquanto o processo tramita."
        },
        {
          "question": "Quanto posso receber de indenização?",
          "answer": "Não há valor tabelado nem garantido. O juiz fixa conforme as circunstâncias: tempo da restrição, prejuízos comprovados, conduta da empresa e existência de outras anotações."
        }
      ]
    },
    "relatedActions": [
      "danos-morais",
      "cobranca-indevida-dobro",
      "cartao-clonado-banco"
    ],
    "updatedAt": "2026-11-05"
  },
  {
    "id": "plano-saude-negativa",
    "nicheId": "consumidor",
    "slug": "plano-saude-negativa-cobertura",
    "title": "Plano de Saúde Negou Cobertura ou Cirurgia? Direitos e Como Pedir Liminar",
    "metaTitle": "Plano de Saúde Negou Cirurgia ou Exame | Direitos e Liminar",
    "metaDescription": "O plano negou cirurgia, exame, internação ou tratamento? Entenda o rol da ANS após a Lei 14.454/2022, carência, prazos de autorização e como pedir liminar na urgência.",
    "keywords": [
      "plano de saúde negou cirurgia",
      "negativa de cobertura",
      "liminar plano de saúde",
      "rol da ANS",
      "tutela de urgência",
      "carência plano de saúde",
      "doença preexistente",
      "home care"
    ],
    "excerpt": "Guia completo para quem teve cirurgia, exame ou tratamento negado: quando a negativa é abusiva, prazos da ANS, carência, rol, liminar e danos morais.",
    "content": {
      "intro": "Receber a negativa do plano de saúde para uma cirurgia, exame ou tratamento indicado pelo médico é uma das situações mais angustiantes que um consumidor pode viver. Muitas dessas negativas são consideradas abusivas pela ANS e pelos tribunais, e há caminhos rápidos para tentar reverter a recusa, inclusive com pedido de liminar quando há urgência. O resultado, porém, depende do contrato, da indicação médica e das provas de cada caso.",
      "whatIs": "Negativa de cobertura é a recusa da operadora em autorizar ou custear procedimento, exame, internação, medicamento ou material. As justificativas mais comuns são “fora do rol da ANS”, carência, doença preexistente, tratamento experimental ou off-label, rede credenciada indisponível e limitação de dias de internação. Os contratos de plano de saúde são regidos pela Lei 9.656/1998 e pelo Código de Defesa do Consumidor (Súmula 608 do STJ), salvo os de autogestão.",
      "sections": [
        {
          "title": "O rol da ANS depois da Lei 14.454/2022",
          "paragraphs": [
            "O rol de procedimentos da ANS é a lista de coberturas mínimas obrigatórias. Em 2022, depois de o STJ entender que o rol era, em regra, taxativo, a Lei 14.454/2022 alterou a Lei 9.656/1998 para prever que o rol é referência básica e que tratamentos fora dele devem ser cobertos quando houver comprovação de eficácia à luz das ciências da saúde baseada em evidências, ou recomendação da Conitec ou de órgão de avaliação de tecnologias em saúde de renome internacional.",
            "Em 2025, ao julgar a ADI 7.265, o STF manteve a lei, mas estabeleceu critérios técnicos para a cobertura fora do rol, como prescrição pelo médico assistente, ausência de alternativa terapêutica no rol, comprovação científica de eficácia e segurança e registro na Anvisa. Na prática, um relatório médico bem fundamentado, explicando por que o tratamento é necessário e por que as alternativas do rol não servem, é a peça central do pedido."
          ]
        },
        {
          "title": "Carência, urgência e doença preexistente",
          "paragraphs": [
            "A Lei 9.656/1998 limita a carência para urgência e emergência a 24 horas (art. 12, V, c), e a Súmula 597 do STJ considera abusiva a cláusula que imponha carência maior nesses casos. Para partos a termo, o limite é de 300 dias, e para os demais procedimentos, 180 dias.",
            "Para doenças preexistentes declaradas, a operadora pode aplicar cobertura parcial temporária de até 24 meses para procedimentos de alta complexidade ligados à doença. A Súmula 609 do STJ estabelece que a recusa por doença preexistente é ilícita se a operadora não exigiu exames prévios à contratação ou não provou a má-fé do consumidor."
          ]
        },
        {
          "title": "Prazos máximos de autorização",
          "paragraphs": [
            "A ANS fixa prazos máximos para garantia de atendimento: 7 dias úteis para consultas básicas, 3 dias úteis para exames laboratoriais, 10 dias úteis para os demais exames e terapias, 21 dias úteis para procedimentos de alta complexidade e para cirurgias e internações eletivas, e atendimento imediato para urgência e emergência. Ultrapassado o prazo sem solução, o consumidor pode registrar reclamação na ANS pela Notificação de Intermediação Preliminar (NIP)."
          ]
        },
        {
          "title": "A liminar (tutela de urgência)",
          "paragraphs": [
            "Quando a demora pode agravar a saúde ou colocar a vida em risco, a ação judicial pode trazer pedido de tutela de urgência (art. 300 do CPC), que obriga a operadora a autorizar o procedimento antes do julgamento final. É preciso demonstrar a probabilidade do direito, com prescrição médica e negativa injustificada, e o perigo de dano, com relatório que explique a urgência. Nos casos mais graves, o pedido pode ser apresentado no plantão judiciário.",
            "O tempo de análise depende de cada juízo e do caso concreto; não há prazo garantido. Se a liminar for concedida e descumprida, o juiz pode fixar multa diária e outras medidas para assegurar o cumprimento. A operadora pode recorrer, mas deve cumprir a decisão enquanto ela estiver em vigor. Planos individuais só podem ser rescindidos por fraude ou inadimplência superior a 60 dias, com notificação (art. 13 da Lei 9.656/1998)."
          ]
        },
        {
          "title": "Reembolso e danos morais",
          "paragraphs": [
            "Se o paciente precisou pagar o procedimento por conta própria diante de negativa indevida ou falta de rede, pode pedir reembolso, guardando notas, recibos e a negativa. A recusa indevida de cobertura em situação de urgência costuma ser reconhecida pelo STJ como causa de dano moral, por agravar a aflição de quem já está doente. O valor é fixado pelo juiz conforme as circunstâncias."
          ]
        }
      ],
      "whenYouHaveRight": [
        "Negativa de procedimento previsto no rol da ANS",
        "Negativa de tratamento fora do rol com indicação médica fundamentada e evidência científica",
        "Negativa em urgência ou emergência, ou carência acima de 24 horas nesses casos",
        "Negativa de tratamento oncológico, quimioterapia ou medicamento durante internação",
        "Recusa de próteses e órteses ligadas ao ato cirúrgico",
        "Limitação de dias de internação, inclusive em UTI (Súmula 302 do STJ)",
        "Negativa por doença preexistente sem exame prévio ou prova de má-fé",
        "Demora acima dos prazos máximos de autorização da ANS"
      ],
      "documents": [
        "Carteirinha e contrato do plano de saúde",
        "Pedido e relatório médico detalhado, com CID, justificativa e urgência",
        "Exames e laudos que comprovem a necessidade",
        "Negativa por escrito da operadora (pode ser exigida por lei)",
        "Protocolos de atendimento e reclamação na ANS",
        "Comprovantes de pagamento das mensalidades",
        "Orçamentos ou notas fiscais, se houve pagamento particular"
      ],
      "deadlines": "A operadora deve responder dentro dos prazos máximos da ANS (até 21 dias úteis para cirurgias eletivas e alta complexidade; imediato na urgência). A negativa deve ser informada por escrito quando o consumidor pedir, em até 24 horas. Não há prazo para ajuizar a ação de cobertura enquanto houver necessidade; pedidos de reembolso e indenização devem ser feitos o quanto antes para evitar discussões de prescrição.",
      "faq": [
        {
          "question": "O que fazer quando o plano nega?",
          "answer": "Peça a negativa por escrito com o motivo, reúna o relatório médico e registre reclamação na ANS. Se houver urgência, procure um advogado para avaliar o pedido de liminar."
        },
        {
          "question": "O plano pode negar procedimento fora do rol da ANS?",
          "answer": "Pode, em alguns casos. Pela Lei 14.454/2022 e pelos critérios fixados pelo STF na ADI 7.265, a cobertura fora do rol depende de prescrição médica, ausência de alternativa no rol, evidência científica de eficácia e segurança e registro na Anvisa."
        },
        {
          "question": "Quanto tempo demora para sair a liminar?",
          "answer": "Não há prazo fixo. Pedidos urgentes costumam ser analisados com prioridade, e em situações de risco de vida podem ser levados ao plantão judiciário. O tempo depende do juízo e do caso."
        },
        {
          "question": "O plano pode exigir carência numa emergência?",
          "answer": "Não acima de 24 horas. A Súmula 597 do STJ considera abusiva cláusula que imponha carência maior em urgência e emergência."
        },
        {
          "question": "Posso fazer o procedimento particular e cobrar depois?",
          "answer": "Em situações de urgência ou negativa indevida, é possível pedir reembolso. Guarde notas, recibos, relatório médico e a negativa da operadora."
        },
        {
          "question": "O plano pode cancelar meu contrato porque entrei na Justiça?",
          "answer": "Não. Planos individuais só podem ser rescindidos por fraude ou inadimplência acima de 60 dias, com notificação prévia. Retaliação pode gerar nova discussão judicial."
        },
        {
          "question": "Quanto custa entrar com ação contra o plano?",
          "answer": "Causas de até 40 salários mínimos podem tramitar no Juizado Especial Cível, sem custas em primeiro grau. Casos complexos, que exijam perícia, costumam ir à Justiça comum."
        },
        {
          "question": "Tenho direito a danos morais?",
          "answer": "Pode haver, especialmente quando a negativa indevida ocorre em urgência ou agrava o sofrimento do paciente. Não há valor garantido: o juiz avalia cada caso."
        }
      ]
    },
    "relatedActions": [
      "danos-morais",
      "erro-medico"
    ],
    "updatedAt": "2026-11-05"
  },

  // PREVIDENCIÁRIO - Artigos Atualizados 2025
  // Reescrito em 29/12/2026 (item 209 do SEO-LOOP), juntando a expansão de 05/11/2026 (que saiu de
  // article-expansions/previdenciario.ts). Corrigido: o Meu INSS aceita conta gov.br nível bronze, prata ou ouro (o
  // texto antigo dizia só prata ou ouro). Saíram a frase sobre procurador sem fonte, os exemplos sem fonte, as frases de
  // frequência e "Quando procurar um advogado". Título, palavras-chave e resumo ficaram iguais de propósito.
  // Conferidos em 29/12/2026: no Planalto, Emenda Constitucional 103/2019, arts. 15 a 20, 25, § 2º, 26 (caput e §§ 1º,
  // 2º, 3º, 5º e 6º), 29 e 36, e o art. 195, § 14, da Constituição, incluído por ela; Lei 8.213/1991, arts. 29, § 2º,
  // 29-A (caput e §§ 2º e 3º), 55 (I e §§ 2º e 3º) e 94. No gov.br, a página do serviço Simular Aposentadoria
  // (modificada em 20/08/2026). No site do INSS, as notícias "INSS 2027: conheça as novas regras para se aposentar"
  // (26/11/2026), "Saiba como simular o tempo necessário para se aposentar" (atualizada em 26/10/2026) e "Saiba como
  // consultar extratos de contribuições pelo site ou aplicativo Meu INSS" (atualizada em 28/10/2026).
  {
    id: 'simulacao-aposentadoria',
    nicheId: 'previdenciario',
    slug: 'simular-aposentadoria-meu-inss',
    title: 'Como Simular Sua Aposentadoria no Meu INSS',
    metaTitle: "Simular aposentadoria no Meu INSS: passo a passo e cuidados",
    metaDescription:
      "Como usar o Simular Aposentadoria do Meu INSS, o que o resultado mostra, por que ele pode errar e como conferir o CNIS antes de pedir o benefício.",
    keywords: ['simular aposentadoria', 'Meu INSS', 'quando posso aposentar', 'simulação INSS', 'calcular aposentadoria', 'app INSS'],
    excerpt: 'Aprenda passo a passo como usar o Meu INSS para simular sua aposentadoria, verificar tempo de contribuição e planejar o futuro.',
    content: {
      intro:
        "Em resumo: o serviço Simular Aposentadoria, do Meu INSS, mostra quanto tempo falta para se aposentar em cada regra, por idade ou por tempo de contribuição, com os dados que o INSS tem no Cadastro Nacional de Informações Sociais (CNIS). É gratuito, funciona pelo aplicativo ou pelo site e aceita conta gov.br nível bronze, prata ou ouro. O resultado vale só para consulta e não garante o benefício: a análise definitiva acontece no pedido. Por isso, antes de confiar na data e no valor, confira o extrato do CNIS.",
      whatIs:
        "É a calculadora do INSS dentro do Meu INSS. Ela lê os vínculos, as contribuições e a data de nascimento registrados no CNIS e mostra, para cada regra de aposentadoria, se os requisitos já foram cumpridos ou a data estimada em que serão; também simula o valor do benefício. O INSS usa as informações do CNIS para calcular o benefício e comprovar o tempo de contribuição (Lei 8.213/1991, art. 29-A). Por isso, um erro no cadastro aparece também na simulação.",
      whenYouHaveRight: [
        "Saber quanto tempo falta em cada regra de aposentadoria",
        "Conferir se todos os empregos e contribuições aparecem no CNIS",
        "Comparar as regras de transição de quem já contribuía antes de 13/11/2019",
        "Acompanhar a mudança das regras de um ano para o outro",
        "Baixar o resultado em PDF para guardar ou levar a uma análise",
        "Fazer o pedido de aposentadoria a partir do resultado",
      ],
      documents: [
        "Conta gov.br (nível bronze, prata ou ouro), com CPF e senha",
        "Extrato do CNIS, emitido no próprio Meu INSS",
        "Carteiras de trabalho, inclusive as antigas",
        "Carnês e guias pagas como autônomo, MEI ou facultativo",
        "Contracheques e termos de rescisão, para conferir os salários",
        "Documentos de trabalho rural, serviço militar ou serviço público, se houver",
        "PPP (Perfil Profissiográfico Previdenciário) e laudos, para quem trabalhou exposto a agentes nocivos à saúde",
      ],
      deadlines:
        "A simulação pode ser feita a qualquer momento, sem prazo. As regras de transição, porém, mudam todo ano: em 2027, a regra de pontos passa a exigir 94 pontos para mulheres e 104 para homens, e a idade mínima progressiva passa a 60 anos para mulheres e 65 para homens (Emenda Constitucional 103/2019, arts. 15 e 16). Segundo o INSS, quem cumpriu todos os requisitos de uma regra até 31/12/2026 pode pedir a aposentadoria por ela depois, mesmo com a mudança de 2027.",
      faq: [
        {
          question: "Como simular a aposentadoria no Meu INSS?",
          answer:
            "Entre no Meu INSS, pelo aplicativo ou pelo site, com o CPF e a senha da conta gov.br. Em “Do que você precisa?”, digite “Simular aposentadoria”. Confira ou altere seus dados, como a data de nascimento ou os vínculos, clicando no lápis, e toque em “Recalcular”. No resultado, é possível pedir a aposentadoria ou baixar o PDF.",
        },
        {
          question: "Que nível de conta gov.br é preciso?",
          answer:
            "Bronze, prata ou ouro: a página do serviço no gov.br informa que qualquer um dos três níveis dá acesso à simulação. O serviço é gratuito e o resultado sai na hora.",
        },
        {
          question: "A simulação do Meu INSS é confiável?",
          answer:
            "Ela usa as informações que estão no CNIS. Com o cadastro completo e correto, ajuda a planejar; se faltar um emprego, um salário ou um período, o resultado sai errado. O INSS avisa que o resultado vale só para consulta, não garante o direito e que a análise definitiva só acontece no pedido.",
        },
        {
          question: "A simulação mostra o valor da aposentadoria?",
          answer:
            "Mostra uma estimativa, calculada com os salários que estão no CNIS. Se houver salários faltando ou períodos ainda não reconhecidos, o valor real pode ser diferente. Pela regra geral, o valor é de 60% da média de todos os salários de contribuição desde julho de 1994, mais 2 pontos percentuais por ano de contribuição acima de 20 anos, para homens, ou de 15 anos, para mulheres (Emenda Constitucional 103/2019, art. 26).",
        },
        {
          question: "Por que a data da simulação é diferente da minha conta?",
          answer:
            "O INSS conta a idade e o tempo de contribuição em dias, com as frações, e não só em anos completos; na regra de pontos, isso está na própria Emenda Constitucional 103/2019 (art. 15, § 2º). Além disso, a simulação só considera o que está no CNIS: um vínculo sem data de saída, um período faltando ou um mês com contribuição abaixo do mínimo mudam a data.",
        },
        {
          question: "Mês com contribuição abaixo do mínimo conta?",
          answer:
            "Desde a Reforma da Previdência, só conta como tempo de contribuição o mês em que a contribuição é igual ou maior que a mínima exigida para a categoria (Constituição, art. 195, § 14). Quem recebeu no mês menos que o limite mínimo do salário de contribuição pode complementar a contribuição, usar o que passou do mínimo em outro mês ou agrupar contribuições menores, mas esses ajustes só valem dentro do mesmo ano civil (Emenda Constitucional 103/2019, art. 29).",
        },
        {
          question: "O que fazer se faltar um emprego ou uma contribuição no CNIS?",
          answer:
            "A lei permite pedir, a qualquer momento, a inclusão, a exclusão ou a correção de dados do CNIS, com documentos que comprovem a divergência (Lei 8.213/1991, art. 29-A, § 2º). Segundo o INSS, o caminho é ligar para a Central 135 e pedir o acerto de vínculos e remunerações; depois, o pedido aparece em “Meus pedidos” no Meu INSS, onde se anexam os documentos.",
        },
        {
          question: "Incluir um vínculo na simulação corrige o CNIS?",
          answer:
            "Não. A página do serviço permite incluir vínculos e alterar a data de nascimento no momento da simulação, o que serve para ver como ficaria o resultado. A correção do cadastro é outro pedido, feito com documentos (Lei 8.213/1991, art. 29-A, § 2º), e é ela que faz o período contar no pedido de aposentadoria.",
        },
        {
          question: "Posso pedir a aposentadoria direto pela simulação?",
          answer:
            "O resultado traz a opção “Pedir Aposentadoria”. O INSS orienta que, quando a simulação indica que os requisitos de alguma regra foram cumpridos, o pedido é o caminho para saber se o benefício será concedido, e que podem ser pedidos documentos para comprovar os períodos. Antes de confirmar, confira o CNIS e qual regra está sendo usada.",
        },
        {
          question: "A simulação considera tempo rural, militar, de serviço público ou especial?",
          answer:
            "A simulação trabalha com o que está no CNIS. Períodos que ainda não estão lá, como trabalho rural antigo sem contribuição, serviço militar, tempo em regime próprio de servidor público ou atividade especial ainda não reconhecida, precisam ser comprovados no pedido. A lei admite esses períodos nas condições dela (Lei 8.213/1991, arts. 55 e 94; Emenda Constitucional 103/2019, art. 25, § 2º).",
        },
        {
          question: "Quais regras de aposentadoria a simulação compara?",
          answer:
            "O INSS informa que a simulação traz sete opções de cálculo, entre aposentadoria por idade e por tempo de contribuição. Para quem já contribuía antes de 13/11/2019, valem as regras de transição da Reforma da Previdência: pontos, idade mínima progressiva, pedágio de 50%, pedágio de 100% e aposentadoria por idade (Emenda Constitucional 103/2019, arts. 15 a 18 e 20). Para quem começou a contribuir depois dessa data, vale a regra permanente: 62 anos e 15 anos de contribuição para mulheres; 65 anos e 20 anos de contribuição para homens (art. 19).",
        },
        {
          question: "O que muda na simulação em 2027?",
          answer:
            "Em 2027, a regra de pontos passa a exigir 94 pontos para mulheres e 104 para homens, com 30 e 35 anos de contribuição; a idade mínima progressiva passa a 60 anos para mulheres e 65 para homens, com o mesmo tempo de contribuição (Emenda Constitucional 103/2019, arts. 15 e 16). Para os homens, as duas regras param de subir: 65 anos já em 2027 e 105 pontos em 2028. Para as mulheres, a idade sobe até 62 anos em 2031 e os pontos até 100 em 2033.",
        },
      ],
      sections: [
        {
          title: "Passo a passo no Meu INSS",
          paragraphs: [
            "Baixe o aplicativo Meu INSS (Google Play ou App Store) ou acesse o site do Meu INSS e entre com o CPF e a senha da conta gov.br. Em “Do que você precisa?”, digite “Simular aposentadoria”. A tela mostra os dados que o INSS tem: confira a data de nascimento e os vínculos e, se algo estiver diferente, use o lápis para ajustar e toque em “Recalcular”.",
            "No resultado aparecem as regras de aposentadoria, com o que já foi cumprido e a data estimada para o que falta. O detalhe de cada regra aparece ao abrir as setas ao lado de cada tipo de aposentadoria no arquivo gerado. Vale baixar o PDF e guardar: com ele, dá para comparar a simulação de hoje com a de alguns meses depois.",
            "Para dúvidas sobre o próprio serviço, o INSS indica a Central 135.",
          ],
        },
        {
          title: "Confira o CNIS antes de confiar na data",
          paragraphs: [
            "No Meu INSS, a opção “Extrato de Contribuição (CNIS)” mostra os vínculos, as remunerações e as contribuições registrados em seu nome. O INSS oferece três versões: Relações Previdenciárias, com os períodos trabalhados ou contribuídos; Relações Previdenciárias e Remunerações, que inclui os valores; e Ano Civil, com as contribuições ano a ano a partir de novembro de 2019.",
            "Compare o extrato com as carteiras de trabalho, os carnês e os contracheques. Pontos de atenção: emprego que não aparece, vínculo sem data de saída, meses sem salário, salários menores que os recebidos e meses com contribuição abaixo do mínimo, que desde a Reforma da Previdência não contam como tempo de contribuição, salvo complementação ou agrupamento dentro do mesmo ano civil (Constituição, art. 195, § 14; Emenda Constitucional 103/2019, art. 29).",
            "Para corrigir, a lei permite pedir a inclusão, a exclusão ou a correção de dados, com documentos (Lei 8.213/1991, art. 29-A, § 2º). O INSS orienta a ligar para a Central 135 e pedir o acerto de vínculos e remunerações; depois, o pedido aparece em “Meus pedidos” no Meu INSS, para anexar os documentos. Informações incluídas fora do prazo dependem de comprovação (art. 29-A, § 3º).",
          ],
        },
        {
          title: "O que a simulação não enxerga sozinha",
          paragraphs: [
            "A simulação trabalha com o CNIS. Alguns períodos podem contar para a aposentadoria sem estar lá e, nesse caso, precisam ser comprovados no pedido: o tempo de trabalhador rural anterior à Lei 8.213/1991, que conta sem contribuição, exceto para carência (art. 55, § 2º); o tempo de serviço militar (art. 55, I); o tempo de serviço público em regime próprio, que pode ser somado pela contagem recíproca (art. 94); e a atividade especial, com exposição a agentes nocivos à saúde, exercida até 13/11/2019, que pode ser convertida em tempo comum (Emenda Constitucional 103/2019, art. 25, § 2º).",
            "Para comprovar tempo de serviço, a lei exige início de prova material da época e só admite prova apenas por testemunhas em caso de força maior ou caso fortuito (Lei 8.213/1991, art. 55, § 3º). Documentos do período, como carteira, contratos, recibos, certidões e o PPP, fazem diferença.",
          ],
        },
        {
          title: "As regras de aposentadoria em 2027",
          paragraphs: [
            "Para quem já contribuía antes de 13/11/2019, a Reforma da Previdência criou regras de transição (Emenda Constitucional 103/2019). Pontos (art. 15): 30 anos de contribuição para mulheres e 35 para homens, e a soma da idade com o tempo de contribuição, incluídas as frações, de 94 pontos para mulheres e 104 para homens em 2027. Idade mínima progressiva (art. 16): o mesmo tempo de contribuição e, em 2027, 60 anos para mulheres e 65 para homens.",
            "Pedágio de 50% (art. 17): para quem, em 13/11/2019, tinha mais de 28 anos de contribuição (mulheres) ou mais de 33 (homens); exige completar 30 ou 35 anos e mais metade do tempo que faltava naquela data, sem idade mínima, e o valor leva o fator previdenciário. Pedágio de 100% (art. 20): 57 anos de idade para mulheres e 60 para homens, 30 ou 35 anos de contribuição e mais o mesmo tempo que faltava em 13/11/2019.",
            "Aposentadoria por idade (art. 18): 62 anos para mulheres e 65 para homens, com 15 anos de contribuição. Para quem começou a contribuir depois de 13/11/2019, vale a regra permanente (art. 19): 62 anos e 15 anos de contribuição para mulheres; 65 anos e 20 anos de contribuição para homens.",
          ],
        },
        {
          title: "Como o valor é calculado",
          paragraphs: [
            "Nas regras de pontos, de idade mínima progressiva, de aposentadoria por idade e na regra permanente, o valor é de 60% da média de todos os salários de contribuição desde julho de 1994, com acréscimo de 2 pontos percentuais por ano de contribuição acima de 20 anos, para homens, ou de 15 anos, para mulheres (Emenda Constitucional 103/2019, art. 26, §§ 2º e 5º). A média é limitada ao teto do INSS (art. 26, § 1º). No pedágio de 50%, o valor é a média multiplicada pelo fator previdenciário (art. 17, parágrafo único); no pedágio de 100%, é de 100% da média (art. 26, § 3º, I).",
            "A lei também permite tirar da média as contribuições que reduzem o valor, desde que se mantenha o tempo mínimo de contribuição; o tempo retirado deixa de contar para qualquer fim, inclusive para o acréscimo de 2 pontos percentuais (art. 26, § 6º). Cada ano a mais de contribuição acima de 20 anos, para homens, ou de 15 anos, para mulheres, acrescenta 2 pontos percentuais, mas esperar também significa deixar de receber os meses em que a aposentadoria já poderia ser paga. Comparar as regras e as datas antes de pedir mostra qual caminho rende mais.",
          ],
        },
        {
          title: "Quando vale pedir uma análise",
          paragraphs: [
            "Vale conferir o caso com documentos quando o CNIS tem vínculos faltando ou salários diferentes dos recebidos, quando há tempo rural, militar, de serviço público ou de atividade especial que não aparece na simulação, ou quando duas regras levam a datas ou valores diferentes. A análise compara as regras com o que os documentos provam, e não só com o que está no cadastro, antes de o pedido ser feito.",
          ],
        },
      ],
      titulos: { quando: "Para que a simulação serve", documentos: "O que ter em mãos", prazos: "Quando simular e quando pedir" },
    },
    relatedActions: ['aposentadoria-2025', 'auxilio-doenca', 'bpc-loas'],
    updatedAt: '2026-12-29',
  },

  // FAMÍLIA - Artigos Atualizados
  {
    id: 'divorcio-litigioso',
    nicheId: 'familia',
    slug: 'divorcio-litigioso',
    title: 'Divórcio Litigioso: Quando Não Há Acordo',
    metaTitle: 'Divórcio Litigioso | Sem Acordo, Briga, Contencioso',
    metaDescription: 'Não consegue acordo com seu cônjuge? Entenda como funciona o divórcio litigioso, quanto tempo leva e como proteger seus direitos.',
    keywords: ['divórcio litigioso', 'divórcio sem acordo', 'divórcio brigando', 'divórcio contencioso', 'partilha litigiosa', 'separação difícil'],
    excerpt: 'Saiba como funciona o divórcio quando não há acordo, os passos do processo, quanto tempo demora e como proteger seus interesses.',
    content: {
      intro: 'O divórcio litigioso é o caminho quando não há acordo entre as partes. Quando o casal não consegue concordar sobre bens, guarda dos filhos ou pensão, é necessário recorrer ao Judiciário para decidir.',
      whatIs: 'O divórcio litigioso é aquele em que há discordância sobre um ou mais aspectos: partilha de bens, guarda dos filhos, pensão alimentícia, direito de visitas ou uso do nome. O juiz decide as questões controversas.',
      whenYouHaveRight: [
        'Quando não há acordo sobre a divisão de bens',
        'Quando há disputa pela guarda dos filhos',
        'Quando não há consenso sobre valor de pensão',
        'Quando um dos cônjuges não quer o divórcio',
        'Quando há acusações de infidelidade ou abandono',
        'Quando há violência doméstica envolvida',
      ],
      documents: [
        'Certidão de casamento atualizada',
        'Documentos dos filhos (certidão de nascimento)',
        'Documentos de todos os bens do casal',
        'Extratos bancários e declaração de IR',
        'Comprovantes de renda de ambos',
        'Provas das acusações (se houver)',
      ],
      deadlines: 'O divórcio litigioso pode levar de 1 a 3 anos em média, podendo ser mais longo se houver muitos bens ou disputas intensas pela guarda.',
      faq: [
        {
          question: 'Meu cônjuge não quer o divórcio. Posso me divorciar assim mesmo?',
          answer: 'Sim! No Brasil, o divórcio é um direito potestativo. Não precisa da concordância do outro. O processo seguirá mesmo sem acordo.',
        },
        {
          question: 'Como são divididos os bens no divórcio litigioso?',
          answer: 'Depende do regime de bens. Na comunhão parcial (mais comum), divide-se meio a meio o que foi adquirido durante o casamento.',
        },
        {
          question: 'E se meu cônjuge esconder bens?',
          answer: 'O advogado pode pedir pesquisa de bens (Sisbajud, Renajud, cartórios). Ocultação de bens é crime e pode gerar perda do direito à meação.',
        },
        {
          question: 'Quanto custa um divórcio litigioso?',
          answer: 'Custas judiciais variam por estado e por valor da causa, e quem não pode pagar pode pedir gratuidade. Honorários advocatícios seguem a tabela da OAB e a complexidade do caso.',
        },
      ],
    },
    relatedActions: ['divorcio-consensual', 'pensao-alimenticia', 'guarda'],
    updatedAt: '2025-01-01',
  },
  {
    id: 'revisao-pensao-2025',
    nicheId: 'familia',
    slug: 'revisao-pensao-alimenticia-2025',
    title: 'Revisão de Pensão Alimentícia 2025: Como Aumentar ou Diminuir',
    metaTitle: 'Revisão de Pensão Alimentícia | Aumentar ou Diminuir',
    metaDescription: 'Precisa revisar o valor da pensão? Saiba quando pode pedir aumento ou redução. Veja quando a mudança de renda justifica.',
    keywords: ['revisão pensão', 'aumentar pensão', 'diminuir pensão', 'pensão alimentícia 2025', 'revisional alimentos', 'salário mínimo pensão'],
    excerpt: 'Entenda quando e como pedir revisão do valor da pensão alimentícia, seja para aumentar ou diminuir, e o impacto do novo salário mínimo.',
    content: {
      intro: 'Pensões fixadas em percentual do salário mínimo são reajustadas automaticamente sempre que o mínimo muda. Mas além disso, sempre que houver mudança significativa nas necessidades ou possibilidades, é possível pedir revisão judicial.',
      whatIs: 'A ação revisional de alimentos permite alterar o valor da pensão alimentícia quando há mudança nas circunstâncias que justificaram a fixação original. Pode ser para aumentar (se as necessidades cresceram) ou diminuir (se a capacidade de pagar reduziu).',
      whenYouHaveRight: [
        'Aumento das despesas do filho (escola, saúde)',
        'Perda de emprego ou redução de renda do alimentante',
        'Novo emprego ou aumento de renda do alimentante',
        'Nascimento de novo filho do alimentante',
        'Maioridade do filho sem continuidade de estudos',
        'Mudança significativa no padrão de vida',
      ],
      documents: [
        'Sentença ou acordo anterior que fixou a pensão',
        'Comprovantes de despesas atuais do filho',
        'Comprovante de renda atual de ambas as partes',
        'Declaração de Imposto de Renda',
        'Comprovantes de novas despesas ou dívidas',
        'Documentos que comprovem a mudança alegada',
      ],
      deadlines: 'Não há prazo para pedir revisão. Pode ser feita a qualquer momento que houver mudança significativa nas circunstâncias.',
      faq: [
        {
          question: 'Quanto é a pensão mínima em 2025?',
          answer: 'Não existe valor mínimo em lei, mas o valor é fixado pelo binômio necessidade e possibilidade (art. 1.694 do Código Civil), e para quem não tem emprego formal costuma ser calculado sobre o salário mínimo vigente.',
        },
        {
          question: 'Perdi o emprego. Posso pedir redução da pensão?',
          answer: 'Sim, a perda de emprego é motivo para pedir redução. Você precisará comprovar que está desempregado e buscando trabalho.',
        },
        {
          question: 'Descobri que meu ex ganha mais. Posso pedir aumento?',
          answer: 'Sim, o aumento da capacidade de pagamento justifica revisão. Você pode pedir pesquisa de renda e patrimônio.',
        },
        {
          question: 'Filho fez 18 anos. A pensão acaba automaticamente?',
          answer: 'Não. Se estiver estudando, a pensão pode continuar até 24 anos ou mais. É preciso ação para exonerar ou continuar pagando.',
        },
      ],
    },
    relatedActions: ['pensao-alimenticia', 'guarda', 'divorcio-litigioso'],
    updatedAt: '2025-01-01',
  },

  // CIVIL E PENAL - Artigos de Alta Demanda
  {
    id: 'juizado-especial',
    nicheId: 'civil',
    slug: 'juizado-especial-pequenas-causas',
    title: 'Juizado Especial (Pequenas Causas): Guia Completo',
    metaTitle: 'Juizado Especial | Pequenas Causas Sem Advogado',
    metaDescription: 'Precisa processar alguém? Saiba como usar o Juizado Especial: causas até 40 salários mínimos, sem advogado até 20 e sem custas no 1º grau.',
    keywords: ['pequenas causas', 'juizado especial', 'processo sem advogado', 'JEC', 'causa até 40 salários', 'juizado cível'],
    excerpt: 'Aprenda como funciona o Juizado Especial, quando você pode usar, se precisa de advogado e quanto tempo demora.',
    content: {
      intro: 'O Juizado Especial Cível, conhecido como "pequenas causas", é uma forma rápida e acessível de resolver conflitos de até 40 salários mínimos. Para causas até 20 salários, você não precisa de advogado.',
      whatIs: 'O Juizado Especial é um órgão do Judiciário criado para resolver conflitos de menor complexidade de forma rápida, simples e gratuita. Prioriza a conciliação e não exige advogado para causas menores.',
      whenYouHaveRight: [
        'Causas de até 40 salários mínimos (calculado pelo salário mínimo vigente)',
        'Cobranças de valores devidos',
        'Indenizações por danos morais e materiais',
        'Problemas com produtos e serviços (consumidor)',
        'Acidentes de trânsito de menor gravidade',
        'Cobranças indevidas e negativação',
      ],
      documents: [
        'Documentos pessoais (RG, CPF)',
        'Comprovante de residência',
        'Provas do problema (notas, contratos, fotos)',
        'Dados completos do réu (nome, CPF, endereço)',
        'Orçamentos de reparo (se for o caso)',
        'Protocolos de reclamação',
      ],
      deadlines: 'O prazo para ação varia conforme o tipo (geralmente 5 anos para consumidor, 3 anos para danos). O processo no Juizado costuma durar de 3 a 6 meses.',
      faq: [
        {
          question: 'Preciso de advogado no Juizado Especial?',
          answer: 'Para causas até 20 salários mínimos (valor vigente), não é obrigatório. Acima disso ou em recursos, o advogado é necessário.',
        },
        {
          question: 'O processo no Juizado é gratuito?',
          answer: 'Sim, não há custas para entrar com ação. Só paga se perder e for condenado em custas (raro).',
        },
        {
          question: 'Empresa pode usar o Juizado?',
          answer: 'Microempresas e MEI podem. Empresas maiores, não. No polo passivo (réu), qualquer empresa pode ser processada.',
        },
        {
          question: 'E se a outra parte não aparecer?',
          answer: 'Se o réu não comparecer à audiência, o juiz pode dar ganho de causa a você por revelia.',
        },
      ],
    },
    relatedActions: ['danos-morais', 'cobranca', 'negativacao-indevida'],
    updatedAt: '2025-01-01',
  },
  {
    id: 'crimes-transito',
    nicheId: 'penal',
    slug: 'crimes-transito-embriaguez-volante',
    title: 'Crimes de Trânsito: Embriaguez, Homicídio e Defesa',
    metaTitle: 'Crimes de Trânsito | Embriaguez ao Volante, Lei Seca',
    metaDescription: 'Foi pego na Lei Seca ou envolvido em acidente grave? Saiba as penas, como se defender e quando pode haver prisão.',
    keywords: ['embriaguez volante', 'crime trânsito', 'Lei Seca', 'bafômetro', 'homicídio culposo trânsito', 'lesão corporal trânsito'],
    excerpt: 'Entenda os principais crimes de trânsito, as penas previstas, quando há prisão e como se defender adequadamente.',
    content: {
      intro: 'Crimes de trânsito são cada vez mais severamente punidos no Brasil. A embriaguez ao volante pode levar à prisão, e o homicídio no trânsito com embriaguez tem pena de 5 a 8 anos de reclusão. Conheça seus direitos e como se defender.',
      whatIs: 'Crimes de trânsito são infrações penais previstas no Código de Trânsito Brasileiro (CTB). Diferem das infrações administrativas (multas) por terem consequências criminais: prisão, ficha criminal e suspensão da CNH.',
      whenYouHaveRight: [
        'Defesa em caso de flagrante por embriaguez',
        'Contestar resultado de bafômetro',
        'Negociação de acordos (transação penal)',
        'Defesa em homicídio ou lesão culposa',
        'Suspensão condicional do processo',
        'Substituição de pena por restritivas de direitos',
      ],
      documents: [
        'Boletim de ocorrência',
        'Auto de prisão em flagrante (se houver)',
        'Resultado do teste de alcoolemia',
        'Laudos periciais do veículo e do local',
        'CNH e documento do veículo',
        'Testemunhos e câmeras de segurança',
      ],
      deadlines: 'Se houver prisão em flagrante, a audiência de custódia deve ocorrer em 24 horas. O processo criminal pode levar de 1 a 3 anos.',
      faq: [
        {
          question: 'Posso ser preso por dirigir bêbado?',
          answer: 'Sim, a embriaguez ao volante é crime com pena de 6 meses a 3 anos. Se houver acidente, a pena aumenta significativamente.',
        },
        {
          question: 'Sou obrigado a fazer o teste do bafômetro?',
          answer: 'Não pode ser forçado, mas a recusa pode ser usada contra você e gera multa administrativa. Exame de sangue só com sua autorização ou ordem judicial.',
        },
        {
          question: 'Qual a pena por matar alguém no trânsito?',
          answer: 'Homicídio culposo no trânsito: 2 a 4 anos de detenção (art. 302 do CTB), com aumento em algumas situações, como omissão de socorro. Sob influência de álcool ou outra substância: 5 a 8 anos de reclusão (art. 302, §3º).',
        },
        {
          question: 'Posso perder a CNH definitivamente?',
          answer: 'A suspensão pode durar de 2 meses a 5 anos. Em reincidência ou crimes graves, pode ser cassada por até 5 anos.',
        },
      ],
    },
    relatedActions: ['defesa-flagrante', 'habeas-corpus', 'acompanhamento-delegacia'],
    updatedAt: '2025-01-01',
  },
  // NOVOS ARTIGOS - TRABALHISTA
  // Reescrito em 29/12/2026 (item 208 do SEO-LOOP), juntando a expansão de 05/11/2026 (que saiu de
  // article-expansions/trabalhista.ts). Corrigidos: a redução por norma coletiva não depende de refeitório (o refeitório
  // é exigência só da redução por ato do Ministério, art. 71, § 3º); o intervalo não é "norma de saúde" para fins de
  // negociação coletiva (art. 611-B, parágrafo único); entrou o acordo individual do empregado do art. 444, parágrafo
  // único, e a regra dos domésticos. Saíram a regra antiga de antes da Reforma, os reflexos não conferidos, as frases
  // de frequência e "Quando procurar um advogado". Título, palavras-chave e resumo ficaram iguais de propósito.
  // Conferidos em 29/12/2026: no Planalto, CLT, arts. 4º, 11, 59-A, 62, III, 66, 71 (caput e §§ 1º a 5º), 74, § 2º,
  // 75-B, §§ 2º e 3º, 444, parágrafo único, 611-A, III, e 611-B, parágrafo único; Lei Complementar 150/2015, arts. 13 e
  // 15. No TST (jurisprudencia.tst.jus.br), a Súmula 437 e a OJ 355 da SDI-1 estão canceladas por perda de eficácia a
  // partir de 11/11/2017 (Res. 225/2025). Constituição, art. 7º, XXIX, conferido em 29/12 (item 205).
  {
    id: 'intervalo-intrajornada',
    nicheId: 'trabalhista',
    slug: 'intervalo-intrajornada-almoco',
    title: 'Intervalo Intrajornada: Seus Direitos ao Horário de Almoço',
    metaTitle: "Intervalo de almoço: regras da CLT e o que fazer se faltar",
    metaDescription:
      "Quanto tempo de almoço a CLT exige, quando o intervalo pode cair para 30 minutos e como é pago o intervalo não concedido. Veja as regras e o prazo.",
    keywords: ['intervalo intrajornada', 'horário almoço', 'intervalo trabalho', 'descanso não concedido', 'hora extra intervalo', 'CLT intervalo'],
    excerpt: 'Saiba quais são seus direitos em relação ao intervalo de almoço e o que fazer quando a empresa não concede o tempo mínimo.',
    content: {
      intro:
        "Em resumo: quem trabalha mais de 6 horas seguidas tem direito a um intervalo de no mínimo 1 hora para repouso e alimentação; quem trabalha mais de 4 e até 6 horas, a 15 minutos (CLT, art. 71, caput e § 1º). O intervalo não conta como hora trabalhada (art. 71, § 2º). Se a empresa não concede o intervalo ou concede só parte dele, paga o tempo que faltou com acréscimo de 50% sobre o valor da hora normal, como indenização (art. 71, § 4º). O intervalo de 1 hora só pode ser reduzido nos casos da lei, como a norma coletiva que mantém pelo menos 30 minutos (art. 611-A, III).",
      whatIs:
        "É o descanso dentro da jornada, usado para repouso e alimentação. A duração depende de quanto o trabalho contínuo dura: passando de 6 horas, o intervalo é de no mínimo 1 hora e de no máximo 2 horas, salvo acordo escrito ou norma coletiva; passando de 4 e não de 6 horas, é de 15 minutos (CLT, art. 71, caput e § 1º). Para o empregado doméstico, as regras estão na Lei Complementar 150/2015 (art. 13).",
      whenYouHaveRight: [
        "Intervalo menor que o mínimo da lei, sem norma coletiva ou outra base legal para a redução",
        "Trabalho durante o almoço, como atender clientes, telefone ou mensagens da empresa",
        "Intervalo passado aguardando ou executando ordens, o que é tempo de serviço (CLT, art. 4º)",
        "Ponto com intervalo pré-assinalado que não foi usufruído de fato",
        "Trabalho contínuo que passa de 6 horas na prática, com intervalo de só 15 minutos",
        "Teletrabalho por jornada sem intervalo (o teletrabalho por produção ou tarefa fica fora dessas regras)",
      ],
      documents: [
        "Registros de ponto, inclusive os que trazem o intervalo pré-assinalado",
        "Mensagens e e-mails de trabalho enviados no horário do almoço",
        "Nomes de colegas que presenciaram a rotina",
        "Escalas de trabalho",
        "Contrato de trabalho",
        "Convenção ou acordo coletivo da categoria",
      ],
      deadlines:
        "O intervalo não concedido pode ser cobrado dentro do prazo de 5 anos, até o limite de 2 anos depois do fim do contrato (CLT, art. 11; Constituição Federal, art. 7º, XXIX). Quem já saiu da empresa tem até 2 anos para entrar com a ação, e os meses mais antigos vão saindo do prazo de 5 anos com o tempo.",
      faq: [
        {
          question: "Quanto tempo de almoço a CLT exige?",
          answer:
            "Para quem trabalha mais de 6 horas seguidas, no mínimo 1 hora e, salvo acordo escrito ou norma coletiva, no máximo 2 horas. Para quem trabalha mais de 4 e até 6 horas, 15 minutos (CLT, art. 71, caput e § 1º).",
        },
        {
          question: "Quanto recebo por intervalo não concedido?",
          answer:
            "A empresa paga apenas o tempo que faltou, com acréscimo de 50% sobre o valor da hora normal, e a lei diz que esse pagamento tem natureza indenizatória (CLT, art. 71, § 4º, na redação da Lei 13.467/2017). Exemplo: quem tinha direito a 1 hora e teve 20 minutos recebe 40 minutos com o acréscimo, em cada dia em que isso aconteceu. A antiga Súmula 437 do TST, que mandava pagar a hora inteira, foi cancelada em 2025, por perda de eficácia a partir de 11/11/2017.",
        },
        {
          question: "A empresa pode reduzir meu intervalo para 30 minutos?",
          answer:
            "Só nos casos da lei: por convenção ou acordo coletivo, com mínimo de 30 minutos para jornadas acima de 6 horas (CLT, art. 611-A, III); por ato do Ministério do Trabalho, quando o estabelecimento tem refeitório que atende às exigências e os empregados não fazem horas extras (art. 71, § 3º); ou por acordo individual do empregado com diploma de nível superior e salário mensal igual ou superior a duas vezes o teto dos benefícios do INSS (art. 444, parágrafo único). Para o doméstico, a redução a 30 minutos pode ser feita por acordo escrito prévio (Lei Complementar 150/2015, art. 13).",
        },
        {
          question: "Posso trocar o horário de almoço por sair mais cedo?",
          answer:
            "Por acordo individual, em regra, não: fora das situações da lei, como a norma coletiva e o empregado com diploma de nível superior e salário mensal igual ou superior a duas vezes o teto do INSS, o acordo individual não basta para reduzir o intervalo (CLT, arts. 71, 444, parágrafo único, e 611-A, III).",
        },
        {
          question: "Quem trabalha 6 horas tem direito a 1 hora de almoço?",
          answer:
            "A lei leva em conta a duração do trabalho contínuo: se passa de 4 e não de 6 horas, o intervalo é de 15 minutos (CLT, art. 71, § 1º); se passa de 6 horas, o intervalo mínimo é de 1 hora (art. 71). Quem é contratado para 6 horas, mas trabalha mais que isso por causa de horas extras, pode ter direito ao intervalo maior.",
        },
        {
          question: "O intervalo de almoço conta como hora trabalhada?",
          answer:
            "Não. Os intervalos de descanso não são computados na duração do trabalho (CLT, art. 71, § 2º). Mas, se o trabalhador fica aguardando ou executando ordens durante o intervalo, esse tempo é considerado de serviço (art. 4º).",
        },
        {
          question: "A empresa pode me deixar de prontidão no almoço?",
          answer:
            "Se o trabalhador precisa atender, responder mensagens ou aguardar ordens durante o intervalo, esse tempo é de serviço (CLT, art. 4º), e o intervalo deixa de ser de descanso. Nesse caso, o tempo que faltou do intervalo pode ser cobrado (art. 71, § 4º).",
        },
        {
          question: "O ponto pode vir com o intervalo já marcado?",
          answer:
            "Pode. Nos estabelecimentos com mais de 20 trabalhadores, a CLT obriga o registro da entrada e da saída e permite a pré-assinalação do período de repouso (art. 74, § 2º). Se o intervalo marcado não foi usufruído de fato, isso pode ser provado com testemunhas, mensagens e outros registros.",
        },
        {
          question: "Vale para quem trabalha em home office?",
          answer:
            "Vale para o teletrabalho por jornada. Quem trabalha em teletrabalho por produção ou tarefa fica fora das regras de duração do trabalho da CLT, inclusive as de intervalo (arts. 62, III, e 75-B, §§ 2º e 3º).",
        },
        {
          question: "Empregada doméstica tem direito a quanto tempo de almoço?",
          answer:
            "No mínimo 1 hora e no máximo 2 horas, com possibilidade de redução a 30 minutos por acordo escrito prévio (Lei Complementar 150/2015, art. 13). Se a empregada mora no local de trabalho, o intervalo pode ser dividido em dois períodos de pelo menos 1 hora cada, até o limite de 4 horas por dia, com anotação no registro de horário (art. 13, §§ 1º e 2º).",
        },
        {
          question: "Como fica o intervalo na escala 12x36?",
          answer:
            "Na escala 12x36, a lei permite que os intervalos para repouso e alimentação sejam concedidos ou indenizados (CLT, art. 59-A). Se não houve intervalo nem indenização, o tempo pode ser cobrado; vale conferir também o que diz a norma coletiva da categoria.",
        },
      ],
      sections: [
        {
          title: "Como é calculado o intervalo não concedido",
          paragraphs: [
            "Desde a Reforma Trabalhista (Lei 13.467/2017), a empresa paga apenas os minutos que faltaram do intervalo, com acréscimo de 50% sobre o valor da hora normal, e a lei define esse pagamento como indenização (CLT, art. 71, § 4º). Se o trabalhador tinha direito a 1 hora e teve 20 minutos, recebe 40 minutos com o acréscimo.",
            "Para estimar o total, multiplique os minutos que faltaram pelo número de dias em que isso aconteceu e pelo valor da hora normal com o acréscimo de 50%. A regra antiga, que mandava pagar a hora inteira, vinha da Súmula 437 do TST, cancelada em 2025 por perda de eficácia a partir de 11/11/2017.",
          ],
        },
        {
          title: "Quando o intervalo pode ser reduzido",
          paragraphs: [
            "A convenção ou o acordo coletivo podem reduzir o intervalo, desde que mantenham pelo menos 30 minutos nas jornadas acima de 6 horas (CLT, art. 611-A, III). Para fins de negociação coletiva, a CLT diz que as regras sobre intervalos não são consideradas normas de saúde, higiene e segurança do trabalho (art. 611-B, parágrafo único).",
            "A redução também pode ser feita por ato do Ministério do Trabalho, quando o estabelecimento atende às exigências de organização dos refeitórios e os empregados não fazem horas extras (art. 71, § 3º), e por acordo individual do empregado com diploma de nível superior e salário mensal igual ou superior a duas vezes o teto dos benefícios do INSS (art. 444, parágrafo único). Para motoristas, cobradores e trabalhadores afins do transporte coletivo de passageiros, a norma coletiva pode reduzir e fracionar o intervalo (art. 71, § 5º).",
            "Fora dessas situações, o acordo assinado só entre o empregado e a empresa não basta para reduzir o intervalo, e os minutos que faltaram podem ser cobrados.",
          ],
        },
        {
          title: "Exemplos de intervalo suprimido",
          paragraphs: [
            "Almoçar no posto de trabalho atendendo clientes ou telefone; passar o intervalo com o rádio ou o celular da empresa, com a obrigação de responder; ter o intervalo pré-assinalado no ponto e voltar ao trabalho em poucos minutos; trabalhar sozinho no turno, sem poder sair do posto, como vigilantes e caixas de pequenos comércios.",
            "Nessas situações, testemunhas e mensagens enviadas no horário do almoço ajudam a mostrar que o intervalo não foi usufruído.",
          ],
        },
        {
          title: "Descanso entre jornadas e escala 12x36",
          paragraphs: [
            "Além do intervalo de almoço, a CLT exige pelo menos 11 horas seguidas de descanso entre uma jornada e outra (art. 66); para o doméstico, a regra é a mesma (Lei Complementar 150/2015, art. 15). Quem sai às 23h e volta às 7h teve só 8 horas de descanso. Vale guardar os registros de ponto que mostram esses horários: a Orientação Jurisprudencial 355 do TST, que tratava do pagamento dessas horas, foi cancelada em 2025, e a forma de cobrar depende do caso.",
            "Na escala 12x36, a lei permite que os intervalos para repouso e alimentação sejam concedidos ou indenizados (CLT, art. 59-A). Confira também o que diz a norma coletiva da categoria.",
          ],
        },
        {
          title: "Quando vale pedir uma análise",
          paragraphs: [
            "Vale conferir o caso quando o intervalo é reduzido todos os dias sem norma coletiva, quando o ponto registra um intervalo que não existiu ou quando o trabalhador fica à disposição da empresa durante o almoço. Como os meses mais antigos vão saindo do prazo de 5 anos, organizar as provas cedo evita perder parte do que pode ser cobrado.",
          ],
        },
      ],
      titulos: { quando: "Situações de intervalo irregular", documentos: "Provas que ajudam", prazos: "Prazo para cobrar" },
    },
    relatedActions: ['horas-extras', 'demissao-sem-justa-causa'],
    updatedAt: '2026-12-29',
  },
  // Reescrito em 29/12/2026 (item 200 do SEO-LOOP), juntando a expansão de novembro (que saiu de
  // article-expansions/trabalhista.ts) e tirando o que prometia demais. Título e palavras-chave ficaram iguais de
  // propósito: são eles que escolhem os relacionados automáticos das outras páginas.
  // Conferidos em 29/12/2026 no Planalto: ADCT, art. 10, II, a e b; CLT, arts. 165, 391-A (o parágrafo único fala em
  // guarda provisória para fins de adoção), 472, 500 e 543, §§ 3º e 5º; Lei Complementar 146/2014; Lei 8.213/1991,
  // arts. 21, IV, d, e 118; Constituição, art. 7º, XXIX. No site do TST: Súmulas 244 (I a III), 339 (I e II), 378, 379
  // e 396 (I); OJ 399 da SBDI-1; OJ 30 da SDC. No site do STF: teses dos Temas 497 (RE 629.053) e 542 (RE 842.844).
  // Saiu a "exceção do trabalho temporário" da expansão: o Tema 542 do STF garante a estabilidade à gestante
  // contratada por tempo determinado. O resumo (excerpt) ficou o antigo porque ele pontua os artigos das páginas de
  // perguntas (faq-internal-links.ts), e duas delas estão na aposta do item 72.
  {
    id: 'estabilidade-provisoria',
    nicheId: 'trabalhista',
    slug: 'estabilidade-provisoria-emprego',
    title: 'Estabilidade no Emprego: Gestante, CIPA, Acidente e Mais',
    metaTitle: "Estabilidade provisória: gestante, acidentado e CIPA",
    metaDescription:
      "Quem tem estabilidade no emprego: gestante, acidentado, membro da CIPA e dirigente sindical. Veja os prazos, a reintegração e o contrato de experiência.",
    keywords: ['estabilidade emprego', 'estabilidade gestante', 'estabilidade CIPA', 'estabilidade acidente trabalho', 'demissão ilegal', 'reintegração'],
    excerpt: 'Conheça todas as situações que garantem estabilidade provisória no emprego e o que fazer se for demitido irregularmente.',
    content: {
      intro:
        "Em resumo: estabilidade provisória é o período em que a empresa não pode dispensar o empregado sem justa causa. A gestante tem essa garantia da confirmação da gravidez até cinco meses após o parto, e o membro eleito da CIPA, do registro da candidatura até um ano após o fim do mandato (Ato das Disposições Constitucionais Transitórias, art. 10, II). Quem sofreu acidente do trabalho tem no mínimo 12 meses depois do fim do auxílio-doença acidentário (Lei 8.213/1991, art. 118), e o dirigente sindical, do registro da candidatura até um ano após o fim do mandato (CLT, art. 543, § 3º). Abaixo estão quem tem direito, o que vale no contrato de experiência e como funcionam a reintegração e a indenização.",
      whatIs:
        "A estabilidade provisória, também chamada de garantia provisória de emprego, impede a dispensa sem justa causa durante um período definido pela lei ou pela norma coletiva. Ela não impede a justa causa: se houver falta grave comprovada, o contrato pode ser encerrado, e, no caso do dirigente sindical, a falta grave precisa ser apurada em inquérito judicial (Súmula 379 do TST). Quem é dispensado sem justa causa durante a estabilidade pode pedir a volta ao emprego; terminado o período, são devidos os salários e demais direitos entre a dispensa e o fim da estabilidade (Súmula 396 do TST).",
      whenYouHaveRight: [
        "Gestante: da confirmação da gravidez até cinco meses após o parto, mesmo que a empresa não soubesse da gravidez (Ato das Disposições Constitucionais Transitórias, art. 10, II, b; Súmula 244, I, do TST)",
        "Gravidez confirmada durante o aviso prévio, trabalhado ou indenizado: a estabilidade também é garantida (CLT, art. 391-A)",
        "Empregado adotante que recebeu a guarda provisória para fins de adoção (CLT, art. 391-A, parágrafo único) e, se a mãe falecer, quem tiver a guarda do filho (Lei Complementar 146/2014)",
        "Acidente do trabalho ou doença do trabalho: no mínimo 12 meses depois do fim do auxílio-doença acidentário (Lei 8.213/1991, art. 118; Súmula 378 do TST)",
        "Membro da CIPA eleito pelos empregados, titular ou suplente: do registro da candidatura até um ano após o fim do mandato (Ato das Disposições Constitucionais Transitórias, art. 10, II, a; Súmula 339 do TST)",
        "Dirigente sindical, inclusive suplente: do registro da candidatura até um ano após o fim do mandato, salvo falta grave apurada (CLT, art. 543, § 3º)",
        "Pré-aposentadoria e outras garantias: só quando previstas na convenção ou no acordo coletivo da categoria",
      ],
      documents: [
        "Carteira de trabalho e contrato de trabalho",
        "Exame ou laudo com a data provável da gestação (gestante)",
        "Comunicação de Acidente de Trabalho (CAT) e decisão do INSS sobre o benefício (acidentado)",
        "Ata da eleição ou comprovante do registro da candidatura (CIPA e sindicato)",
        "Convenção ou acordo coletivo da categoria",
        "Aviso de dispensa e termo de rescisão",
      ],
      deadlines:
        "A gestante tem estabilidade até cinco meses após o parto; o acidentado, por no mínimo 12 meses depois do fim do auxílio-doença acidentário; o membro da CIPA e o dirigente sindical, até um ano após o fim do mandato. A ação na Justiça do Trabalho deve ser proposta em até 2 anos depois do fim do contrato (Constituição, art. 7º, XXIX), e entrar com ela depois do fim da estabilidade não é abuso de direito (OJ 399 da SBDI-1 do TST).",
      faq: [
        {
          question: "Fui demitida grávida. O que fazer?",
          answer:
            "A dispensa sem justa causa da gestante é proibida desde a confirmação da gravidez até cinco meses após o parto (Ato das Disposições Constitucionais Transitórias, art. 10, II, b). Durante esse período, é possível pedir a reintegração; terminado o período, a garantia se converte nos salários e demais direitos correspondentes (Súmula 244, II, do TST). Vale guardar o exame com a data da gestação e o aviso de dispensa.",
        },
        {
          question: "Descobri a gravidez depois de ser demitida. Ainda tenho estabilidade?",
          answer:
            "Sim, se a gravidez começou antes da dispensa. O STF fixou que a estabilidade só exige que a gravidez seja anterior à dispensa sem justa causa (Tema 497), o TST diz que o desconhecimento da gravidez pela empresa não afasta o direito (Súmula 244, I), e a confirmação da gravidez durante o aviso prévio, trabalhado ou indenizado, também garante a estabilidade (CLT, art. 391-A).",
        },
        {
          question: "A estabilidade vale no contrato de experiência?",
          answer:
            "Para a gestante, sim: a Súmula 244, III, do TST garante a estabilidade mesmo no contrato por tempo determinado, e o STF decidiu que a gestante tem direito à estabilidade também quando é contratada por tempo determinado (Tema 542). Para o acidentado, a Súmula 378, III, do TST também garante a estabilidade no contrato por tempo determinado.",
        },
        {
          question: "Acidente de trajeto dá estabilidade?",
          answer:
            "O acidente no percurso entre a casa e o trabalho é equiparado ao acidente do trabalho (Lei 8.213/1991, art. 21, IV, d). A estabilidade de 12 meses depois do fim do benefício vale quando houve afastamento de mais de 15 dias com auxílio-doença acidentário (Súmula 378, II, do TST).",
        },
        {
          question: "Membro da CIPA pode ser demitido?",
          answer:
            "Só por motivo disciplinar, técnico, econômico ou financeiro; fora disso, a dispensa é arbitrária, e cabe à empresa provar o motivo na Justiça do Trabalho, sob pena de reintegrar o empregado (CLT, art. 165). A garantia vale do registro da candidatura até um ano após o fim do mandato, inclusive para o suplente (Súmula 339, I, do TST). Se o estabelecimento é extinto, não há reintegração nem indenização do período (Súmula 339, II).",
        },
        {
          question: "Quem tem estabilidade pode ser demitido por justa causa?",
          answer:
            "Sim. A estabilidade protege contra a dispensa sem justa causa, não contra a justa causa comprovada. No caso do dirigente sindical, a falta grave precisa ser apurada em inquérito judicial (Súmula 379 do TST).",
        },
        {
          question: "Posso abrir mão da estabilidade?",
          answer:
            "O pedido de demissão do empregado estável só vale com a assistência do sindicato ou, se não houver sindicato, perante a autoridade do Ministério do Trabalho ou da Justiça do Trabalho (CLT, art. 500). Para o TST, é nula a cláusula de norma coletiva que permita à gestante renunciar à garantia de emprego (OJ 30 da SDC). Acordo para encerrar o contrato deve ser feito com orientação, porque a estabilidade protege o emprego e os salários do período.",
        },
        {
          question: "Quanto tempo tenho para pedir a reintegração?",
          answer:
            "A ação deve ser proposta em até 2 anos depois do fim do contrato (Constituição, art. 7º, XXIX). A volta ao emprego só é garantida enquanto dura a estabilidade; depois disso, são devidos os salários do período entre a dispensa e o fim da estabilidade (Súmula 396, I, do TST), e entrar com a ação depois desse fim não é abuso de direito (OJ 399 da SBDI-1 do TST).",
        },
        {
          question: "Se a mãe falecer, a estabilidade passa para alguém?",
          answer:
            "Sim. Se a mãe falecer, a garantia de emprego até cinco meses após o parto fica assegurada a quem tiver a guarda do filho (Lei Complementar 146/2014).",
        },
      ],
      sections: [
        {
          title: "Gestante: os pontos que geram mais dúvida",
          paragraphs: [
            "A estabilidade existe mesmo que a empresa não soubesse da gravidez (Súmula 244, I, do TST); o que importa é a gravidez ser anterior à dispensa sem justa causa (STF, Tema 497). A confirmação da gravidez durante o aviso prévio, trabalhado ou indenizado, também garante a estabilidade (CLT, art. 391-A).",
            "A mesma garantia vale para o empregado adotante que recebeu a guarda provisória para fins de adoção (CLT, art. 391-A, parágrafo único) e, se a mãe falecer, para quem tiver a guarda do filho (Lei Complementar 146/2014). No contrato por tempo determinado, como o de experiência, a gestante também tem a estabilidade (Súmula 244, III, do TST; STF, Tema 542).",
          ],
        },
        {
          title: "CIPA e dirigente sindical",
          paragraphs: [
            "Na CIPA, a garantia vale para os representantes eleitos pelos empregados, titulares e suplentes, do registro da candidatura até um ano após o fim do mandato (Ato das Disposições Constitucionais Transitórias, art. 10, II, a; Súmula 339, I, do TST). A dispensa só pode se fundar em motivo disciplinar, técnico, econômico ou financeiro, e cabe à empresa provar esse motivo (CLT, art. 165).",
            "O dirigente sindical, inclusive o suplente, tem estabilidade do registro da candidatura até um ano após o fim do mandato, e o sindicato deve comunicar à empresa, por escrito e em 24 horas, o registro da candidatura e, depois, a eleição e a posse (CLT, art. 543, §§ 3º e 5º). A dispensa por falta grave depende de inquérito judicial (Súmula 379 do TST).",
          ],
        },
        {
          title: "Reintegração ou indenização",
          paragraphs: [
            "Durante a estabilidade, o pedido principal é a volta ao emprego. Terminado o período, não há mais reintegração, e são devidos os salários e demais direitos entre a dispensa e o fim da estabilidade (Súmula 396, I, do TST; Súmula 244, II, para a gestante).",
            "Entrar com a ação depois do fim da estabilidade, dentro do prazo de 2 anos, não é abuso de direito (OJ 399 da SBDI-1 do TST). Ainda assim, quem quer voltar ao trabalho precisa agir enquanto a estabilidade está em curso.",
          ],
        },
        {
          title: "Pré-aposentadoria, serviço militar e normas coletivas",
          paragraphs: [
            "Não há lei geral que garanta estabilidade a quem está perto de se aposentar. Essa proteção, quando existe, vem da convenção ou do acordo coletivo da categoria, que define o tempo e as condições, como avisar a empresa por escrito.",
            "O afastamento para o serviço militar ou outro encargo público não pode ser motivo para encerrar o contrato, e, para voltar ao cargo, o empregado deve avisar a empresa, por telegrama ou carta registrada, em até 30 dias da baixa ou do fim do encargo (CLT, art. 472).",
          ],
        },
        {
          title: "Quando vale pedir uma análise",
          paragraphs: [
            "Vale conferir logo depois da dispensa quando havia gravidez, acidente ou doença do trabalho, mandato na CIPA ou no sindicato, ou garantia prevista na norma coletiva, e antes de assinar pedido de demissão ou acordo para encerrar o contrato.",
          ],
        },
      ],
      titulos: { quando: "Quem tem estabilidade provisória", documentos: "Documentos que ajudam a provar", prazos: "Prazos da estabilidade e da ação" },
    },
    relatedActions: ['demissao-sem-justa-causa', 'acidente-trabalho'],
    updatedAt: '2026-12-29',
  },
  // Reescrito em 29/12/2026 (item 114 do SEO-LOOP). Conferidos no Planalto: CLT, arts. 62, III, e 75-A a 75-F (redação
  // da Lei 14.442/2022); Lei 14.457/2022, art. 7º; Lei 8.213/1991, arts. 19 e 21, § 1º. Jornada de 42 e 40 horas: os
  // mesmos dados da EC 141/2026 do artigo do fim da escala 6x1, conferidos antes. Também conferidos: CLT, art. 2º; Lei
  // 7.418/1985, art. 1º; Lei 8.213/1991, art. 20; Constituição, art. 5º, X. A expansão de novembro deste artigo saiu
  // de article-expansions/trabalhista.ts: o que ela tinha de próprio está aqui.
  {
    id: 'home-office-teletrabalho',
    nicheId: 'trabalhista',
    slug: 'home-office-teletrabalho-direitos',
    title: "Home Office e Teletrabalho em 2027: Direitos, Equipamentos, Hora Extra e Volta ao Presencial",
    metaTitle: "Home office em 2027: direitos, equipamentos e horas extras",
    metaDescription:
      "Home office na CLT: contrato escrito define equipamentos e despesas, quem trabalha por jornada tem hora extra e a volta ao presencial tem 15 dias de transição.",
    keywords: [
      "home office",
      "teletrabalho",
      "home office clt",
      "direitos home office",
      "hora extra home office",
      "empresa paga internet home office",
      "volta ao presencial",
      "trabalho remoto",
      "teletrabalho 2027",
      "acidente home office",
    ],
    excerpt:
      "O que a CLT diz sobre home office: contrato escrito, equipamentos e despesas, jornada e hora extra, volta ao presencial com 15 dias de transição, acidente em casa e quem tem prioridade para o teletrabalho.",
    content: {
      intro:
        "Em resumo: no home office com carteira assinada, o teletrabalho precisa estar escrito no contrato, e é o contrato escrito que diz quem compra e mantém o computador e a internet e como as despesas são reembolsadas (CLT, arts. 75-C e 75-D). Quem trabalha por jornada tem direito a hora extra como no escritório; quem trabalha por produção ou tarefa fica fora das regras de jornada (art. 75-B, §§ 2º e 3º). A empresa pode determinar a volta ao presencial, com transição mínima de 15 dias e aditivo ao contrato (art. 75-C, § 2º).",
      whatIs:
        "Teletrabalho, ou trabalho remoto, é o trabalho feito fora das dependências da empresa, de maneira preponderante ou não, com uso de tecnologias de informação e de comunicação, desde que não seja trabalho externo (CLT, art. 75-B). Ir à empresa para atividades específicas, mesmo com frequência, não tira o regime de teletrabalho (art. 75-B, § 1º). Por isso, o home office integral e o modelo híbrido entram na regra, e estagiários e aprendizes também podem trabalhar assim (art. 75-B, § 6º).",
      whenYouHaveRight: [
        "Contrato ou aditivo dizendo que o trabalho é remoto: a CLT exige que isso conste por escrito (art. 75-C)",
        "Equipamentos, infraestrutura e reembolso de despesas como o contrato escrito previr; o que a empresa fornece para o trabalho não é salário (art. 75-D)",
        "Hora extra, com pelo menos 50% a mais, quando o trabalho remoto é por jornada (art. 75-B, § 2º); por produção ou tarefa, não há controle de jornada (art. 62, III)",
        "No trabalho por jornada, o limite geral: até 42 horas por semana desde 16/12/2026 e até 40 horas a partir de 16/12/2027, com 2 dias de descanso semanal (Emenda Constitucional 141/2026)",
        "Transição de pelo menos 15 dias, com aditivo, quando a empresa determina a volta ao presencial (art. 75-C, § 2º)",
        "Prioridade nas vagas de teletrabalho para empregados com deficiência e para quem tem filho ou criança sob guarda judicial de até 4 anos (art. 75-F) e, pela Lei 14.457/2022, de até 6 anos ou com deficiência",
        "Proteção de acidente do trabalho quando o acidente acontece pelo exercício do trabalho, mesmo em casa (Lei 8.213/1991, art. 19)",
      ],
      documents: [
        "Contrato de trabalho e aditivos que tratam do teletrabalho",
        "Política interna de home office e o termo de responsabilidade sobre saúde e segurança (CLT, art. 75-E)",
        "Comprovantes de gastos com internet, energia e equipamentos, se o contrato prevê reembolso",
        "Registros de jornada: ponto eletrônico, horários de acesso aos sistemas, e-mails e mensagens fora do horário",
        "A comunicação da empresa mandando voltar ao presencial, com a data",
        "Em acidente ou doença: atestados, a CAT e o relato de como aconteceu durante o trabalho",
      ],
      deadlines:
        "Volta ao presencial por decisão da empresa: transição de pelo menos 15 dias, com registro em aditivo (CLT, art. 75-C, § 2º). Jornada de quem trabalha por jornada: até 42 horas semanais desde 16/12/2026 e até 40 horas a partir de 16/12/2027 (Emenda Constitucional 141/2026). Para cobrar na Justiça do Trabalho, o prazo é de 2 anos depois do fim do contrato, alcançando os últimos 5 anos (Constituição, art. 7º, XXIX).",
      titulos: { quando: "O que a lei garante no home office", documentos: "Documentos para guardar", prazos: "Prazos e limites" },
      sections: [
        {
          title: "Equipamentos, internet e energia: quem paga",
          paragraphs: [
            "A CLT não diz que a empresa sempre paga o computador e a internet. Ela manda que o contrato escrito defina quem compra, mantém ou fornece os equipamentos e a infraestrutura do trabalho remoto e como fica o reembolso das despesas do empregado (art. 75-D). O que a empresa fornece para o trabalho não integra o salário (art. 75-D, parágrafo único).",
            "Se o contrato não trata do assunto e o empregado pagou gastos que eram da atividade da empresa, é possível discutir o reembolso, porque é o empregador quem assume os riscos da atividade econômica (CLT, art. 2º). Confira também a convenção ou o acordo coletivo da categoria, que valem para quem está em teletrabalho conforme a base territorial do estabelecimento de lotação (art. 75-B, § 7º), e guarde os comprovantes dos gastos feitos para o trabalho.",
          ],
        },
        {
          title: "Jornada, hora extra e mensagens fora do horário",
          paragraphs: [
            "No home office por jornada, valem as regras de duração do trabalho da CLT, e o que passar da jornada normal é hora extra, paga com pelo menos 50% a mais (Constituição, art. 7º, XVI). No trabalho por produção ou tarefa, essas regras não se aplicam (CLT, art. 75-B, §§ 2º e 3º, e art. 62, III). Controle de horário, de acesso aos sistemas e de pausas ajuda a mostrar que o trabalho é por jornada.",
            "Desde 16/12/2026, a jornada normal tem limite de 42 horas semanais e 2 dias de descanso por semana; a partir de 16/12/2027, o limite é de 40 horas (Emenda Constitucional 141/2026). Isso vale também para quem trabalha em casa por jornada.",
            "Ficar com o celular ou os aplicativos da empresa disponíveis fora do horário não é, por si só, tempo à disposição, prontidão ou sobreaviso, salvo previsão em acordo individual ou em acordo ou convenção coletiva (art. 75-B, § 5º). Um acordo individual pode definir horários e meios de comunicação, desde que respeitados os descansos legais (art. 75-B, § 9º). Já o tempo em que a pessoa de fato trabalha fora do horário, no regime por jornada, conta como jornada e pode gerar hora extra.",
            "A CLT não trata de câmera ligada no home office. Qualquer controle da empresa tem de respeitar a intimidade e a vida privada do empregado, que a Constituição protege (art. 5º, X).",
          ],
        },
        {
          title: "Volta ao presencial e mudança de cidade",
          paragraphs: [
            "A passagem do presencial para o home office depende de acordo entre empregado e empresa, registrado em aditivo (CLT, art. 75-C, § 1º). O caminho inverso pode ser decidido pela empresa, com transição mínima de 15 dias e aditivo ao contrato (art. 75-C, § 2º).",
            "Se o empregado escolheu trabalhar remoto fora da localidade prevista no contrato, a empresa não responde pelas despesas da volta ao presencial, salvo combinação diferente (art. 75-C, § 3º). Para quem foi contratado no Brasil e escolhe trabalhar do exterior, aplica-se a lei brasileira, salvo combinação diferente entre as partes (art. 75-B, § 8º).",
          ],
        },
        {
          title: "Acidente ou doença trabalhando em casa",
          paragraphs: [
            "A empresa tem de orientar o empregado, de forma expressa e ostensiva, sobre os cuidados para evitar doenças e acidentes de trabalho, e o empregado assina um termo se comprometendo a seguir essas instruções (CLT, art. 75-E).",
            "Acidente do trabalho é o que acontece pelo exercício do trabalho a serviço da empresa (Lei 8.213/1991, art. 19): o que conta é a ligação com o trabalho, não o endereço. As pausas para refeição, descanso e necessidades fisiológicas durante o trabalho também são consideradas exercício do trabalho (art. 21, § 1º). Em cada caso, é preciso mostrar que o fato aconteceu durante o trabalho e por causa dele.",
            "Doença adquirida ou desencadeada pelas condições em que o trabalho é feito, e diretamente ligada a ele, também é considerada acidente do trabalho (Lei 8.213/1991, art. 20, II). Doença degenerativa, a própria da idade e a que não causa incapacidade para o trabalho não entram nessa regra (art. 20, § 1º).",
          ],
        },
        {
          title: "Quem tem prioridade para o home office",
          paragraphs: [
            "Nas vagas para atividades que podem ser feitas em teletrabalho, a empresa deve dar prioridade a empregados com deficiência e a quem tem filho ou criança sob guarda judicial de até 4 anos (CLT, art. 75-F). A Lei 14.457/2022, do Programa Emprega + Mulheres, manda priorizar também quem tem filho, enteado ou criança sob guarda judicial de até 6 anos e quem tem filho, enteado ou pessoa sob guarda judicial com deficiência, sem limite de idade (art. 7º).",
            "A prioridade vale para as atividades que podem ser feitas a distância. Se o pedido for recusado, vale guardar a resposta da empresa por escrito.",
          ],
        },
      ],
      faq: [
        {
          question: "A empresa é obrigada a pagar internet e energia no home office?",
          answer:
            "A CLT manda que o contrato escrito defina quem fornece os equipamentos e a infraestrutura e como funciona o reembolso das despesas do empregado (art. 75-D). A lei não fixa um valor de ajuda de custo. Se o contrato não fala nada, confira a convenção ou o acordo coletivo da categoria e guarde os comprovantes dos gastos com o trabalho.",
        },
        {
          question: "Quem trabalha em home office tem direito a hora extra?",
          answer:
            "Tem, se o trabalho remoto é por jornada: valem as regras de duração do trabalho, e a hora extra é paga com pelo menos 50% a mais. Se o trabalho é por produção ou tarefa, essas regras não se aplicam (CLT, art. 75-B, §§ 2º e 3º, e art. 62, III).",
        },
        {
          question: "A empresa pode mandar voltar para o presencial?",
          answer:
            "Pode, com transição mínima de 15 dias e registro em aditivo ao contrato (CLT, art. 75-C, § 2º). Se o empregado escolheu trabalhar de outra cidade, fora da localidade prevista no contrato, as despesas da volta ficam com ele, salvo combinação diferente (art. 75-C, § 3º).",
        },
        {
          question: "Responder mensagem fora do horário conta como hora extra?",
          answer:
            "Ficar com o celular ou os aplicativos disponíveis fora da jornada não é, sozinho, tempo à disposição nem sobreaviso, salvo previsão em acordo individual ou coletivo (CLT, art. 75-B, § 5º). Quando há trabalho de fato fora do horário, no regime por jornada, esse tempo pode ser cobrado como hora extra, com prova como e-mails, mensagens e registros de acesso.",
        },
        {
          question: "Acidente em casa durante o home office é acidente de trabalho?",
          answer:
            "Pode ser. Acidente do trabalho é o que acontece pelo exercício do trabalho a serviço da empresa (Lei 8.213/1991, art. 19), inclusive nas pausas para refeição e descanso durante o trabalho (art. 21, § 1º). É preciso mostrar que o acidente aconteceu durante o trabalho e por causa dele.",
        },
        {
          question: "Home office híbrido também é teletrabalho?",
          answer:
            "É. Teletrabalho é o trabalho feito fora da empresa de maneira preponderante ou não, e ir à empresa para atividades específicas, mesmo com frequência, não descaracteriza o regime (CLT, art. 75-B, caput e § 1º).",
        },
        {
          question: "Tenho direito a vale-transporte no home office?",
          answer:
            "O vale-transporte serve para o deslocamento entre a casa e o trabalho (Lei 7.418/1985, art. 1º). Nos dias de home office, sem esse deslocamento, em regra não é devido; nos dias em que o empregado vai à empresa, continua valendo. Vale-refeição e vale-alimentação dependem da convenção coletiva e da política da empresa.",
        },
        {
          question: "Qual convenção coletiva vale se eu trabalho remoto de outra cidade?",
          answer:
            "Valem a legislação local e a convenção ou o acordo coletivo da base territorial do estabelecimento a que o empregado está vinculado, o de lotação (CLT, art. 75-B, § 7º).",
        },
        {
          question: "A empresa pode exigir câmera ligada o dia todo?",
          answer:
            "A CLT não trata do assunto. O controle da empresa tem de respeitar a intimidade e a vida privada do empregado, protegidas pela Constituição (art. 5º, X), e exigências que exponham a casa e a família o tempo todo podem ser questionadas. Cada caso depende de como o controle é feito.",
        },
      ],
    },
    relatedActions: ['horas-extras', 'assedio-moral'],
    relacionadosFixos: ["trabalhista/fim-da-escala-6x1-jornada-40-horas", "trabalhista/horas-extras"],
    perguntasFixas: ["posso-recusar-fazer-hora-extra", "empresa-nao-pagou-horas-extras"],
    updatedAt: "2026-12-29",
  },
  {
    id: 'justa-causa',
    nicheId: 'trabalhista',
    slug: 'demissao-justa-causa',
    title: 'Demissão por Justa Causa: Quando é Válida e Como Reverter',
    metaTitle: 'Demissão por Justa Causa | Quando é Válida e Como Reverter',
    metaDescription: 'Foi demitido por justa causa? Saiba quando é válida, quais os motivos legais e como reverter na Justiça. Advogado explica.',
    keywords: ['justa causa', 'demissão por justa causa', 'reversão justa causa', 'falta grave', 'artigo 482 CLT', 'direitos justa causa'],
    excerpt: 'Entenda quando a demissão por justa causa é válida, quais seus direitos e como contestar se foi injusta.',
    content: {
      intro: 'A demissão por justa causa é a penalidade máxima ao trabalhador, que perde quase todos os direitos rescisórios. Porém, só é válida quando há falta grave comprovada. Muitas empresas aplicam de forma abusiva.',
      whatIs: 'Justa causa é a rescisão do contrato de trabalho por falta grave do empregado, prevista no artigo 482 da CLT. É a forma de demissão que mais prejudica o trabalhador.',
      whenYouHaveRight: [
        'Improbidade (roubo, fraude)',
        'Insubordinação ou indisciplina grave',
        'Abandono de emprego (30+ dias sem justificativa)',
        'Embriaguez habitual ou em serviço',
        'Violação de segredo da empresa',
        'Ato de concorrência desleal',
      ],
      documents: [
        'Carta de demissão por justa causa',
        'Advertências e suspensões anteriores',
        'Provas da defesa (e-mails, testemunhos)',
        'Carteira de trabalho',
        'Regulamento interno da empresa',
        'Qualquer documento que comprove sua versão',
      ],
      deadlines: 'A justa causa deve ser aplicada imediatamente após conhecimento da falta. Prazo de 2 anos após demissão para contestar judicialmente.',
      faq: [
        {
          question: 'Quais direitos perco na justa causa?',
          answer: 'Você perde: aviso prévio, multa 40% FGTS, saque do FGTS e seguro-desemprego. Só recebe saldo de salário e férias vencidas.',
        },
        {
          question: 'A empresa precisa provar a justa causa?',
          answer: 'Sim, o ônus da prova é da empresa. Ela precisa comprovar a falta grave para que a justa causa seja mantida.',
        },
        {
          question: 'Posso reverter a justa causa na Justiça?',
          answer: 'Sim, se a justa causa for injusta ou desproporcional, o juiz pode converter em demissão sem justa causa, com todos os direitos.',
        },
        {
          question: 'Fui demitido por justa causa sem aviso. É válido?',
          answer: 'A justa causa não exige aviso prévio. O que importa é se a falta grave realmente existiu e foi comprovada.',
        },
      ],
    },
    relatedActions: ['demissao-sem-justa-causa', 'assedio-moral'],
    updatedAt: '2025-01-01',
  },

  // NOVOS ARTIGOS - FAMÍLIA
  {
    id: 'uniao-estavel',
    nicheId: 'familia',
    slug: 'uniao-estavel-direitos',
    title: 'União Estável: Direitos, Reconhecimento e Dissolução',
    metaTitle: 'União Estável | Direitos, Como Formalizar e Dissolver',
    metaDescription: 'Vive em união estável? Conheça seus direitos: bens, herança, pensão. Saiba como formalizar e dissolver. Advogado de família.',
    keywords: ['união estável', 'direitos união estável', 'formalizar união estável', 'dissolução união estável', 'bens união estável', 'herança união estável'],
    excerpt: 'Entenda o que é união estável, quais são seus direitos, como formalizar e como proceder na dissolução.',
    content: {
      intro: 'A união estável é reconhecida pela Constituição como entidade familiar, com direitos semelhantes ao casamento. Conheça como formalizar, proteger seus direitos e dissolver quando necessário.',
      whatIs: 'União estável é a convivência pública, contínua e duradoura entre duas pessoas, com o objetivo de constituir família. Não exige tempo mínimo ou coabitação obrigatória.',
      whenYouHaveRight: [
        'Convivência pública e notória',
        'Relacionamento contínuo e duradouro',
        'Objetivo de constituir família',
        'Ausência de impedimentos para casar',
        'Independe de tempo mínimo',
      ],
      documents: [
        'Declaração de união estável (cartório)',
        'Comprovantes de convivência (contas, contratos)',
        'Fotos e registros do relacionamento',
        'Documentos dos bens adquiridos',
        'Certidão de nascimento dos filhos (se houver)',
        'Documentos pessoais de ambos',
      ],
      deadlines: 'Não há prazo para reconhecimento. Dissolução consensual pode ser feita em cartório; havendo filhos menores, isso é possível quando guarda, convivência e alimentos já tiverem sido resolvidos na Justiça (Resolução CNJ 571/2024).',
      faq: [
        {
          question: 'Precisa morar junto para ser união estável?',
          answer: 'Não necessariamente. O STF reconhece união estável mesmo sem coabitação, se houver convivência pública e objetivo de família.',
        },
        {
          question: 'União estável dá direito a herança?',
          answer: 'Sim, o companheiro tem direitos sucessórios semelhantes ao cônjuge, participando da herança dos bens.',
        },
        {
          question: 'Como formalizar a união estável?',
          answer: 'Pode ser feita por escritura pública em cartório ou por contrato particular. Recomenda-se a escritura para maior segurança.',
        },
        {
          question: 'Qual o regime de bens na união estável?',
          answer: 'O padrão é comunhão parcial de bens (bens adquiridos na união). Pode-se escolher outro regime por contrato.',
        },
      ],
    },
    relatedActions: ['divorcio-consensual', 'pensao-alimenticia'],
    updatedAt: '2025-01-01',
  },
  {
    id: 'reconhecimento-paternidade',
    nicheId: 'familia',
    slug: 'reconhecimento-paternidade',
    title: 'Reconhecimento de Paternidade: Voluntário e Judicial',
    metaTitle: 'Reconhecimento de Paternidade | DNA e Direitos',
    metaDescription: 'Precisa reconhecer ou provar paternidade? Saiba como fazer: DNA, registro, pensão alimentícia. Advogado de família explica.',
    keywords: ['reconhecimento paternidade', 'teste DNA', 'investigação paternidade', 'registro pai', 'paternidade biológica', 'paternidade socioafetiva'],
    excerpt: 'Saiba como funciona o reconhecimento de paternidade, seja voluntário ou por ação judicial com exame de DNA.',
    content: {
      intro: 'O reconhecimento de paternidade é direito fundamental de toda pessoa. Pode ser feito voluntariamente ou por meio de ação judicial com exame de DNA. Conheça os procedimentos e direitos envolvidos.',
      whatIs: 'Reconhecimento de paternidade é o ato pelo qual alguém é declarado pai de uma pessoa. Pode ser biológico (comprovado por DNA) ou socioafetivo (baseado em vínculos de afeto).',
      whenYouHaveRight: [
        'Filhos que desejam conhecer o pai biológico',
        'Mães que buscam pensão alimentícia',
        'Pais que querem reconhecer filhos',
        'Registro tardio de paternidade',
        'Investigação de paternidade após falecimento',
      ],
      documents: [
        'Certidão de nascimento do filho',
        'Documentos do possível pai',
        'Provas de relacionamento (fotos, mensagens)',
        'Resultado de exame de DNA (se já realizado)',
        'Documentos da mãe',
        'Comprovante de residência',
      ],
      deadlines: 'O direito de investigar paternidade é imprescritível. Pode ser exercido a qualquer momento da vida.',
      faq: [
        {
          question: 'O exame de DNA é obrigatório?',
          answer: 'O suposto pai não pode ser forçado, mas a recusa gera presunção de paternidade conforme entendimento dos tribunais.',
        },
        {
          question: 'Posso fazer reconhecimento voluntário em cartório?',
          answer: 'Sim, o pai pode reconhecer o filho diretamente em cartório, mesmo sem presença da mãe (mas ela será notificada).',
        },
        {
          question: 'Reconhecimento dá direito a pensão retroativa?',
          answer: 'Sim, pode-se pedir alimentos desde a citação do processo. Em alguns casos, desde a concepção.',
        },
        {
          question: 'Pai registral pode ser trocado pelo biológico?',
          answer: 'Depende do caso. Se o registro foi feito de boa-fé e há vínculo socioafetivo, a troca pode ser negada.',
        },
      ],
    },
    relatedActions: ['pensao-alimenticia', 'guarda'],
    updatedAt: '2025-01-01',
  },
  {
    id: 'inventario-heranca',
    nicheId: 'familia',
    slug: 'inventario-heranca',
    title: 'Inventário e Herança: Como Funciona a Sucessão de Bens',
    metaTitle: 'Inventário e Herança | Como Dividir Bens',
    metaDescription: 'Perdeu familiar e precisa fazer inventário? Saiba como funciona: prazos, custos, documentos e partilha de bens. Advogado explica.',
    keywords: ['inventário', 'herança', 'partilha de bens', 'sucessão', 'herdeiros', 'inventário extrajudicial', 'inventário judicial'],
    excerpt: 'Entenda como funciona o inventário, quem são os herdeiros, prazos, custos e como é feita a divisão dos bens.',
    content: {
      intro: 'O inventário é o procedimento legal para apurar e dividir os bens deixados por alguém que faleceu. Pode ser feito em cartório ou judicialmente, dependendo da situação.',
      whatIs: 'Inventário é o processo de levantar todos os bens, direitos e dívidas do falecido para fazer a partilha entre os herdeiros. É obrigatório para transferir a propriedade dos bens.',
      whenYouHaveRight: [
        'Cônjuge ou companheiro sobrevivente',
        'Filhos e descendentes',
        'Pais e ascendentes (na falta de descendentes)',
        'Irmãos e colaterais (na falta dos anteriores)',
        'Herdeiros testamentários',
      ],
      documents: [
        'Certidão de óbito',
        'Documentos dos herdeiros',
        'Certidão de casamento (se houver)',
        'Escrituras e documentos dos imóveis',
        'Extratos bancários e investimentos',
        'Documentos de veículos',
      ],
      deadlines: 'O inventário deve ser aberto em até 60 dias do óbito. Após isso, há multa sobre o ITCMD. Conclusão pode levar de meses a anos.',
      faq: [
        {
          question: 'Posso fazer inventário em cartório?',
          answer: 'Sim, quando há consenso entre os herdeiros. Desde a Resolução CNJ 571/2024, o inventário em cartório também pode ser feito em alguns casos com herdeiro menor ou com testamento, desde que cumpridas as condições da norma. Costuma ser mais rápido que o judicial.',
        },
        {
          question: 'Quanto custa um inventário?',
          answer: 'Os custos incluem o ITCMD (imposto estadual, com alíquota definida pela lei de cada estado), as custas do cartório ou do processo e os honorários advocatícios, combinados em contrato conforme a tabela da OAB.',
        },
        {
          question: 'O que acontece se não fizer inventário?',
          answer: 'Os herdeiros não podem vender ou transferir os bens. Além disso, há multa progressiva sobre o ITCMD pelo atraso.',
        },
        {
          question: 'Dívidas do falecido passam para os herdeiros?',
          answer: 'Só até o limite da herança. Os herdeiros não respondem com seus bens pessoais pelas dívidas do falecido.',
        },
      ],
    },
    relatedActions: ['testamento', 'divorcio-litigioso'],
    updatedAt: '2025-01-01',
  },
  {
    id: 'testamento',
    nicheId: 'familia',
    slug: 'testamento-tipos-validade',
    title: 'Testamento: Tipos, Validade e Como Fazer',
    metaTitle: 'Testamento | Tipos, Como Fazer e Validade',
    metaDescription: 'Quer fazer testamento? Conheça os tipos, regras de validade e como proteger seus bens e herdeiros. Advogado explica.',
    keywords: ['testamento', 'tipos testamento', 'como fazer testamento', 'testamento público', 'testamento particular', 'herança testamento'],
    excerpt: 'Conheça os tipos de testamento, quando é válido, como fazer e quais são seus limites legais.',
    content: {
      intro: 'O testamento permite que você decida como será a distribuição dos seus bens após sua morte. Conheça os tipos, regras e limitações legais.',
      whatIs: 'Testamento é o documento pelo qual uma pessoa dispõe de seus bens e manifesta suas vontades para depois de sua morte. No Brasil, só pode dispor livremente de 50% dos bens.',
      whenYouHaveRight: [
        'Qualquer pessoa maior e capaz pode fazer',
        'Proteger determinados herdeiros',
        'Beneficiar pessoas fora da família',
        'Deixar bens para instituições',
        'Fazer reconhecimentos e declarações',
      ],
      documents: [
        'Documentos pessoais do testador',
        'Lista de bens e valores estimados',
        'Dados dos beneficiários',
        'Testemunhas (para testamento público)',
        'Documentos de identificação das testemunhas',
      ],
      deadlines: 'Testamento pode ser feito e alterado a qualquer momento em vida. Após falecimento, prazo de 5 anos para contestar.',
      faq: [
        {
          question: 'Posso deixar tudo para uma pessoa só?',
          answer: 'Não. A lei reserva 50% dos bens (legítima) para herdeiros necessários (filhos, cônjuge, pais). Você dispõe dos outros 50%.',
        },
        {
          question: 'Quais os tipos de testamento?',
          answer: 'Público (feito em cartório), cerrado (escrito e lacrado), particular (escrito e assinado com testemunhas) e especiais (marítimo, aeronáutico, militar).',
        },
        {
          question: 'O testamento pode ser contestado?',
          answer: 'Sim, se houver vícios (coação, incapacidade mental) ou se desrespeitar a legítima dos herdeiros necessários.',
        },
        {
          question: 'Posso deserdar um filho?',
          answer: 'Só por motivos graves previstos em lei (atentado contra a vida, injúria grave, etc.) e deve ser expressamente declarado.',
        },
      ],
    },
    relatedActions: ['inventario-heranca', 'divorcio-consensual'],
    updatedAt: '2025-01-01',
  },

  // NOVOS ARTIGOS - CIVIL
  {
    id: 'despejo-falta-pagamento',
    nicheId: 'civil',
    slug: 'despejo-falta-pagamento',
    title: 'Ação de Despejo por Falta de Pagamento: Guia para Proprietários',
    metaTitle: 'Despejo por Falta de Pagamento | Guia Proprietários',
    metaDescription: 'Inquilino não paga aluguel? Saiba como fazer despejo: procedimento, prazos, liminar e como receber valores atrasados.',
    keywords: ['despejo', 'falta pagamento', 'inquilino inadimplente', 'ação despejo', 'aluguel atrasado', 'ordem despejo'],
    excerpt: 'Guia completo para proprietários sobre como mover ação de despejo por falta de pagamento de aluguel.',
    content: {
      intro: 'Quando o inquilino deixa de pagar o aluguel, o proprietário pode mover ação de despejo. Conheça o procedimento, prazos e como recuperar os valores devidos.',
      whatIs: 'Ação de despejo é o processo judicial para retomar o imóvel alugado quando o inquilino descumpre o contrato, especialmente por falta de pagamento.',
      whenYouHaveRight: [
        'Atraso no pagamento do aluguel',
        'Não pagamento de encargos (IPTU, condomínio)',
        'Descumprimento de outras obrigações contratuais',
        'Uso indevido do imóvel',
        'Necessidade de reparos urgentes',
      ],
      documents: [
        'Contrato de locação',
        'Comprovantes de atraso (cobranças, notificações)',
        'Recibos dos aluguéis pagos',
        'Documentos do imóvel (matrícula)',
        'Documentos do proprietário',
        'Notificação extrajudicial (se houver)',
      ],
      deadlines: 'O inquilino tem 15 dias para pagar ou contestar após citação. Liminar de despejo pode ser concedida em 15 dias. Processo completo: 4-12 meses.',
      faq: [
        {
          question: 'Posso despejar sem ir à Justiça?',
          answer: 'Não. O despejo só pode ser feito por ordem judicial. Cortar água, luz ou trocar fechaduras é crime.',
        },
        {
          question: 'O inquilino pode pagar e evitar o despejo?',
          answer: 'Sim, pode purgar a mora (pagar tudo devido) em até 15 dias da citação. Mas só pode fazer isso uma vez a cada 24 meses.',
        },
        {
          question: 'Consigo liminar para despejo rápido?',
          answer: 'Sim. Na falta de pagamento, a Lei do Inquilinato permite liminar para desocupação em 15 dias quando o contrato está sem nenhuma garantia (art. 59, §1º, IX, da Lei 8.245/91), mediante caução de três aluguéis.',
        },
        {
          question: 'Posso cobrar aluguel durante o processo?',
          answer: 'Sim, pode cumular pedido de cobrança com despejo. Os aluguéis continuam devidos até a desocupação.',
        },
      ],
    },
    relatedActions: ['cobranca', 'danos-morais'],
    updatedAt: '2025-01-01',
  },
  {
    id: 'usucapiao',
    nicheId: 'civil',
    slug: 'usucapiao-aquisicao-imovel',
    title: 'Usucapião em Cartório ou na Justiça: Como Adquirir Imóvel pela Posse',
    metaTitle: 'Usucapião em Cartório e na Justiça | Prazos e Passo a Passo',
    metaDescription: 'Usucapião: tipos e prazos, como fazer em cartório com ata notarial e planta, o que acontece se o vizinho não assinar e quando o caso vai à Justiça.',
    keywords: ['usucapião', 'usucapião extrajudicial', 'usucapião em cartório', 'usucapião quantos anos', 'usucapião familiar', 'regularização imóvel', 'usucapião urbano', 'usucapião rural'],
    excerpt: 'Como funciona o usucapião, quantos anos de posse cada tipo exige e o passo a passo para fazer em cartório (extrajudicial) ou na Justiça.',
    content: {
      intro: 'Em resumo: o usucapião é a forma de virar dono de um imóvel pela posse prolongada, contínua, sem oposição e com comportamento de dono. Os prazos vão de 2 anos (familiar) a 15 anos (extraordinário). Desde 2016 dá para fazer em cartório de registro de imóveis, com advogado, ata notarial, planta assinada por profissional habilitado e documentos da posse (art. 216-A da Lei 6.015/1973); vizinhos e titulares que não assinarem são notificados e, se não responderem em 15 dias, o silêncio vale como concordância. Se houver impugnação justificada ou faltar prova, o caminho é a ação judicial.',
      whatIs: 'Usucapião é a aquisição da propriedade pelo exercício da posse por determinado período, de forma mansa, pacífica e ininterrupta, como se dono fosse.',
      whenYouHaveRight: [
        'Posse mansa e pacífica (sem contestação)',
        'Posse contínua pelo prazo legal',
        'Comportar-se como dono (animus domini)',
        'Não haver oposição do proprietário',
        'Imóvel passível de usucapião (não público)',
      ],
      documents: [
        'Comprovantes de posse (contas, reformas)',
        'Fotos antigas do imóvel',
        'Declarações de vizinhos',
        'Contrato de compra (se houver)',
        'IPTU em seu nome',
        'Cadastro na prefeitura',
      ],
      deadlines: 'Prazos de posse: 15 anos no extraordinário (10 se for moradia ou houver obras produtivas), 10 anos no ordinário, 5 anos no especial urbano e no rural e 2 anos no familiar. No cartório, as notificações, a manifestação dos entes públicos e o edital têm prazo de 15 dias cada; o tempo total depende da documentação e de eventuais diligências.',
      faq: [
        {
          question: 'Quais os tipos de usucapião?',
          answer: 'Extraordinário (15 anos), ordinário (10 anos com justo título), especial urbano (5 anos, até 250m²), especial rural (5 anos, até 50 hectares).',
        },
        {
          question: 'Posso fazer usucapião em cartório?',
          answer: 'Sim. O pedido é feito no cartório de registro de imóveis da cidade do imóvel, com advogado, ata notarial sobre o tempo de posse, planta e memorial assinados por profissional habilitado, certidões negativas e documentos da posse (art. 216-A da Lei 6.015/1973). Se o pedido for impugnado com fundamento ou faltar documento, o caso vai à Justiça.',
        },
        {
          question: 'Imóvel financiado pode sofrer usucapião?',
          answer: 'Depende. Imóvel de financiamento do Sistema Financeiro da Habitação ligado a recursos públicos costuma ser tratado pelos tribunais como insuscetível de usucapião, e a alienação fiduciária ao banco também cria obstáculo. Cada caso precisa ser analisado com os documentos do imóvel.',
        },
        {
          question: 'Preciso pagar pelo imóvel no usucapião?',
          answer: 'Não paga pelo imóvel em si, mas há custos de processo (judicial ou cartório), impostos e honorários.',
        },
      ],
    },
    relatedActions: ['regularizacao-imovel', 'cobranca'],
    updatedAt: '2026-11-07',
  },
  {
    id: 'erro-medico',
    nicheId: 'civil',
    slug: 'erro-medico-indenizacao',
    title: 'Erro Médico: Como Buscar Indenização',
    metaTitle: 'Erro Médico | Indenização por Negligência Médica',
    metaDescription: 'Sofreu erro médico ou negligência? Saiba como provar, quais indenizações pode receber e como processar hospital ou médico.',
    keywords: ['erro médico', 'negligência médica', 'imperícia médica', 'indenização médica', 'processo contra médico', 'danos médicos'],
    excerpt: 'Saiba como identificar erro médico, reunir provas e buscar indenização por danos causados por negligência ou imperícia.',
    content: {
      intro: 'O erro médico pode causar danos graves à saúde e à vida. Quando há negligência, imperícia ou imprudência, o paciente tem direito à indenização.',
      whatIs: 'Erro médico é a conduta profissional inadequada que causa dano ao paciente. Pode ser por negligência (descuido), imperícia (falta de habilidade) ou imprudência (precipitação).',
      whenYouHaveRight: [
        'Diagnóstico errado que causou dano',
        'Cirurgia que causou sequelas evitáveis',
        'Tratamento inadequado',
        'Falta de informação sobre riscos',
        'Infecção hospitalar por negligência',
        'Abandono de paciente',
      ],
      documents: [
        'Prontuário médico completo',
        'Exames e laudos',
        'Receitas e prescrições',
        'Fotos das lesões ou sequelas',
        'Notas fiscais de tratamentos',
        'Declarações de testemunhas',
      ],
      deadlines: 'Prazo de 5 anos para ação contra profissional liberal ou hospital. Contra plano de saúde (relação de consumo), também 5 anos.',
      faq: [
        {
          question: 'Como provar erro médico?',
          answer: 'Através de perícia médica que compare a conduta realizada com a esperada. Prontuário médico é prova essencial.',
        },
        {
          question: 'Posso processar médico e hospital juntos?',
          answer: 'Sim, ambos podem ser responsabilizados. O hospital responde pelos atos de seus profissionais.',
        },
        {
          question: 'Qual o valor da indenização por erro médico?',
          answer: 'Não há tabela: podem ser pedidos danos morais, materiais (despesas, lucros cessantes) e estéticos. O valor depende das circunstâncias de cada caso e é fixado pelo juiz; não há valor garantido.',
        },
        {
          question: 'Resultado ruim é sempre erro médico?',
          answer: 'Não. Medicina não é ciência exata. Erro médico exige prova de conduta inadequada, não apenas resultado indesejado.',
        },
      ],
    },
    relatedActions: ['danos-morais', 'cobranca'],
    updatedAt: '2025-01-01',
  },
  {
    id: 'acidente-transito',
    nicheId: 'civil',
    slug: 'acidente-transito-indenizacao',
    title: 'Acidente de Trânsito: Como Buscar Indenização',
    metaTitle: 'Acidente de Trânsito | Indenização e Direitos',
    metaDescription: 'Sofreu acidente de trânsito? Saiba como buscar indenização: danos materiais, morais, lucros cessantes e seguros.',
    keywords: ['acidente trânsito', 'indenização acidente', 'seguro obrigatório', 'danos materiais', 'seguro acidente', 'colisão veículos'],
    excerpt: 'Guia completo sobre direitos após acidente de trânsito: indenizações, seguros e como proceder.',
    content: {
      intro: 'Acidentes de trânsito podem gerar diversos direitos: seguro do veículo, seguro obrigatório quando vigente e indenização do causador por danos materiais e morais. Saiba como proceder.',
      whatIs: 'Indenização por acidente de trânsito é a compensação financeira pelos danos sofridos, que pode incluir reparo do veículo, despesas médicas, lucros cessantes e danos morais.',
      whenYouHaveRight: [
        'Colisão causada por terceiro',
        'Atropelamento',
        'Danos ao veículo',
        'Lesões corporais',
        'Morte de familiar em acidente',
        'Perda de capacidade laborativa',
      ],
      documents: [
        'Boletim de ocorrência',
        'Fotos do acidente e danos',
        'Orçamentos de reparo',
        'Laudos médicos',
        'Comprovantes de despesas',
        'Dados do causador e testemunhas',
      ],
      deadlines: 'Prazo de 3 anos para ação de indenização contra o causador (art. 206, §3º, V, do Código Civil).',
      faq: [
        {
          question: 'Ainda existe o seguro obrigatório (antigo DPVAT)?',
          answer: 'O DPVAT e a Seguradora Líder foram extintos e as regras do seguro obrigatório mudaram nos últimos anos. Antes de pedir, confira a situação vigente na data do acidente; acidentes antigos seguem a regra da época.',
        },
        {
          question: 'Posso cobrar indenização mesmo tendo culpa parcial?',
          answer: 'Sim, se o outro também teve culpa, pode cobrar proporcionalmente. É a chamada culpa concorrente.',
        },
        {
          question: 'O que são lucros cessantes?',
          answer: 'É o que você deixou de ganhar por causa do acidente (dias parados, perda de cliente, etc.). Deve ser comprovado.',
        },
        {
          question: 'Posso processar se o outro fugiu?',
          answer: 'Pode tentar identificá-lo pela placa. Se não conseguir, o seguro próprio pode cobrir, conforme a apólice. Registre boletim de ocorrência.',
        },
      ],
    },
    relatedActions: ['danos-morais', 'cobranca'],
    updatedAt: '2025-01-01',
  },
  {
    id: 'contratos-distrato',
    nicheId: 'civil',
    slug: 'contratos-distrato-rescisao',
    title: 'Contratos e Distrato: Direitos na Rescisão Contratual',
    metaTitle: 'Distrato Contratual | Rescisão de Contratos',
    metaDescription: 'Quer rescindir contrato? Conheça seus direitos: distrato, multa, devolução de valores. Advogado explica como sair de contratos.',
    keywords: ['distrato', 'rescisão contrato', 'quebra contrato', 'multa contratual', 'cancelamento contrato', 'direito contratos'],
    excerpt: 'Entenda seus direitos ao rescindir contratos: quando pode sair, multas aplicáveis e como negociar o distrato.',
    content: {
      intro: 'O distrato é o desfazimento do contrato por acordo entre as partes ou por descumprimento. Conheça quando você pode sair de um contrato e quais são as consequências.',
      whatIs: 'Distrato é a extinção do contrato, que pode ocorrer por acordo mútuo, por descumprimento de uma das partes, ou por cláusula resolutória prevista no próprio contrato.',
      whenYouHaveRight: [
        'Quando a outra parte descumpre o contrato',
        'Por acordo mútuo entre as partes',
        'Por onerosidade excessiva (mudança drástica)',
        'Por vício ou defeito no objeto',
        'Por caso fortuito ou força maior',
        'Por cláusula de arrependimento',
      ],
      documents: [
        'Contrato original',
        'Comunicações entre as partes',
        'Comprovantes de pagamento',
        'Provas do descumprimento (se houver)',
        'Notificação de rescisão',
        'Termo de distrato (se já houver)',
      ],
      deadlines: 'Prazo para pedir rescisão por vício: 30 dias (móveis) ou 1 ano (imóveis) da descoberta. Demais casos: 10 anos.',
      faq: [
        {
          question: 'Posso sair de qualquer contrato pagando multa?',
          answer: 'Depende do tipo de contrato. Alguns têm cláusula de arrependimento, outros não. A multa deve ser proporcional.',
        },
        {
          question: 'A multa contratual pode ser reduzida?',
          answer: 'Sim. O juiz deve reduzir a multa quando ela for manifestamente excessiva ou quando parte da obrigação já tiver sido cumprida (art. 413 do Código Civil). Não há um percentual fixo: depende do contrato e do caso.',
        },
        {
          question: 'E se a empresa que descumpriu o contrato?',
          answer: 'Você pode pedir a rescisão e ainda cobrar perdas e danos, sem pagar qualquer multa.',
        },
        {
          question: 'Contrato verbal pode ser rescindido?',
          answer: 'Sim, contratos verbais têm a mesma validade. O desafio é provar os termos acordados.',
        },
      ],
    },
    relatedActions: ['danos-morais', 'cobranca'],
    updatedAt: '2025-01-01',
  },

  // NOVOS ARTIGOS - PREVIDENCIÁRIO
  {
    "id": "aposentadoria-invalidez",
    "nicheId": "previdenciario",
    "slug": "aposentadoria-por-invalidez-incapacidade-permanente",
    "title": "Aposentadoria por Invalidez: Direitos na Incapacidade Permanente",
    "metaTitle": "Aposentadoria por Invalidez | Incapacidade Permanente INSS",
    "metaDescription": "Não consegue mais trabalhar por doença ou acidente? Entenda os requisitos da aposentadoria por incapacidade permanente, a perícia, o valor e a revisão.",
    "keywords": [
      "aposentadoria por invalidez",
      "incapacidade permanente",
      "perícia INSS",
      "adicional de 25%",
      "grande invalidez",
      "carência",
      "auxílio-doença",
      "B32 INSS"
    ],
    "excerpt": "Guia sobre a aposentadoria por incapacidade permanente: quem tem direito, carência, perícia, cálculo do valor, adicional de 25% e perícias de revisão.",
    "content": {
      "intro": "A aposentadoria por invalidez, chamada desde a Reforma da Previdência de aposentadoria por incapacidade permanente, protege quem não consegue mais trabalhar por causa de doença ou acidente e não pode ser reabilitado para outra atividade. É um benefício que depende fortemente da prova médica e da perícia do INSS, por isso a preparação faz diferença.",
      "whatIs": "Prevista nos artigos 42 a 47 da Lei 8.213/1991, é o benefício pago ao segurado considerado incapaz de forma total e permanente para o trabalho e insuscetível de reabilitação para atividade que lhe garanta o sustento. Diferente do auxílio por incapacidade temporária (antigo auxílio-doença), aqui a incapacidade é considerada definitiva. Muitas vezes o segurado recebe primeiro o auxílio temporário, que depois é convertido em aposentadoria.",
      "sections": [
        {
          "title": "Requisitos",
          "paragraphs": [
            "São três: qualidade de segurado na data do início da incapacidade, carência de 12 contribuições mensais e incapacidade total e permanente comprovada em perícia. A carência é dispensada quando a incapacidade decorre de acidente de qualquer natureza, doença profissional ou do trabalho, ou das doenças graves listadas em lei e em portaria ministerial, como neoplasia maligna, cardiopatia grave, doença de Parkinson, esclerose múltipla e HIV/aids (art. 26, II, e art. 151 da Lei 8.213/1991).",
            "A doença que já existia antes da filiação ao INSS não dá direito ao benefício, salvo quando a incapacidade resulta do agravamento ou da progressão dessa doença depois da filiação (art. 42, §2º)."
          ]
        },
        {
          "title": "Incapacidade total e permanente na prática",
          "paragraphs": [
            "A análise não é apenas médica. Idade, escolaridade, profissão e condições sociais também pesam: a Súmula 47 da TNU orienta que, reconhecida a incapacidade parcial, o juiz analise as condições pessoais e sociais do segurado para decidir sobre a aposentadoria. Um trabalhador braçal de 58 anos com pouca escolaridade e uma lesão grave na coluna, por exemplo, pode ter dificuldade real de reabilitação.",
            "Na perícia, leve laudos atualizados com CID, descrição das limitações, tratamentos realizados e prognóstico, além de exames e receitas. Relatórios que expliquem por que a pessoa não consegue exercer a sua atividade são mais úteis do que atestados genéricos."
          ]
        },
        {
          "title": "Valor do benefício e adicional de 25%",
          "paragraphs": [
            "Após a reforma, o valor corresponde a 60% da média de todos os salários de contribuição, mais 2% por ano que exceder 15 anos (mulheres) ou 20 anos (homens) de contribuição. Quando a incapacidade decorre de acidente do trabalho, doença profissional ou doença do trabalho, o valor é de 100% da média. O benefício não pode ser inferior ao salário mínimo.",
            "Quem precisa da assistência permanente de outra pessoa para as atividades do dia a dia tem direito a um acréscimo de 25% (art. 45), mesmo que o total ultrapasse o teto do INSS. O adicional cessa com a morte do aposentado e não passa para a pensão. O STF decidiu (Tema 1.095) que ele não se estende a outras espécies de aposentadoria."
          ]
        },
        {
          "title": "Revisões e retorno ao trabalho",
          "paragraphs": [
            "O aposentado por incapacidade pode ser convocado para perícias de revisão (art. 101). Ficam dispensados, em regra, os que têm mais de 60 anos, os que têm mais de 55 anos e recebem benefício por incapacidade há mais de 15 anos, e as pessoas com HIV/aids, ressalvadas situações previstas em lei. Se a perícia constatar recuperação, a cessação é gradual em certos casos, conforme o artigo 47.",
            "O retorno voluntário ao trabalho leva ao cancelamento automático do benefício a partir da volta (art. 46). Antes de aceitar qualquer atividade remunerada, converse com um advogado."
          ]
        },
        {
          "title": "Se o INSS negar",
          "paragraphs": [
            "A negativa geralmente se baseia na conclusão pericial de que não há incapacidade, de que ela é apenas parcial ou temporária, ou de que começou antes da filiação. É possível recorrer administrativamente ou ajuizar ação, na qual um perito nomeado pelo juiz fará nova avaliação. Causas de até 60 salários mínimos tramitam no Juizado Especial Federal. Se a incapacidade decorre de acidente do trabalho, a competência é da Justiça Estadual. Em qualquer caso, laudos atualizados e coerentes entre si são a base do pedido."
          ]
        }
      ],
      "whenYouHaveRight": [
        "Incapacidade total para o trabalho, comprovada em perícia",
        "Incapacidade de caráter permanente",
        "Impossibilidade de reabilitação para outra atividade",
        "Carência de 12 contribuições, dispensada em acidentes e doenças graves previstas em lei",
        "Qualidade de segurado na data do início da incapacidade",
        "Doença posterior à filiação ou agravada depois dela",
        "Necessidade de ajuda permanente de terceiros (adicional de 25%)"
      ],
      "documents": [
        "Laudos médicos detalhados e atualizados, com CID e prognóstico",
        "Exames comprobatórios (ressonância, tomografia etc.)",
        "Receitas de medicamentos de uso contínuo",
        "Histórico de tratamentos, cirurgias e internações",
        "Carteira de trabalho, CNIS e carnês, se contribuinte individual",
        "CAT, quando a incapacidade decorre de acidente do trabalho",
        "Documentos do INSS, se já recebe auxílio por incapacidade"
      ],
      "deadlines": "O pedido pode ser feito a qualquer momento. Se negado, o recurso administrativo deve ser apresentado em 30 dias, ou pode ser ajuizada ação. As parcelas em atraso prescrevem em 5 anos. Após a concessão, o benefício pode ser revisto em perícias periódicas, salvo nas hipóteses de dispensa previstas em lei.",
      "faq": [
        {
          "question": "Qual a diferença entre auxílio-doença e aposentadoria por invalidez?",
          "answer": "O auxílio por incapacidade temporária é pago enquanto há expectativa de recuperação. A aposentadoria por incapacidade permanente é concedida quando a incapacidade é total, definitiva e sem possibilidade de reabilitação."
        },
        {
          "question": "Qual o valor da aposentadoria por invalidez?",
          "answer": "Em regra, 60% da média salarial mais 2% por ano acima de 15 anos (mulher) ou 20 anos (homem) de contribuição. Se a causa for acidente do trabalho ou doença ocupacional, 100% da média."
        },
        {
          "question": "Preciso ter 12 contribuições?",
          "answer": "Em regra sim, mas a carência é dispensada em acidentes de qualquer natureza, doenças ocupacionais e doenças graves listadas em lei, como câncer, cardiopatia grave e Parkinson."
        },
        {
          "question": "O que é o adicional de 25%?",
          "answer": "É um acréscimo para quem precisa da assistência permanente de outra pessoa. Vale apenas para a aposentadoria por incapacidade permanente e não passa para a pensão por morte."
        },
        {
          "question": "A aposentadoria por invalidez pode ser cessada?",
          "answer": "Sim, se a perícia de revisão constatar recuperação ou se o aposentado voltar a trabalhar voluntariamente. Há dispensa de revisão para maiores de 60 anos e em outras hipóteses legais."
        },
        {
          "question": "Posso trabalhar recebendo aposentadoria por invalidez?",
          "answer": "Não. O retorno voluntário à atividade leva ao cancelamento automático do benefício (art. 46 da Lei 8.213/1991)."
        }
      ]
    },
    "relatedActions": [
      "auxilio-doenca",
      "bpc-loas",
      "inss-negou-beneficio"
    ],
    "updatedAt": "2026-11-05"
  },
  {
    "id": "pensao-morte",
    "nicheId": "previdenciario",
    "slug": "pensao-por-morte",
    "title": "Pensão por Morte: Quem Tem Direito, Valor e Duração",
    "metaTitle": "Pensão por Morte INSS | Dependentes, Valor e Duração",
    "metaDescription": "Perdeu um familiar segurado do INSS? Entenda quem tem direito à pensão por morte, como é calculado o valor, quanto tempo dura e a acumulação com aposentadoria.",
    "keywords": [
      "pensão por morte",
      "dependentes INSS",
      "pensão viúva",
      "quanto recebe pensão",
      "duração pensão por morte",
      "união estável pensão",
      "acumular pensão e aposentadoria"
    ],
    "excerpt": "Entenda as classes de dependentes, o cálculo da pensão após a reforma, a tabela de duração para cônjuges, os prazos para pedir e as regras de acumulação.",
    "content": {
      "intro": "A pensão por morte garante renda à família de quem contribuía ao INSS ou já recebia benefício. As regras mudaram em 2015 e de novo com a Reforma da Previdência de 2019, especialmente quanto ao valor, à duração para cônjuges e à acumulação com outros benefícios. Conhecer esses pontos evita surpresas e perda de valores retroativos.",
      "whatIs": "Prevista nos artigos 74 a 79 da Lei 8.213/1991, a pensão por morte é paga mensalmente aos dependentes do segurado falecido. Não exige carência, mas o falecido precisava ter qualidade de segurado na data do óbito, ou já ter direito adquirido a alguma aposentadoria. Também é devida quando o segurado estava em período de graça, isto é, sem contribuir, mas ainda coberto pelo INSS.",
      "sections": [
        {
          "title": "Quem são os dependentes",
          "paragraphs": [
            "O artigo 16 da Lei 8.213/1991 divide os dependentes em três classes. Na primeira estão cônjuge, companheiro ou companheira, inclusive em união homoafetiva, e filhos menores de 21 anos ou inválidos, ou com deficiência intelectual, mental ou grave. Para essa classe, a dependência econômica é presumida. Enteado e menor tutelado se equiparam a filho, se comprovada a dependência.",
            "Na segunda classe estão os pais e, na terceira, os irmãos menores de 21 anos ou inválidos ou com deficiência. Essas classes precisam comprovar dependência econômica e só recebem se não houver dependente de classe anterior. O ex-cônjuge que recebia pensão alimentícia concorre em igualdade com o novo cônjuge ou companheiro."
          ]
        },
        {
          "title": "Como o valor é calculado",
          "paragraphs": [
            "Para óbitos após a reforma, a pensão corresponde a uma cota familiar de 50% do valor da aposentadoria que o segurado recebia, ou daquela a que teria direito se fosse aposentado por incapacidade permanente, mais 10% por dependente, até 100%. Exemplo: viúva sozinha recebe 60%; viúva com um filho, 70%; com dois filhos, 80%. Quando um dependente perde a qualidade, sua cota não é redistribuída.",
            "Se houver dependente inválido ou com deficiência intelectual, mental ou grave, a pensão é de 100% até o limite do teto do INSS. O valor total nunca é inferior ao salário mínimo quando a pensão é a única fonte de renda formal do dependente."
          ]
        },
        {
          "title": "Por quanto tempo a pensão é paga",
          "paragraphs": [
            "Para filhos e irmãos, a pensão dura até os 21 anos, salvo invalidez ou deficiência. Para cônjuge ou companheiro, se o falecido tinha menos de 18 contribuições ou o casamento ou união estável tinha menos de 2 anos, a pensão dura apenas 4 meses, exceto quando o óbito decorre de acidente ou doença do trabalho.",
            "Cumpridos esses requisitos, a duração depende da idade do cônjuge na data do óbito, conforme tabela atualizada por portaria: menos de 22 anos, 3 anos; de 22 a 27 anos, 6 anos; de 28 a 30 anos, 10 anos; de 31 a 41 anos, 15 anos; de 42 a 44 anos, 20 anos; a partir de 45 anos, vitalícia."
          ]
        },
        {
          "title": "Acumulação com aposentadoria e outros benefícios",
          "paragraphs": [
            "É permitido acumular pensão por morte com aposentadoria própria, mas desde a reforma o beneficiário recebe integralmente o benefício mais vantajoso e apenas uma parte do outro, calculada por faixas: 100% até um salário mínimo, 60% do que exceder um até dois salários mínimos, 40% entre dois e três, 20% entre três e quatro e 10% do que passar de quatro salários mínimos (art. 24 da EC 103/2019).",
            "Não é permitido receber mais de uma pensão deixada por cônjuge ou companheiro no mesmo regime, ressalvado o direito de optar pela mais vantajosa. Quem tinha direito adquirido antes da reforma mantém as regras anteriores."
          ]
        },
        {
          "title": "Como pedir",
          "paragraphs": [
            "O requerimento é feito pelo Meu INSS ou pela central 135, com a certidão de óbito e os documentos dos dependentes. Se o falecido não tinha vínculos ou contribuições em dia, vale verificar se estava em período de graça ou se tinha direito adquirido a alguma aposentadoria, situações que garantem a pensão mesmo sem contribuições recentes."
          ]
        }
      ],
      "whenYouHaveRight": [
        "Cônjuge ou companheiro(a), inclusive em união homoafetiva",
        "Filhos menores de 21 anos",
        "Filhos inválidos ou com deficiência intelectual, mental ou grave, sem limite de idade",
        "Ex-cônjuge que recebia pensão alimentícia do falecido",
        "Pais, se comprovada a dependência econômica e não houver dependentes da 1ª classe",
        "Irmãos menores de 21 anos ou inválidos, se dependentes e sem dependentes das classes anteriores",
        "Falecido com qualidade de segurado, em período de graça ou com direito adquirido a aposentadoria"
      ],
      "documents": [
        "Certidão de óbito do segurado",
        "Documentos pessoais do falecido e dos dependentes",
        "Certidão de casamento ou provas da união estável (conta conjunta, endereço comum, declaração de IR, filhos)",
        "Certidão de nascimento dos filhos",
        "Carteira de trabalho, CNIS ou carnês do falecido",
        "Prova de dependência econômica, no caso de pais e irmãos",
        "Decisão ou acordo de alimentos, no caso de ex-cônjuge"
      ],
      "deadlines": "Para receber desde a data do óbito, o pedido deve ser feito em até 90 dias; para filhos menores de 16 anos, o prazo é de 180 dias. Depois disso, a pensão é paga a partir da data do requerimento (art. 74 da Lei 8.213/1991). Não há prazo final para pedir o benefício, mas as parcelas atrasadas prescrevem em 5 anos.",
      "faq": [
        {
          "question": "Quem tem direito à pensão por morte?",
          "answer": "Em primeiro lugar, cônjuge, companheiro e filhos menores de 21 anos ou inválidos/com deficiência. Pais e irmãos só recebem se não houver dependentes da primeira classe e se comprovarem dependência econômica."
        },
        {
          "question": "Qual o valor da pensão por morte?",
          "answer": "Em regra, 50% da aposentadoria do falecido (ou da que ele teria por incapacidade permanente) mais 10% por dependente, até 100%. Com dependente inválido ou com deficiência grave, 100%."
        },
        {
          "question": "Por quanto tempo recebo a pensão?",
          "answer": "Depende da idade do cônjuge, do tempo de união e das contribuições. Pode durar 4 meses, de 3 a 20 anos, ou ser vitalícia a partir dos 45 anos na data do óbito. Filhos recebem até os 21 anos, salvo invalidez ou deficiência."
        },
        {
          "question": "Companheiro em união estável tem direito?",
          "answer": "Sim. É preciso comprovar a união com documentos, e o INSS exige início de prova material produzida em período não superior a 24 meses antes do óbito."
        },
        {
          "question": "Ex-cônjuge tem direito à pensão?",
          "answer": "Sim, se recebia pensão alimentícia do falecido. Nesse caso, divide a pensão em igualdade com o cônjuge ou companheiro atual."
        },
        {
          "question": "Posso acumular pensão com aposentadoria?",
          "answer": "Sim, mas desde a reforma você recebe 100% do benefício maior e uma parte do menor, calculada por faixas de salário mínimo."
        }
      ]
    },
    "relatedActions": [
      "aposentadoria",
      "auxilio-doenca",
      "bpc-loas"
    ],
    "updatedAt": "2026-11-05"
  },
  // Reescrito em 29/12/2026 (item 206 do SEO-LOOP), juntando a expansão revista no item 89 (que saiu de
  // article-expansions/previdenciario.ts). Entraram a prorrogação por internação (Lei 15.222/2025), o prazo de 30 dias
  // do INSS com concessão provisória (Lei 15.415/2026) e a regra de 2027 para a morte de quem recebia (Lei 15.371/2026).
  // "Pedido até 5 anos após o fato gerador" virou a regra da instrução do INSS junto com a prescrição da lei.
  // Título, palavras-chave e resumo ficaram iguais de propósito.
  // Conferidos em 29/12/2026: no Planalto, Lei 8.213/1991, arts. 15, 26, VI, 39, parágrafo único, 55, § 3º, 71, 71-A,
  // 71-B, 71-C, 72, 73, 73-A (incluído pela Lei 15.415/2026), 103, parágrafo único, e 124, IV; Lei 15.415/2026 inteira;
  // Lei 15.371/2026, arts. 8º (novos arts. 71-B, 72, § 1º-A, e 73-F) e 14; CLT, arts. 392 e 395; Decreto 3.048/1999,
  // art. 93. No Diário Oficial, Instrução Normativa PRES/INSS 128/2022, arts. 357 e 358, e a IN 188/2025 (arts. 195,
  // VI, 200, § 4º, e 357). O art. 103-Q do Decreto 3.048/1999 foi conferido em 29/12 para o artigo da licença-paternidade.
  {
    id: 'salario-maternidade',
    nicheId: 'previdenciario',
    slug: 'salario-maternidade',
    title: 'Salário-Maternidade: Quem Tem Direito e Como Pedir',
    metaTitle: "Salário-maternidade: quem tem direito, valor e como pedir",
    metaDescription:
      "Teve filho, adotou ou obteve guarda? Veja quem tem direito ao salário-maternidade, os 120 dias, o valor, quem paga, o prazo do INSS e como pedir.",
    keywords: ['salário maternidade', 'licença maternidade', 'benefício gestante', 'INSS maternidade', 'auxílio maternidade', 'licença adoção'],
    excerpt: 'Guia completo sobre salário-maternidade: requisitos, valor, duração e como solicitar para CLT, autônoma ou desempregada.',
    content: {
      intro:
        "Em resumo: o salário-maternidade é pago por 120 dias à segurada do INSS que tem filho e a quem adota ou obtém guarda judicial para fins de adoção (Lei 8.213/1991, arts. 71 e 71-A). A empregada recebe a remuneração integral, paga pela empresa (art. 72); as demais seguradas recebem direto do INSS, nunca menos que um salário mínimo (art. 73). O INSS não exige mais carência de nenhuma segurada (Instrução Normativa PRES/INSS 128/2022, art. 195, VI) e, quando é ele quem paga, tem 30 dias para conceder o benefício; se passar disso, a concessão é provisória e automática (Lei 15.415/2026). Quem está desempregada mantém o direito enquanto tiver a qualidade de segurada (art. 15).",
      whatIs:
        "É o benefício da Previdência pago durante o afastamento do trabalho por parto, aborto não criminoso, adoção ou guarda judicial para fins de adoção. Ele dura 120 dias, que podem começar até 28 dias antes do parto (Lei 8.213/1991, art. 71), e exige o afastamento do trabalho ou da atividade: quem trabalhar durante o benefício tem o pagamento suspenso (art. 71-C). No aborto não criminoso, comprovado por atestado médico, o benefício é de 2 semanas (Decreto 3.048/1999, art. 93, § 5º).",
      whenYouHaveRight: [
        "Parto, inclusive parto antecipado e natimorto (Decreto 3.048/1999, art. 93, § 4º; Instrução Normativa PRES/INSS 128/2022, art. 358, I)",
        "Adoção ou guarda judicial para fins de adoção, para a segurada ou o segurado (Lei 8.213/1991, art. 71-A)",
        "Aborto não criminoso, comprovado por atestado médico, por 2 semanas (Decreto 3.048/1999, art. 93, § 5º)",
        "Morte da segurada ou do segurado que tinha direito ao benefício: o restante é pago a outra pessoa que seja segurada (Lei 8.213/1991, art. 71-B)",
        "Desempregada que ainda tem a qualidade de segurada, dentro do período de graça (art. 15)",
        "Empregada, doméstica, avulsa, autônoma, MEI, facultativa e trabalhadora rural em economia familiar, sem carência (Instrução Normativa PRES/INSS 128/2022, art. 195, VI)",
      ],
      documents: [
        "Certidão de nascimento ou, se o afastamento começar antes do parto, atestado médico",
        "Termo de guarda ou sentença de adoção",
        "Atestado médico, no caso de aborto não criminoso",
        "Documento de identidade com CPF",
        "Carteira de trabalho ou comprovantes de contribuição, como carnês e guias do MEI",
        "Autodeclaração de segurada especial e documentos da atividade rural em nome da trabalhadora ou da família",
        "Comprovante da internação hospitalar ligada ao parto, se o benefício precisar ser prorrogado",
      ],
      deadlines:
        "O benefício dura 120 dias e pode começar entre 28 dias antes do parto e a data do parto (Lei 8.213/1991, art. 71); para quem está desempregada, começa no nascimento (Instrução Normativa PRES/INSS 128/2022, art. 358, I). Quando o INSS paga direto, ele tem 30 dias, contados do pedido, para conceder o benefício (Lei 15.415/2026). O pedido pode ser feito em até 5 anos depois do parto, da adoção ou da guarda (Instrução Normativa PRES/INSS 128/2022, art. 357, § 5º), e as parcelas não cobradas nesse prazo se perdem (Lei 8.213/1991, art. 103, parágrafo único).",
      faq: [
        {
          question: "Quem tem direito ao salário-maternidade?",
          answer:
            "Toda segurada do INSS que tem filho: empregada, empregada doméstica, trabalhadora avulsa, contribuinte individual (como a autônoma e a MEI), facultativa e segurada especial, que é a trabalhadora rural em economia familiar. Também tem direito quem adota ou obtém guarda judicial para fins de adoção, homem ou mulher (Lei 8.213/1991, art. 71-A), e quem está desempregada, mas ainda tem a qualidade de segurada (art. 15).",
        },
        {
          question: "Qual é o valor do salário-maternidade?",
          answer:
            "Para a empregada e a trabalhadora avulsa, é a remuneração integral (Lei 8.213/1991, art. 72). Para a empregada doméstica, é o último salário de contribuição; para a autônoma, a MEI, a facultativa e a desempregada, um doze avos da soma dos 12 últimos salários de contribuição, apurados em até 15 meses (art. 73, I e III, e parágrafo único). A trabalhadora rural em economia familiar recebe, em regra, um salário mínimo (art. 39, parágrafo único). Quando o INSS paga direto, o valor nunca fica abaixo de um salário mínimo (art. 73).",
        },
        {
          question: "Desempregada tem direito ao salário-maternidade?",
          answer:
            "Sim, se o parto acontecer enquanto ela ainda tem a qualidade de segurada. Em regra, isso dura até 12 meses depois da última contribuição, até 24 meses para quem tem mais de 120 contribuições sem perder a qualidade de segurada, e mais 12 meses se o desemprego for comprovado pelo registro no órgão próprio do Ministério do Trabalho (Lei 8.213/1991, art. 15, II e §§ 1º e 2º). O pedido é feito ao INSS, e o valor é calculado sobre os últimos salários de contribuição, sem ficar abaixo de um salário mínimo (art. 73, parágrafo único).",
        },
        {
          question: "MEI e autônoma ainda precisam de 10 contribuições?",
          answer:
            "Não. A Lei 8.213/1991 exigia 10 contribuições (art. 25, III), mas o Supremo Tribunal Federal declarou essa exigência inconstitucional na ADI 2.110, e o INSS deixou de cobrar carência de todas as seguradas nos pedidos feitos desde 5 de abril de 2024 e nos que estavam pendentes nessa data (Instrução Normativa PRES/INSS 128/2022, arts. 195, VI, e 200, § 4º, na redação da IN 188/2025). Basta ter a qualidade de segurada na data do parto, da adoção ou da guarda.",
        },
        {
          question: "Trabalhadora rural precisa provar quanto tempo de atividade?",
          answer:
            "Depois da decisão do Supremo Tribunal Federal, o INSS também deixou de exigir carência da segurada especial (Instrução Normativa PRES/INSS 128/2022, art. 195, VI). Ela precisa provar o trabalho rural em economia familiar que lhe dá a qualidade de segurada na data do parto. Testemunhas ajudam, mas não bastam sozinhas: a lei exige início de prova material, como documentos em nome dela ou da família (Lei 8.213/1991, art. 55, § 3º).",
        },
        {
          question: "Homem pode receber salário-maternidade?",
          answer:
            "Sim. O segurado que adota ou obtém guarda judicial para fins de adoção tem direito ao benefício (Lei 8.213/1991, art. 71-A), e o cônjuge ou companheiro que seja segurado recebe o restante do benefício se a segurada morrer (art. 71-B). Na adoção ou guarda pelo casal, só um dos dois recebe o salário-maternidade (art. 71-A, § 2º). A partir de 1º de janeiro de 2027, o outro pode receber ao mesmo tempo o salário-paternidade pela mesma criança (Lei 15.371/2026).",
        },
        {
          question: "A mãe morreu. Quem recebe o benefício?",
          answer:
            "Hoje, o cônjuge ou companheiro sobrevivente que tenha a qualidade de segurado recebe o benefício pelo período todo ou pelo que faltava, salvo se a criança morrer ou for abandonada. O pedido deve ser feito até o último dia em que o benefício original terminaria, e o pagamento é feito direto pelo INSS (Lei 8.213/1991, art. 71-B, §§ 1º e 2º). A partir de 1º de janeiro de 2027, o benefício vai para quem assumir legalmente as responsabilidades parentais, desde que tenha a qualidade de segurado (Lei 15.371/2026).",
        },
        {
          question: "A mãe ou o bebê ficou internado depois do parto. O prazo aumenta?",
          answer:
            "Sim. Se a internação da mãe ou do recém-nascido passar de 2 semanas por complicações ligadas ao parto, o salário-maternidade é pago durante a internação e por mais 120 dias depois da alta, descontado o tempo recebido antes do parto (Lei 8.213/1991, art. 71, § 3º, incluído pela Lei 15.222/2025). A licença-maternidade da empregada segue a mesma lógica (CLT, art. 392, § 7º).",
        },
        {
          question: "Em quanto tempo o INSS precisa conceder o benefício?",
          answer:
            "Quando o salário-maternidade é pago direto pelo INSS, o benefício deve ser concedido em até 30 dias, contados do pedido. Se o prazo passar, a concessão é provisória e automática, e o INSS analisa os requisitos depois: se estiverem cumpridos, o benefício vira definitivo; se não, é cortado. O que foi recebido no período provisório não precisa ser devolvido, salvo má-fé comprovada (Lei 15.415/2026).",
        },
        {
          question: "Posso trabalhar ou receber outro benefício durante o salário-maternidade?",
          answer:
            "Não. O benefício exige o afastamento do trabalho ou da atividade, e quem trabalhar durante o período tem o pagamento suspenso (Lei 8.213/1991, art. 71-C). Ele também não pode ser recebido junto com o auxílio-doença (art. 124, IV).",
        },
        {
          question: "Até quando posso pedir o salário-maternidade?",
          answer:
            "O INSS aceita o pedido em até 5 anos depois do parto, da adoção ou da guarda (Instrução Normativa PRES/INSS 128/2022, art. 357, § 5º). Passado esse prazo, as parcelas se perdem (Lei 8.213/1991, art. 103, parágrafo único). Quem teve filho há alguns anos e ainda não pediu pode verificar se está dentro do prazo.",
        },
        {
          question: "Mãe de primeira viagem que nunca trabalhou tem direito?",
          answer:
            "Só se tiver a qualidade de segurada na data do parto, por exemplo, contribuindo como facultativa antes do parto, ou se for trabalhadora rural em economia familiar e provar a atividade.",
        },
      ],
      sections: [
        {
          title: "Quem paga e como pedir",
          paragraphs: [
            "A empregada com carteira assinada recebe o salário-maternidade pela própria empresa, que depois compensa o valor nas contribuições ao INSS (Lei 8.213/1991, art. 72, § 1º): basta entregar ao RH o atestado médico ou a certidão de nascimento. O INSS paga direto a trabalhadora avulsa e a empregada do MEI (art. 72, § 3º), a empregada doméstica, a autônoma, a MEI, a facultativa, a desempregada e a trabalhadora rural (art. 73), e também o benefício por adoção ou guarda, mesmo de quem é empregado (art. 71-A, § 1º).",
            "No Meu INSS, procure Salário-maternidade urbano ou Salário-maternidade rural. Informe a data do parto, da adoção ou da guarda e anexe a certidão de nascimento ou o termo de guarda e os documentos pessoais. A trabalhadora rural anexa a autodeclaração de segurada especial e os documentos da atividade no campo. Também é possível pedir pelo telefone 135.",
            "Quando o INSS paga direto, ele tem 30 dias, contados do pedido, para conceder o benefício. Se não cumprir o prazo, a concessão é provisória e automática, e a análise vem depois; os valores recebidos nesse período não precisam ser devolvidos, salvo má-fé comprovada (Lei 15.415/2026, que incluiu essa regra na Lei 8.213/1991).",
          ],
        },
        {
          title: "Carência depois do julgamento do STF",
          paragraphs: [
            "A Lei 8.213/1991 exigia 10 contribuições mensais da contribuinte individual (autônoma e MEI), da facultativa e da segurada especial (art. 25, III). Em 2024, ao julgar a ADI 2.110, o Supremo Tribunal Federal considerou essa exigência inconstitucional. O INSS aplica a decisão a todas as seguradas, nos pedidos feitos desde 5 de abril de 2024 e nos que estavam pendentes nessa data (Instrução Normativa PRES/INSS 128/2022, arts. 195, VI, e 200, § 4º, na redação da IN 188/2025).",
            "Na prática, a autônoma, a MEI e a facultativa precisam ter a qualidade de segurada na data do parto, mas não precisam mais comprovar 10 meses de contribuição, e pedidos negados por falta de carência depois dessa decisão podem ser revistos. A trabalhadora rural em economia familiar também deixou de cumprir os 10 meses: ela precisa provar o trabalho rural que lhe dá a qualidade de segurada na data do parto, com documentos em nome dela ou da família, porque a lei não aceita prova só de testemunhas (Lei 8.213/1991, art. 55, § 3º).",
          ],
        },
        {
          title: "Desempregada: como saber se ainda tem direito",
          paragraphs: [
            "Quem saiu do emprego mantém a qualidade de segurada por um tempo, chamado período de graça (Lei 8.213/1991, art. 15): em regra, até 12 meses depois da última contribuição; até 24 meses para quem tem mais de 120 contribuições sem interrupção que faça perder a qualidade; e mais 12 meses se o desemprego for comprovado pelo registro no órgão próprio do Ministério do Trabalho. Se o parto acontecer dentro desse período, há direito ao benefício, pago pelo INSS e calculado sobre os últimos salários de contribuição (art. 73, parágrafo único). Nesse caso, o benefício começa na data do nascimento (Instrução Normativa PRES/INSS 128/2022, art. 358, I).",
            "Exemplo: mulher demitida em março, que teve o bebê em dezembro do mesmo ano, ainda está no período de graça e pode pedir. Se a dispensa ocorreu durante a gravidez, também pode haver direitos trabalhistas pela estabilidade da gestante, que são uma questão separada.",
          ],
        },
        {
          title: "Adoção, morte de quem recebia e salário-paternidade",
          paragraphs: [
            "Quem adota ou obtém guarda judicial para fins de adoção, homem ou mulher, tem direito a 120 dias de salário-maternidade, pagos direto pelo INSS (Lei 8.213/1991, art. 71-A, caput e § 1º). Na adoção ou guarda pelo casal, só um dos dois recebe o benefício (art. 71-A, § 2º). A partir de 1º de janeiro de 2027, o outro pode receber o salário-paternidade pela mesma criança, ao mesmo tempo (Lei 15.371/2026), e, quando a criança é registrada por dois pais, um recebe o salário-maternidade e o outro o salário-paternidade (Decreto 3.048/1999, art. 103-Q).",
            "Se a segurada ou o segurado que tinha direito ao benefício morrer, o restante é pago, hoje, ao cônjuge ou companheiro que tenha a qualidade de segurado, salvo se a criança morrer ou for abandonada; o pedido deve ser feito até o último dia do benefício original (art. 71-B, caput e § 1º). Pela redação da Lei 15.371/2026, em vigor em 1º de janeiro de 2027, o benefício passa a quem assumir legalmente as responsabilidades parentais, desde que tenha a qualidade de segurado, e quem tiver direito também ao salário-paternidade pelo mesmo fato recebe o de maior valor.",
          ],
        },
        {
          title: "Internação, criança com deficiência por Zika e aborto",
          paragraphs: [
            "Se a mãe ou o recém-nascido ficar internado por mais de 2 semanas por complicações ligadas ao parto, o salário-maternidade é pago durante a internação e por mais 120 dias depois da alta, descontado o tempo recebido antes do parto (Lei 8.213/1991, art. 71, § 3º, incluído pela Lei 15.222/2025). Para a empregada, a licença-maternidade pode se estender até 120 dias depois da alta da mãe e do bebê (CLT, art. 392, § 7º). Guarde o comprovante da internação para pedir a prorrogação.",
            "No nascimento, na adoção ou na guarda de criança com deficiência permanente decorrente de síndrome congênita associada ao vírus Zika, o benefício é prorrogado por 60 dias (art. 71, § 2º, e art. 71-A, § 3º, incluídos pela Lei 15.156/2025). Em caso de aborto não criminoso, comprovado por atestado médico, o benefício é de 2 semanas (Decreto 3.048/1999, art. 93, § 5º), e a empregada tem o mesmo repouso remunerado, com direito de voltar à função que ocupava (CLT, art. 395).",
          ],
        },
        {
          title: "Erros que fazem perder o benefício",
          paragraphs: [
            "Achar que desempregada não tem direito; deixar passar o prazo de 5 anos; trabalhar durante o benefício, o que suspende o pagamento (Lei 8.213/1991, art. 71-C); e, na zona rural, levar só testemunhas, sem nenhum documento em nome da segurada ou da família. Também vale conferir se um pedido negado por falta de carência depois de abril de 2024 pode ser revisto.",
          ],
        },
        {
          title: "Quando vale pedir uma análise",
          paragraphs: [
            "Vale conferir o caso quando o pedido foi negado por falta de carência ou de qualidade de segurada, quando a prova do trabalho rural é difícil, quando o INSS não reconheceu contribuições, quando o pai ou a pessoa que adotou precisa pedir o benefício ou quando o INSS passou dos 30 dias sem responder. Também é útil para ver se um indeferimento antigo pode ser revisto à luz da decisão do Supremo Tribunal Federal.",
          ],
        },
      ],
      titulos: { quando: "Quem tem direito", documentos: "Documentos para pedir", prazos: "Duração e prazos" },
    },
    relatedActions: ['auxilio-doenca', 'aposentadoria'],
    updatedAt: '2026-12-29',
  },
  {
    id: 'revisao-aposentadoria',
    nicheId: 'previdenciario',
    slug: 'revisao-aposentadoria',
    title: 'Revisão de Aposentadoria: Quando Vale a Pena Revisar',
    metaTitle: 'Revisão de Aposentadoria | Aumentar Benefício INSS',
    metaDescription: 'Aposentadoria está baixa? Conheça as revisões ainda possíveis (erros no CNIS, tempo especial, teto) e saiba se vale a pena revisar.',
    keywords: ['revisão aposentadoria', 'revisão INSS', 'aumentar aposentadoria', 'revisão vida toda', 'revisão teto', 'buraco negro INSS'],
    excerpt: 'Conheça as principais teses de revisão de aposentadoria e descubra se você pode aumentar seu benefício do INSS.',
    content: {
      intro: 'Muitas aposentadorias foram calculadas com erros ou podem ser recalculadas por teses jurídicas. Conheça as principais revisões e entenda quando cada uma se aplica.',
      whatIs: 'Revisão de aposentadoria é o pedido para recalcular o valor do benefício, seja por erro do INSS, inclusão de novos períodos, ou aplicação de teses jurídicas favoráveis.',
      whenYouHaveRight: [
        'Erro no cálculo do INSS',
        'Contribuições não computadas',
        'Aplicação de teses ainda válidas (ex.: revisão do teto); a Vida Toda foi afastada pelo STF em 2024',
        'Inclusão de período especial não reconhecido',
        'Atualização de salários antigos',
      ],
      documents: [
        'Carta de concessão do benefício',
        'CNIS (extrato previdenciário)',
        'Carteira de trabalho completa',
        'Carnês de contribuição antigos',
        'Holerites antigos (se tiver)',
        'Cálculo atual do benefício',
      ],
      deadlines: 'Prazo de 10 anos para pedir revisão, contados do primeiro pagamento. Algumas teses têm prazos específicos.',
      faq: [
        {
          question: 'O que é a revisão da vida toda?',
          answer: 'Era a tese de incluir os salários anteriores a julho/1994 no cálculo. Em 2024, no julgamento das ADIs 2110 e 2111, o STF afastou essa revisão.',
        },
        {
          question: 'Vale a pena revisar minha aposentadoria?',
          answer: 'Depende. É preciso fazer simulação. Nem toda revisão aumenta o benefício, algumas podem até diminuir.',
        },
        {
          question: 'Posso perder benefício ao pedir revisão?',
          answer: 'Na revisão judicial pedida pelo segurado, o juiz não pode piorar o benefício por conta própria. Mas o INSS pode corrigir erros em revisão administrativa, inclusive para menos, então é preciso analisar o cálculo antes de pedir.',
        },
        {
          question: 'Quanto custa uma análise de revisão?',
          answer: 'Os honorários são combinados em contrato escrito e seguem a tabela da OAB; em ações previdenciárias é comum parte deles ser vinculada ao resultado.',
        },
      ],
    },
    relatedActions: ['aposentadoria', 'auxilio-doenca'],
    updatedAt: '2025-01-01',
  },
  {
    id: 'aposentadoria-rural',
    nicheId: 'previdenciario',
    slug: 'aposentadoria-rural',
    title: 'Aposentadoria Rural: Regras Especiais para Trabalhadores do Campo',
    metaTitle: 'Aposentadoria Rural | Idade e Regras Especiais',
    metaDescription: 'Trabalhou na roça? Conheça a aposentadoria rural: idade reduzida (55/60 anos), documentos aceitos e como provar atividade rural.',
    keywords: ['aposentadoria rural', 'trabalhador rural', 'agricultor INSS', 'segurado especial', 'aposentadoria agricultor', 'prova rural'],
    excerpt: 'Entenda as regras especiais da aposentadoria rural: idade reduzida, documentos aceitos e como comprovar trabalho no campo.',
    content: {
      intro: 'A aposentadoria rural tem regras mais favoráveis: idade reduzida (55 para mulheres, 60 para homens) e não exige contribuições mensais. Saiba como comprovar e solicitar.',
      whatIs: 'Aposentadoria rural é o benefício para trabalhadores do campo (agricultores, pescadores, garimpeiros) que exercem atividade em regime de economia familiar ou como empregados rurais.',
      whenYouHaveRight: [
        'Trabalho rural por 15 anos',
        'Idade de 55 anos (mulher) ou 60 anos (homem)',
        'Segurado especial (economia familiar)',
        'Empregado rural com carteira assinada',
        'Contribuinte individual rural',
      ],
      documents: [
        'Certidão de casamento com profissão rural',
        'Contratos de arrendamento ou parceria',
        'Notas de produtor rural',
        'Autodeclaração do segurado especial (formulário do INSS)',
        'Carteira de trabalho (empregado rural)',
        'INCRA, ITR, cadastro de imóvel rural',
      ],
      deadlines: 'Benefício pode ser pedido a partir da idade mínima. Não há prazo para requerer.',
      faq: [
        {
          question: 'Preciso ter contribuído para o INSS?',
          answer: 'Segurado especial não precisa. Basta comprovar 15 anos de trabalho rural. Empregado rural precisa ter contribuições.',
        },
        {
          question: 'Posso misturar tempo rural e urbano?',
          answer: 'Sim, é possível somar períodos rurais e urbanos, mas as regras de cálculo podem variar.',
        },
        {
          question: 'Qual o valor da aposentadoria rural?',
          answer: 'Para segurado especial: um salário mínimo. Para quem contribuiu acima do mínimo: conforme contribuições.',
        },
        {
          question: 'Como provar trabalho rural antigo?',
          answer: 'Através de início de prova material (documentos) complementada por testemunhas. Não vale só testemunha.',
        },
      ],
    },
    relatedActions: ['aposentadoria', 'bpc-loas'],
    updatedAt: '2026-12-29',
  },

  // NOVOS ARTIGOS - CONSUMIDOR
  {
    "id": "direito-arrependimento-7-dias",
    "nicheId": "consumidor",
    "slug": "direito-arrependimento-compras-online-7-dias",
    "title": "Direito de Arrependimento: Como Devolver Compras Online em 7 Dias",
    "metaTitle": "Direito de Arrependimento | Devolver Compra Online em 7 Dias",
    "metaDescription": "Comprou pela internet e se arrependeu? Entenda o art. 49 do CDC, como contar os 7 dias, quem paga o frete, prazos de estorno, marketplaces e exceções.",
    "keywords": [
      "direito de arrependimento",
      "7 dias para devolver",
      "compra online arrependimento",
      "art 49 cdc",
      "devolver produto internet",
      "cancelar compra online",
      "estorno cartão",
      "marketplace"
    ],
    "excerpt": "Entenda como funciona o direito de arrependimento nas compras pela internet, telefone ou WhatsApp, como contar o prazo, o reembolso integral e as situações especiais.",
    "content": {
      "intro": "Comprar pela internet é prático, mas o produto pode chegar diferente do que parecia na tela ou simplesmente não agradar. Para equilibrar essa relação, o Código de Defesa do Consumidor garante o direito de arrependimento: em compras feitas fora da loja física, o consumidor pode desistir em até 7 dias, sem justificar, e receber de volta tudo o que pagou.",
      "whatIs": "O artigo 49 do CDC permite ao consumidor desistir do contrato no prazo de 7 dias, contados da assinatura ou do recebimento do produto ou serviço, sempre que a contratação ocorrer fora do estabelecimento comercial, especialmente por telefone ou a domicílio. A regra vale para sites, aplicativos, redes sociais, WhatsApp, catálogos e vendas porta a porta. Exercido o arrependimento, os valores pagos, a qualquer título, devem ser devolvidos de imediato e corrigidos.",
      "sections": [
        {
          "title": "Como contar os 7 dias",
          "paragraphs": [
            "O prazo é contado em dias corridos, incluindo sábados, domingos e feriados, a partir do recebimento do produto (ou da contratação, no caso de serviços). Se o produto chegou numa sexta-feira, o prazo termina na sexta seguinte. O que importa é comunicar a desistência dentro do prazo; a devolução física pode ocorrer logo depois, conforme a logística combinada.",
            "Faça a comunicação por um canal que deixe registro: formulário do site, e-mail ou chat com protocolo. Guarde prints com data e hora. Se a loja não responder, registre reclamação no consumidor.gov.br ou no Procon."
          ]
        },
        {
          "title": "O que diz o Decreto do comércio eletrônico",
          "paragraphs": [
            "O Decreto 7.962/2013 regulamenta o CDC no comércio eletrônico. Ele obriga o fornecedor a informar de forma clara e ostensiva os meios para o exercício do arrependimento, permite que o consumidor desista pela mesma ferramenta usada na compra e determina que o arrependimento implica a rescisão dos contratos acessórios, sem ônus. O fornecedor deve comunicar imediatamente a administradora do cartão para que a transação não seja lançada na fatura ou seja estornada, e enviar ao consumidor a confirmação do recebimento da desistência."
          ]
        },
        {
          "title": "Uso do produto e frete",
          "paragraphs": [
            "Você pode abrir a embalagem e examinar o produto, assim como faria na loja física: experimentar a roupa, ligar o aparelho, conferir as funções. O que se recomenda evitar é o uso prolongado que gere desgaste, porque a loja pode discutir eventual dano. A exigência de embalagem lacrada, por si só, não pode impedir o exercício do direito.",
            "O frete de envio e o de devolução são custos do fornecedor. Não pode haver multa, “taxa de arrependimento” ou retenção de valores. Se a loja oferecer crédito ou vale-compras, o consumidor pode recusar e exigir o dinheiro de volta."
          ]
        },
        {
          "title": "Marketplaces e situações especiais",
          "paragraphs": [
            "Em marketplaces, a plataforma e o vendedor integram a cadeia de fornecimento e, segundo o CDC, podem responder solidariamente pelos problemas da compra. Na prática, abra o pedido de devolução pela própria plataforma, que costuma ter fluxo próprio, e guarde o número do atendimento.",
            "Passagens aéreas seguem regra específica da ANAC (Resolução 400/2016): o passageiro pode desistir sem custo em até 24 horas do recebimento do comprovante, desde que a compra tenha sido feita com pelo menos 7 dias de antecedência do voo. Há discussões sobre produtos personalizados, perecíveis e conteúdos digitais já baixados; nesses casos, vale analisar o caso concreto. Compras feitas dentro da loja física não têm direito de arrependimento, salvo política da própria loja, mas produtos com defeito seguem as regras de garantia do CDC."
          ]
        },
        {
          "title": "Arrependimento não se confunde com defeito",
          "paragraphs": [
            "O direito de arrependimento existe mesmo que o produto esteja perfeito: basta a compra ter sido feita fora da loja física. Já o produto com defeito é regido por outras regras do CDC, que valem para qualquer compra, inclusive em loja física. Para vícios aparentes, o consumidor tem 30 dias para reclamar no caso de produtos não duráveis e 90 dias para produtos duráveis (art. 26). O fornecedor tem até 30 dias para resolver; se não resolver, o consumidor escolhe entre a troca do produto, a devolução do dinheiro ou o abatimento do preço (art. 18).",
            "Na prática, se o produto chegou com defeito dentro dos 7 dias, o consumidor pode escolher o caminho mais simples, que normalmente é o arrependimento, porque dispensa discussão técnica sobre o vício. Se o prazo de 7 dias já passou, ainda restam as garantias legais e eventual garantia contratual oferecida pelo fabricante, que se soma à legal."
          ]
        }
      ],
      "whenYouHaveRight": [
        "Compras pela internet, em sites, aplicativos ou redes sociais",
        "Compras por telefone ou WhatsApp",
        "Compras por catálogo ou revista",
        "Compras em domicílio (porta a porta)",
        "Serviços contratados a distância",
        "Compras em marketplaces, com responsabilidade da plataforma e do vendedor"
      ],
      "documents": [
        "Comprovante de compra (pedido, e-mail de confirmação ou nota fiscal)",
        "Comprovante de entrega com a data de recebimento",
        "Prints ou protocolo do pedido de cancelamento",
        "Comprovante de postagem ou de coleta da devolução",
        "Fatura do cartão ou extrato com a cobrança",
        "Fotos do produto, se houver problema"
      ],
      "deadlines": "O consumidor tem 7 dias corridos, contados do recebimento do produto ou da contratação, para comunicar a desistência (art. 49 do CDC). O reembolso deve ser imediato, com estorno solicitado pela loja à administradora do cartão. Passagens aéreas têm regra própria de 24 horas.",
      "faq": [
        {
          "question": "Preciso justificar o arrependimento?",
          "answer": "Não. É um direito do consumidor nas compras fora da loja física. Basta comunicar a desistência dentro dos 7 dias."
        },
        {
          "question": "Os 7 dias são corridos ou úteis?",
          "answer": "Corridos, contados do recebimento do produto. Se chegou numa sexta, o prazo vai até a sexta seguinte."
        },
        {
          "question": "Quem paga o frete da devolução?",
          "answer": "O fornecedor. O arrependimento não pode gerar custos ao consumidor, nem multa ou taxa."
        },
        {
          "question": "O produto precisa estar lacrado?",
          "answer": "Não. Você pode abrir e examinar o produto como faria numa loja. Evite apenas o uso que cause desgaste."
        },
        {
          "question": "A loja pode me obrigar a aceitar vale-compras?",
          "answer": "Não. O CDC garante a devolução dos valores pagos, corrigidos. O crédito na loja só vale se você aceitar."
        },
        {
          "question": "Vale para compras em marketplace?",
          "answer": "Sim. A plataforma e o vendedor fazem parte da cadeia de fornecimento e podem ser responsabilizados pelo cumprimento do direito."
        },
        {
          "question": "Funciona para passagens aéreas?",
          "answer": "Há regra própria da ANAC: desistência sem custo em até 24 horas da compra, se feita com 7 dias ou mais de antecedência do voo."
        }
      ]
    },
    "relatedActions": [
      "produto-defeito",
      "cobranca-indevida-dobro"
    ],
    "updatedAt": "2026-11-05"
  },
  {
    "id": "cobranca-indevida-dobro",
    "nicheId": "consumidor",
    "slug": "cobranca-indevida-restituicao-dobro",
    "title": "Cobrança Indevida: Quando Cabe a Devolução em Dobro (Art. 42 do CDC)",
    "metaTitle": "Cobrança Indevida e Devolução em Dobro | Art. 42 do CDC",
    "metaDescription": "Pagou valor que não devia? Entenda quando o art. 42 do CDC garante a devolução em dobro, o que mudou com o STJ em 2021, o engano justificável e como pedir.",
    "keywords": [
      "cobrança indevida",
      "devolução em dobro",
      "restituição em dobro",
      "art 42 cdc",
      "repetição de indébito",
      "tarifa indevida",
      "cobrança após cancelamento",
      "engano justificável"
    ],
    "excerpt": "Entenda a repetição do indébito em dobro, os requisitos do art. 42 do CDC, o entendimento atual do STJ, o engano justificável e como recuperar o valor.",
    "content": {
      "intro": "Cobranças por serviço não contratado, valores acima do combinado, parcelas lançadas em duplicidade e tarifas que nunca foram autorizadas estão entre as reclamações mais comuns dos consumidores. Quando o consumidor paga uma cobrança indevida, o Código de Defesa do Consumidor prevê, em regra, a devolução do valor em dobro, e não apenas do que foi pago a mais.",
      "whatIs": "O parágrafo único do artigo 42 do CDC estabelece que o consumidor cobrado em quantia indevida tem direito à repetição do indébito por valor igual ao dobro do que pagou em excesso, acrescido de correção monetária e juros, salvo hipótese de engano justificável. É a chamada repetição do indébito em dobro. Ela tem caráter também pedagógico: desestimular cobranças descuidadas ou abusivas.",
      "sections": [
        {
          "title": "Os três requisitos",
          "paragraphs": [
            "Para a devolução em dobro, é preciso que tenha havido cobrança de quantia indevida, que o consumidor tenha efetivamente pago esse valor, e que não se trate de engano justificável por parte do fornecedor. Sem pagamento, não há o que devolver: nesse caso, o consumidor pode pedir a declaração de inexistência do débito, a suspensão da cobrança e, se houver dano, indenização.",
            "O artigo 42 se aplica às cobranças em relações de consumo. Para cobranças judiciais de dívida já paga, existe regra própria no artigo 940 do Código Civil, que também prevê pagamento em dobro, mas exige outros requisitos."
          ]
        },
        {
          "title": "O que mudou com o STJ em 2021",
          "paragraphs": [
            "Por muito tempo, os tribunais exigiram a prova de má-fé do fornecedor para conceder o dobro. Em 2020, no julgamento do EAREsp 676.608, a Corte Especial do STJ fixou a tese de que a restituição em dobro independe da natureza do elemento volitivo do fornecedor, sendo cabível quando a cobrança indevida representar conduta contrária à boa-fé objetiva. Na prática, não é mais necessário provar que a empresa agiu de propósito.",
            "O STJ modulou os efeitos dessa decisão: para indébitos não decorrentes de prestação de serviço público, o novo entendimento vale para cobranças realizadas após a publicação do acórdão, em 30 de março de 2021. Cobranças anteriores seguem o entendimento antigo, o que pode exigir demonstração de má-fé."
          ]
        },
        {
          "title": "O que é engano justificável",
          "paragraphs": [
            "O fornecedor pode afastar o dobro se provar que o erro era justificável, por exemplo um equívoco pontual, logo corrigido, decorrente de informação incorreta fornecida pelo próprio consumidor. O ônus dessa prova é da empresa. Falhas sistêmicas, cobranças repetidas após reclamação e lançamentos de serviços nunca contratados dificilmente são vistos como engano justificável."
          ]
        },
        {
          "title": "Como pedir a devolução",
          "paragraphs": [
            "Reúna faturas, extratos e comprovantes que mostrem o valor cobrado e pago. Reclame primeiro à empresa por canal com protocolo, pedindo o estorno em dobro, e registre a reclamação no consumidor.gov.br ou no Procon. No caso de bancos, a reclamação também pode ser registrada no Banco Central.",
            "Se não houver solução, a ação pode ser proposta no Juizado Especial Cível, para causas de até 40 salários mínimos. Danos morais podem ser pedidos quando a cobrança causou transtornos relevantes, como negativação indevida ou desconto em verba alimentar, mas o simples erro de cobrança nem sempre gera indenização. Cada caso é avaliado pelo juiz."
          ]
        },
        {
          "title": "Exemplos práticos",
          "paragraphs": [
            "Um consumidor cancela o plano de internet com protocolo, mas continua recebendo faturas por três meses e as paga em débito automático. Comprovado o cancelamento e o pagamento, ele pode pedir a devolução em dobro das três mensalidades, com correção e juros. Outro exemplo é a cobrança de seguro ou serviço adicional embutido na fatura do cartão sem contratação: pago o valor, cabe pedir o estorno em dobro.",
            "Já quando a empresa cobra um valor indevido, mas o consumidor percebe antes de pagar e contesta, o caminho é pedir o cancelamento da cobrança. Se houver negativação ou ameaça de corte de serviço essencial por causa dessa dívida inexistente, a situação pode justificar pedido de urgência e indenização. A análise das provas é sempre individual."
          ]
        }
      ],
      "whenYouHaveRight": [
        "Cobrança de serviço ou produto não contratado",
        "Valor maior que o combinado em contrato",
        "Cobrança em duplicidade na fatura",
        "Cobrança após o cancelamento do serviço",
        "Tarifas bancárias não previstas ou não autorizadas",
        "Débito automático ou desconto em folha não autorizado",
        "Multa indevida ou parcela já quitada cobrada novamente",
        "Cobrança de produto não entregue"
      ],
      "documents": [
        "Comprovante de pagamento da cobrança indevida",
        "Faturas, boletos ou extratos com os valores errados",
        "Contrato com os valores corretos ou prova do cancelamento",
        "Protocolos de atendimento e reclamações",
        "Prints de e-mails, chats e mensagens",
        "Reclamações no Procon, consumidor.gov.br ou Banco Central"
      ],
      "deadlines": "Não há um prazo único: dependendo da natureza da relação, os tribunais aplicam prazos diferentes para a repetição do indébito. Para tarifas de serviços como água e esgoto, a Súmula 412 do STJ aplica o prazo geral de 10 anos do Código Civil; em outros casos, a discussão envolve prazos menores. Como a regra varia, o mais seguro é agir assim que identificar a cobrança.",
      "faq": [
        {
          "question": "Quando tenho direito à devolução em dobro?",
          "answer": "Quando você foi cobrado em valor indevido, pagou, e o erro não foi um engano justificável do fornecedor (art. 42, parágrafo único, do CDC)."
        },
        {
          "question": "Preciso provar a má-fé da empresa?",
          "answer": "Para cobranças posteriores a 30/03/2021, não. O STJ entendeu que basta a cobrança indevida contrária à boa-fé objetiva. Para cobranças anteriores, pode ser exigida a prova de má-fé."
        },
        {
          "question": "E se eu não paguei a cobrança indevida?",
          "answer": "Não há devolução em dobro sem pagamento. Você pode pedir a declaração de inexistência do débito, o cancelamento da cobrança e, se houver dano, indenização."
        },
        {
          "question": "A devolução em dobro é automática?",
          "answer": "Não. É preciso pedir à empresa e, se ela recusar, ajuizar ação. Muitas empresas oferecem apenas o valor simples."
        },
        {
          "question": "Banco cobrou tarifa indevida. O que fazer?",
          "answer": "Peça o estorno ao banco com protocolo, registre reclamação no Banco Central e, se necessário, entre com ação pedindo a devolução em dobro."
        },
        {
          "question": "Posso pedir danos morais também?",
          "answer": "Pode, se a cobrança causou transtornos relevantes, como negativação indevida ou desconto em verba alimentar. O mero erro de cobrança nem sempre gera indenização."
        },
        {
          "question": "Os juros e a correção entram no cálculo?",
          "answer": "Sim. O art. 42 do CDC determina que o valor pago em excesso seja devolvido em dobro, acrescido de correção monetária e juros legais. A correção conta desde cada pagamento indevido, e os juros, em regra, desde a citação ou desde o pagamento, conforme a natureza da relação definida pelo juiz."
        }
      ]
    },
    "relatedActions": [
      "negativacao-indevida",
      "tarifas-bancarias",
      "danos-morais"
    ],
    "updatedAt": "2026-11-05"
  },
  {
    id: 'produto-defeito',
    nicheId: 'consumidor',
    slug: 'produto-defeito-troca-reembolso',
    title: 'Produto com Defeito: Troca, Reparo ou Reembolso',
    metaTitle: 'Produto com Defeito | Troca e Reembolso CDC',
    metaDescription: 'Comprou produto com defeito? Conheça seus direitos: prazo para reclamar, opções de troca, reparo ou reembolso. CDC explica.',
    keywords: ['produto defeito', 'troca produto', 'garantia consumidor', 'vício produto', 'reembolso defeito', 'CDC garantia'],
    excerpt: 'Saiba o que fazer quando compra produto com defeito: prazos, direito a troca, reparo ou reembolso.',
    content: {
      intro: 'Produto com defeito é uma das reclamações mais comuns. O CDC estabelece prazos e opções para o consumidor: troca, reparo ou devolução do dinheiro.',
      whatIs: 'Vício do produto é quando ele não funciona adequadamente ou não atende às expectativas razoáveis do consumidor. Pode ser de qualidade (defeito) ou quantidade (falta).',
      whenYouHaveRight: [
        'Produto não funciona corretamente',
        'Produto diferente do anunciado',
        'Produto com quantidade inferior',
        'Defeito aparece após uso normal',
        'Problema na instalação (se feita pelo fornecedor)',
      ],
      documents: [
        'Nota fiscal ou cupom',
        'Fotos e vídeos do defeito',
        'Protocolos de reclamação',
        'Laudos técnicos (se houver)',
        'Comunicações com a loja/fabricante',
        'Orçamento de reparo (se aplicável)',
      ],
      deadlines: '30 dias para reclamar de produtos não duráveis. 90 dias para duráveis. Prazo conta da entrega ou descoberta do defeito oculto.',
      faq: [
        {
          question: 'A loja pode me mandar para a assistência?',
          answer: 'Sim, mas se o reparo demorar mais de 30 dias, você pode exigir troca, restituição ou abatimento do preço.',
        },
        {
          question: 'Posso trocar por outro modelo ou marca?',
          answer: 'Se não houver o mesmo produto, sim. A troca pode ser por outro similar ou restituição do valor.',
        },
        {
          question: 'Produto usado tem garantia?',
          answer: 'O CDC não exclui produtos usados. A garantia pode ser menor, mas deve ser informada claramente.',
        },
        {
          question: 'E se o defeito aparecer após a garantia?',
          answer: 'Defeitos ocultos podem ser reclamados mesmo após a garantia, se aparecerem em prazo razoável de vida útil do produto.',
        },
      ],
    },
    relatedActions: ['danos-morais', 'cobranca'],
    updatedAt: '2025-01-01',
  },
  {
    id: 'tarifas-bancarias',
    nicheId: 'consumidor',
    slug: 'tarifas-bancarias-abusivas',
    title: 'Tarifas Bancárias Abusivas: Como Identificar e Cobrar',
    metaTitle: 'Tarifas Bancárias Abusivas | Como Reclamar',
    metaDescription: 'Banco cobra tarifas indevidas? Saiba quais são ilegais, como identificar e pedir restituição. Direitos do cliente bancário.',
    keywords: ['tarifas bancárias', 'cobrança abusiva banco', 'tarifa indevida', 'banco restituição', 'serviços bancários', 'taxas abusivas'],
    excerpt: 'Aprenda a identificar tarifas bancárias abusivas e como pedir a restituição dos valores pagos indevidamente.',
    content: {
      intro: 'Bancos frequentemente cobram tarifas indevidas ou abusivas. Conheça seus direitos, quais cobranças são ilegais e como pedir seu dinheiro de volta.',
      whatIs: 'Tarifas bancárias abusivas são cobranças não previstas em contrato, serviços não solicitados, ou valores acima do permitido pela regulamentação do Banco Central.',
      whenYouHaveRight: [
        'Tarifa de serviço não contratado',
        'Cobrança de serviços essenciais gratuitos',
        'Taxa de manutenção de conta-salário',
        'Seguros não solicitados',
        'Capitalização e títulos de capitalização forçados',
        'Tarifas em operações digitais',
      ],
      documents: [
        'Extratos bancários',
        'Contrato de abertura de conta',
        'Comprovantes das cobranças',
        'Protocolos de reclamação ao banco',
        'Reclamações ao Banco Central',
        'Histórico de tarifas',
      ],
      deadlines: 'Prazo de 5 anos para pedir restituição. Pode pedir valores dos últimos 5 anos.',
      faq: [
        {
          question: 'Quais serviços bancários são gratuitos?',
          answer: 'Conta-salário, fornecimento de cartão de débito, 4 saques/mês, 2 extratos/mês, transferências por internet, entre outros.',
        },
        {
          question: 'Posso recusar seguro oferecido pelo banco?',
          answer: 'Sim. Seguros são opcionais e a venda casada é proibida. Pode cancelar e pedir restituição do que pagou.',
        },
        {
          question: 'O que fazer se o banco não devolver?',
          answer: 'Reclame no Banco Central (BC) e entre com ação judicial pedindo restituição em dobro.',
        },
        {
          question: 'Consigo recuperar tarifas de anos anteriores?',
          answer: 'Sim, pode pedir restituição dos últimos 5 anos, com correção monetária e juros.',
        },
      ],
    },
    relatedActions: ['cobranca-indevida', 'danos-morais'],
    updatedAt: '2025-01-01',
  },
  {
    id: 'telefonia-internet',
    nicheId: 'consumidor',
    slug: 'telefonia-internet-problemas',
    title: 'Problemas com Telefonia e Internet: Seus Direitos',
    metaTitle: 'Telefonia e Internet | Reclamar de Operadora',
    metaDescription: 'Problemas com operadora de celular ou internet? Conheça seus direitos: cobrança, velocidade, cancelamento e como reclamar.',
    keywords: ['telefonia', 'internet', 'operadora celular', 'Anatel reclamação', 'velocidade internet', 'cancelamento plano'],
    excerpt: 'Guia completo sobre direitos do consumidor em serviços de telefonia e internet: cobranças, qualidade e cancelamento.',
    content: {
      intro: 'Operadoras de telefonia e internet estão entre as empresas mais reclamadas. Conheça seus direitos sobre cobrança, qualidade do serviço e cancelamento.',
      whatIs: 'Os serviços de telecomunicação são regulados pela Anatel e pelo CDC. O consumidor tem direitos específicos quanto à qualidade, cobrança e cancelamento.',
      whenYouHaveRight: [
        'Internet abaixo da velocidade contratada',
        'Cobrança de serviços não solicitados',
        'Dificuldade para cancelar plano',
        'Mudança de plano sem autorização',
        'Falta de sinal ou serviço',
        'Fidelização abusiva',
      ],
      documents: [
        'Contrato ou termo de adesão',
        'Faturas com cobranças indevidas',
        'Prints de teste de velocidade',
        'Protocolos de atendimento',
        'Gravações de ligações (se tiver)',
        'Reclamações anteriores',
      ],
      deadlines: 'Operadora tem 5 dias para resolver reclamação. Prazo de 5 anos para ações de cobrança/dano.',
      faq: [
        {
          question: 'A internet está mais lenta que o contratado. O que fazer?',
          answer: 'A operadora deve entregar no mínimo 80% da velocidade contratada. Faça testes, reclame e peça desconto ou rescisão.',
        },
        {
          question: 'Posso cancelar plano antes da fidelidade?',
          answer: 'Pode, mas pagará multa proporcional ao tempo restante. Se a operadora descumpriu o contrato, não há multa.',
        },
        {
          question: 'Operadora mudou meu plano sem autorização. E agora?',
          answer: 'É prática abusiva. Exija retorno ao plano anterior, restituição de diferenças e, se cabível, danos morais.',
        },
        {
          question: 'Como reclamar na Anatel?',
          answer: 'Pelo app Anatel Consumidor, site consumidor.gov.br ou telefone 1331. Primeiro reclame na operadora.',
        },
      ],
    },
    relatedActions: ['cobranca-indevida', 'danos-morais'],
    updatedAt: '2025-01-01',
  },

  // NOVOS ARTIGOS - PENAL
  {
    id: 'crimes-honra',
    nicheId: 'penal',
    slug: 'calunia-difamacao-injuria',
    title: 'Calúnia, Difamação e Injúria: Crimes Contra a Honra',
    metaTitle: 'Calúnia Difamação Injúria | Crimes Honra',
    metaDescription: 'Foi ofendido ou acusado injustamente? Conheça os crimes contra a honra: diferenças, penas e como processar criminalmente.',
    keywords: ['calúnia', 'difamação', 'injúria', 'crimes honra', 'ofensa', 'fake news', 'processo criminal'],
    excerpt: 'Entenda a diferença entre calúnia, difamação e injúria, as penas previstas e como buscar responsabilização criminal.',
    content: {
      intro: 'Calúnia, difamação e injúria são crimes contra a honra previstos no Código Penal. Cada um tem características específicas e penas diferentes. Saiba identificar e como agir.',
      whatIs: 'Crimes contra a honra são condutas que atingem a reputação, dignidade ou decoro de uma pessoa. Calúnia imputa crime falso, difamação atinge a reputação, injúria ofende a dignidade.',
      whenYouHaveRight: [
        'Ser acusado falsamente de crime (calúnia)',
        'Ter fatos ofensivos divulgados (difamação)',
        'Ser xingado ou ofendido (injúria)',
        'Ofensas em redes sociais',
        'Notícias falsas sobre você',
        'Ofensas no trabalho ou família',
      ],
      documents: [
        'Prints das ofensas (com data/hora)',
        'Gravações de áudio ou vídeo',
        'Testemunhos de quem presenciou',
        'URL das publicações online',
        'Boletim de ocorrência',
        'Laudo pericial de mídia (se necessário)',
      ],
      deadlines: 'Queixa-crime deve ser oferecida em 6 meses do conhecimento do autor. Prescrição: 3-4 anos dependendo do crime.',
      faq: [
        {
          question: 'Qual a diferença entre calúnia, difamação e injúria?',
          answer: 'Calúnia: acusar de crime que não cometeu. Difamação: contar fato ofensivo (mesmo verdadeiro). Injúria: xingar, ofender dignidade.',
        },
        {
          question: 'Quais são as penas?',
          answer: 'Calúnia: 6 meses a 2 anos. Difamação: 3 meses a 1 ano. Injúria: 1 a 6 meses. Aumentam se for internet ou contra certas pessoas.',
        },
        {
          question: 'Ofensa na internet é mais grave?',
          answer: 'Sim, a pena é triplicada quando o crime é cometido em redes sociais ou meios que facilitem a divulgação.',
        },
        {
          question: 'Preciso de advogado para processar?',
          answer: 'Sim, crimes contra a honra exigem queixa-crime oferecida por advogado. É ação penal privada.',
        },
      ],
    },
    relatedActions: ['danos-morais', 'defesa-criminal'],
    updatedAt: '2025-01-01',
  },
  {
    id: 'estelionato-golpes',
    nicheId: 'penal',
    slug: 'estelionato-golpes-fraudes',
    title: 'Estelionato e Golpes: Como se Defender e Denunciar',
    metaTitle: 'Estelionato e Golpes | Como Denunciar Fraude',
    metaDescription: 'Caiu em golpe ou fraude? Saiba o que fazer: como denunciar, recuperar dinheiro e processar criminalmente. Pix, internet, WhatsApp.',
    keywords: ['estelionato', 'golpe', 'fraude', 'golpe pix', 'golpe whatsapp', 'como denunciar golpe', 'recuperar dinheiro golpe'],
    excerpt: 'Guia completo sobre estelionato e golpes: como identificar, denunciar e buscar recuperação do dinheiro.',
    content: {
      intro: 'Golpes e fraudes estão cada vez mais sofisticados. Conheça os tipos mais comuns, como se proteger, denunciar e tentar recuperar seu dinheiro.',
      whatIs: 'Estelionato é o crime de obter vantagem ilícita em prejuízo de alguém, induzindo ou mantendo a vítima em erro. Inclui golpes de Pix, sites falsos, pirâmides e outros.',
      whenYouHaveRight: [
        'Golpe do Pix (transferência sob engano)',
        'Compra em site falso',
        'Golpe do WhatsApp (pedido de dinheiro)',
        'Pirâmide financeira',
        'Falso sequestro',
        'Golpe do empréstimo',
      ],
      documents: [
        'Comprovantes de transferência',
        'Prints de conversas',
        'E-mails e mensagens recebidas',
        'Dados do golpista (conta, telefone)',
        'Boletim de ocorrência',
        'Extratos bancários',
      ],
      deadlines: 'Avise o banco e registre o boletim de ocorrência imediatamente: quanto antes, maior a chance de bloquear valores. Para golpes a partir de 4 de maio de 2026, o processo não depende mais de representação da vítima (Lei 15.397/2026).',
      faq: [
        {
          question: 'Como recuperar dinheiro de golpe do Pix?',
          answer: 'Acione o MED (Mecanismo Especial de Devolução) do banco em até 80 dias. Quanto mais rápido, maior a chance.',
        },
        {
          question: 'Qual a pena para estelionato?',
          answer: 'Reclusão de 1 a 5 anos e multa (art. 171 do Código Penal). Na fraude eletrônica, quando a vítima é enganada por redes sociais, telefone, e-mail falso, clonagem de aparelho ou aplicativo, a pena é de 4 a 8 anos. Contra idoso ou vulnerável, a pena aumenta de um terço até o dobro.',
        },
        {
          question: 'Posso processar o banco se cair em golpe?',
          answer: 'Depende. Se houver falha de segurança do banco, pode haver responsabilidade. Cada caso é analisado individualmente.',
        },
        {
          question: 'Site vendeu produto falso. É estelionato?',
          answer: 'Sim, vender produto sabendo que não vai entregar ou entregar falsificado é estelionato.',
        },
      ],
    },
    relatedActions: ['danos-morais', 'defesa-criminal'],
    updatedAt: '2025-01-01',
  },

  // NOVOS ARTIGOS CAUDA LONGA - SEO EXPANSION
  // Reescrito em 29/12/2026 (item 214 do SEO-LOOP), juntando a expansão de 05/11/2026 (que saiu de
  // article-expansions/trabalhista.ts). Corrigido: "prioridade absoluta" (antes dos trabalhistas vêm os créditos
  // extraconcursais do art. 84 da Lei 11.101/2005) e "o prazo de 2 anos continua correndo" (a falência e a recuperação
  // judicial suspendem a prescrição das obrigações sujeitas a elas, art. 6º, I, e na falência há o prazo final de 3 anos
  // para habilitar, art. 10, § 10). Saíram a orientação sem fonte de procurar o sindicato ou o Ministério para dar baixa,
  // o "comprovante de endereço" e "Quando procurar ajuda". Título, palavras-chave e resumo ficaram iguais de propósito.
  // Conferidos em 29/12/2026: no Planalto, Lei 11.101/2005, arts. 6º (caput, I a III, §§ 2º, 3º e 4º), 7º, § 1º, 10
  // (§§ 1º, 3º e 10), 49, 54 (caput e §§ 1º e 2º), 83 (I a III e VI, c), 84 (caput, I-A e I-D), 141 (II e §§ 1º e 2º) e
  // 151; CLT, arts. 2º, §§ 2º e 3º, 10-A, 11, 448, 448-A, 449, 467, 477, §§ 6º e 8º, e 855-A; Lei 8.036/1990, arts. 20,
  // I e II, e 25; Lei 6.019/1974, arts. 5º-A, § 5º, e 16. No site do TST, as Súmulas 331 (itens IV e VI) e 388. A Lei
  // 7.998/1990, arts. 2º, I, e 3º, foi conferida no Planalto no item 170, no mesmo dia.
  {
    id: 'empresa-faliu-nao-pagou',
    nicheId: 'trabalhista',
    slug: 'empresa-faliu-nao-pagou-o-que-fazer',
    title: 'Empresa Faliu e Não Pagou: O Que Fazer Para Receber Seus Direitos',
    metaTitle: "Empresa faliu e não pagou: como receber seus direitos",
    metaDescription:
      "Empresa falida, em recuperação judicial ou que fechou: como cobrar verbas, salários e FGTS, quem mais responde e os prazos para não perder o crédito.",
    keywords: ['empresa faliu não pagou trabalhador', 'falência empresa direitos trabalhistas', 'recuperação judicial trabalhador', 'receber direitos empresa falida', 'crédito trabalhista falência'],
    excerpt: 'Descubra como receber seus direitos trabalhistas quando a empresa faliu ou está em recuperação judicial.',
    content: {
      intro:
        "Em resumo: os direitos do contrato de trabalho continuam valendo mesmo com a falência, a recuperação judicial ou o fechamento da empresa (CLT, art. 449). O caminho depende da situação: se a empresa só fechou as portas, a cobrança é feita direto na Justiça do Trabalho; se há falência ou recuperação judicial, a ação trabalhista define o valor e o crédito entra na lista de credores do processo da empresa (Lei 11.101/2005, art. 6º, § 2º). Na falência, os créditos trabalhistas, até 150 salários mínimos por trabalhador, estão em primeiro lugar na classificação dos créditos (art. 83, I), que só é paga depois dos chamados créditos extraconcursais (art. 84). O prazo para entrar com a ação é de 2 anos depois do fim do contrato (CLT, art. 11).",
      whatIs:
        "Falência é o processo em que a Justiça reconhece que a empresa não consegue pagar as dívidas, vende os bens dela e paga os credores numa ordem fixada em lei. Recuperação judicial é o processo em que a empresa continua funcionando e apresenta um plano para pagar o que deve. Empresa que fechou as portas não está, só por isso, falida: a falência depende da sentença do juiz que a decreta. Em todos esses casos, os direitos que nasceram do contrato de trabalho continuam valendo (CLT, art. 449).",
      whenYouHaveRight: [
        "A empresa fechou as portas sem pagar a rescisão",
        "A empresa teve a falência decretada",
        "A empresa pediu ou obteve recuperação judicial",
        "Há salários, férias ou 13º atrasados",
        "O FGTS não foi depositado",
        "A empresa sumiu sem dar baixa na carteira",
        "Você trabalhava terceirizado ou como temporário dentro de outra empresa",
      ],
      documents: [
        "Carteira de trabalho, física ou digital",
        "Contracheques e comprovantes de pagamento",
        "Extrato do FGTS",
        "Termo de rescisão, se houver",
        "Mensagens, e-mails e comunicados da empresa sobre o fechamento ou os atrasos",
        "Número do processo de falência ou de recuperação judicial, se houver",
        "Nome e endereço da empresa onde você prestava serviço, se era terceirizado ou temporário",
      ],
      deadlines:
        "O prazo para entrar com a ação trabalhista é de 2 anos depois do fim do contrato, cobrando os últimos 5 anos (CLT, art. 11). Com a falência decretada ou deferido o processamento da recuperação judicial, a lei suspende o curso da prescrição das obrigações da empresa sujeitas a esses processos (Lei 11.101/2005, art. 6º, I); na recuperação judicial, a suspensão dura 180 dias, prorrogáveis uma única vez, em caráter excepcional (art. 6º, § 4º). Na falência, o pedido de habilitação ou de reserva do crédito tem de ser feito em até 3 anos da publicação da sentença que decretou a falência, sob pena de perder o direito (art. 10, § 10). Como essas regras dependem de datas do processo da empresa, o mais seguro é contar os 2 anos desde o fim do contrato.",
      faq: [
        {
          question: "A empresa faliu. Perdi meus direitos?",
          answer:
            "Não. A CLT diz que os direitos do contrato de trabalho continuam valendo em caso de falência ou de dissolução da empresa (art. 449). Na falência, os créditos trabalhistas, até 150 salários mínimos por trabalhador, estão em primeiro lugar na classificação dos créditos (Lei 11.101/2005, art. 83, I), paga depois dos créditos extraconcursais (art. 84). Quanto e quando se recebe depende do que for apurado com a venda dos bens da empresa.",
        },
        {
          question: "Empresa que fechou as portas está falida?",
          answer:
            "Não necessariamente. A falência depende de uma sentença do juiz que a decreta. Se a empresa só fechou, sem processo de falência, a cobrança é feita na Justiça do Trabalho contra a empresa e, conforme o caso, contra os sócios, as empresas do mesmo grupo ou a empresa onde você prestava serviço.",
        },
        {
          question: "Como saber se a empresa está em falência ou recuperação judicial?",
          answer:
            "Consulte a situação do CNPJ na Receita Federal e pesquise o nome ou o CNPJ da empresa nos sites dos tribunais de justiça. Nos processos de falência e de recuperação judicial é publicado um edital; depois dele, os credores têm 15 dias para apresentar ao administrador judicial a habilitação ou a divergência sobre os créditos relacionados (Lei 11.101/2005, art. 7º, § 1º).",
        },
        {
          question: "Preciso entrar com ação trabalhista se a empresa faliu?",
          answer:
            "A lei permite pedir ao administrador judicial a habilitação de crédito trabalhista, mas as ações trabalhistas continuam na Justiça do Trabalho até a apuração do valor, que depois é inscrito no quadro-geral de credores pelo valor fixado na sentença (Lei 11.101/2005, art. 6º, § 2º). O juiz da ação pode mandar reservar no processo da empresa o valor que estimar devido (art. 6º, § 3º).",
        },
        {
          question: "Perdi o prazo para habilitar o crédito. E agora?",
          answer:
            "A habilitação apresentada depois do prazo do edital é recebida como retardatária (Lei 11.101/2005, art. 10). Na falência, o credor retardatário perde os rateios já feitos e paga custas (art. 10, § 3º). E há um limite final: o pedido de habilitação ou de reserva do crédito tem de ser feito em até 3 anos da publicação da sentença que decretou a falência, sob pena de perder o direito (art. 10, § 10).",
        },
        {
          question: "Quanto tempo demora para receber de uma empresa falida?",
          answer:
            "Não há prazo fixo: depende da venda dos bens e da ordem de pagamento. Os salários dos 3 meses anteriores à falência, até 5 salários mínimos por trabalhador, devem ser pagos assim que houver dinheiro em caixa (Lei 11.101/2005, art. 151). O restante segue a ordem da lei: primeiro os créditos extraconcursais (art. 84), depois os trabalhistas até 150 salários mínimos por trabalhador (art. 83, I). O que passar desse limite entra com os credores quirografários, que não têm preferência (art. 83, VI, c).",
        },
        {
          question: "Na recuperação judicial, em quanto tempo a empresa tem de pagar?",
          answer:
            "O plano de recuperação não pode prever mais de 1 ano para pagar os créditos trabalhistas vencidos até a data do pedido (Lei 11.101/2005, art. 54). Os salários dos 3 meses anteriores ao pedido, até 5 salários mínimos por trabalhador, têm de ser pagos em até 30 dias (art. 54, § 1º). O prazo de 1 ano só pode ir a até 2 anos se o plano der garantias aceitas pelo juiz, for aprovado pelos credores trabalhistas e garantir o pagamento integral dos créditos trabalhistas (art. 54, § 2º).",
        },
        {
          question: "A multa por atraso na rescisão vale contra empresa falida?",
          answer:
            "Contra a massa falida, não. Pela Súmula 388 do TST, a massa falida não paga a multa do art. 477, § 8º, da CLT (rescisão paga depois dos 10 dias do fim do contrato, art. 477, § 6º) nem o acréscimo de 50% do art. 467 (verbas rescisórias sem discussão não pagas no comparecimento à Justiça do Trabalho). A súmula fala da massa falida, isto é, da empresa com falência decretada.",
        },
        {
          question: "Posso cobrar dos sócios da empresa que fechou?",
          answer:
            "Pode ser possível. A CLT manda aplicar ao processo do trabalho o incidente de desconsideração da personalidade jurídica do Código de Processo Civil (art. 855-A), que é o caminho para atingir os bens dos sócios. O sócio que saiu da empresa responde pelas dívidas do período em que era sócio, depois da empresa e dos sócios atuais, e só em ações ajuizadas até 2 anos depois de registrada a mudança no contrato social; se houver fraude na saída, responde junto com os demais (art. 10-A).",
        },
        {
          question: "Trabalhava terceirizado. A empresa onde eu prestava serviço paga?",
          answer:
            "Na terceirização, a empresa contratante responde de forma subsidiária pelas obrigações trabalhistas do período em que você prestou serviço para ela (Lei 6.019/1974, art. 5º-A, § 5º). Pela Súmula 331 do TST, essa responsabilidade alcança todas as verbas da condenação daquele período, desde que a contratante tenha participado do processo e conste da condenação (itens IV e VI). No trabalho temporário, se a agência falir, a empresa tomadora responde junto pela remuneração e pela indenização do período em que você trabalhou para ela (Lei 6.019/1974, art. 16).",
        },
        {
          question: "A empresa sumiu e não deu baixa na carteira. Como sacar o FGTS?",
          answer:
            "O FGTS pode ser sacado na dispensa sem justa causa, inclusive a indireta (Lei 8.036/1990, art. 20, I), e na extinção total da empresa ou no fechamento do estabelecimento que leve ao fim do contrato, comprovados por declaração escrita da empresa ou, quando for o caso, por decisão judicial transitada em julgado (art. 20, II). Se a empresa sumiu sem dar a declaração, a reclamação trabalhista pode pedir o reconhecimento do fim do contrato, a baixa na carteira e a liberação do FGTS. Se faltam depósitos, a lei permite cobrar a empresa na Justiça do Trabalho (art. 25).",
        },
        {
          question: "Quem comprou a empresa falida paga as dívidas trabalhistas?",
          answer:
            "Na venda feita dentro da falência, não: o comprador não assume as dívidas trabalhistas da falida, e os empregados que ele contratar entram com contrato novo (Lei 11.101/2005, art. 141, II e § 2º). Isso não vale se o comprador for sócio da falida, parente do falido ou de sócio, ou alguém agindo pelo falido para fraudar a sucessão (art. 141, § 1º). Fora da falência, a mudança de dono não afeta os contratos de trabalho e, caracterizada a sucessão, quem sucedeu a empresa responde pelas obrigações trabalhistas, inclusive as anteriores (CLT, arts. 448 e 448-A).",
        },
      ],
      sections: [
        {
          title: "Primeiro passo: descobrir a situação da empresa",
          paragraphs: [
            "Empresa que fechou as portas não é, só por isso, empresa falida: a falência depende de sentença do juiz. Consulte a situação do CNPJ na Receita Federal e pesquise o nome ou o CNPJ da empresa nos sites dos tribunais de justiça para saber se há processo de falência ou de recuperação judicial.",
            "Essa informação muda o caminho. Sem falência nem recuperação, a cobrança é feita direto na Justiça do Trabalho, contra a empresa e, conforme o caso, contra outros responsáveis. Com a falência decretada ou deferido o processamento da recuperação judicial, ficam suspensas as execuções contra a empresa e proibidas as penhoras sobre os bens dela pelas dívidas sujeitas a esses processos (Lei 11.101/2005, art. 6º, II e III); a ação trabalhista continua na Justiça do Trabalho até definir o valor, e o crédito é inscrito no quadro-geral de credores (art. 6º, § 2º).",
          ],
        },
        {
          title: "Ordem de pagamento na falência",
          paragraphs: [
            "Antes de todos os outros, são pagos os créditos extraconcursais (Lei 11.101/2005, art. 84). Entre eles estão os salários dos 3 meses anteriores à falência, até 5 salários mínimos por trabalhador, que devem ser pagos assim que houver dinheiro em caixa (arts. 84, I-A, e 151), e os créditos trabalhistas de serviços prestados depois da decretação da falência (art. 84, I-D).",
            "Depois vem a classificação do art. 83. Em primeiro lugar estão os créditos trabalhistas, limitados a 150 salários mínimos por trabalhador, e os de acidente de trabalho (art. 83, I); em seguida, os créditos com garantia real e os tributários (art. 83, II e III). O que o trabalhador tiver a receber acima de 150 salários mínimos entra entre os créditos quirografários, que não têm preferência (art. 83, VI, c).",
            "Contra a massa falida não incidem a multa por atraso na rescisão (CLT, art. 477, § 8º) nem o acréscimo de 50% sobre as verbas rescisórias sem discussão (CLT, art. 467), conforme a Súmula 388 do TST.",
          ],
        },
        {
          title: "Recuperação judicial: o que muda para o trabalhador",
          paragraphs: [
            "Na recuperação judicial, a empresa continua funcionando e apresenta um plano de pagamento. Entram na recuperação os créditos que já existiam na data do pedido, ainda que não vencidos (Lei 11.101/2005, art. 49); o que a empresa passa a dever depois do pedido não entra no plano.",
            "Para os créditos trabalhistas, o plano não pode prever mais de 1 ano de prazo, e os salários dos 3 meses anteriores ao pedido, até 5 salários mínimos por trabalhador, têm de ser pagos em até 30 dias (art. 54 e § 1º). O prazo de 1 ano só pode chegar a 2 anos com garantias aceitas pelo juiz, aprovação dos credores trabalhistas e garantia do pagamento integral desses créditos (art. 54, § 2º).",
            "Durante 180 dias contados do deferimento do processamento, prorrogáveis uma única vez, em caráter excepcional, ficam suspensas as execuções contra a empresa pelas dívidas sujeitas à recuperação (art. 6º, § 4º). A ação trabalhista continua até definir o valor. Fique atento aos editais e à assembleia de credores: o trabalhador que habilitou o crédito fora do prazo mantém o direito a voto, ao contrário dos outros credores retardatários (art. 10, § 1º).",
          ],
        },
        {
          title: "Quem mais pode ser cobrado",
          paragraphs: [
            "Empresas do mesmo grupo econômico respondem juntas pelas dívidas trabalhistas (CLT, art. 2º, § 2º). Só ter os mesmos sócios não basta para formar grupo: a lei exige interesse integrado, comunhão de interesses e atuação conjunta das empresas (art. 2º, § 3º).",
            "Os sócios podem ser chamados a responder por meio do incidente de desconsideração da personalidade jurídica (CLT, art. 855-A). O sócio que saiu responde pelo período em que era sócio, depois da empresa e dos sócios atuais, em ações ajuizadas até 2 anos depois de registrada a saída; com fraude, responde junto com os demais (art. 10-A).",
            "Quem trabalhava terceirizado pode cobrar também a empresa contratante, que responde de forma subsidiária pelo período em que recebeu o serviço (Lei 6.019/1974, art. 5º-A, § 5º; Súmula 331 do TST, itens IV e VI). No trabalho temporário, a falência da agência deixa a empresa tomadora responsável junto pela remuneração e pela indenização do período (Lei 6.019/1974, art. 16).",
            "Se houver sucessão fora da falência (a empresa foi vendida ou trocou de dono), quem a sucedeu responde pelas obrigações trabalhistas, inclusive as de antes da troca, e a empresa sucedida responde junto se houver fraude na transferência (CLT, arts. 448 e 448-A). Na venda feita dentro da falência, o comprador não assume essas dívidas, salvo nos casos de sócio, parente ou fraude (Lei 11.101/2005, art. 141, II e § 1º).",
          ],
        },
        {
          title: "FGTS, baixa na carteira e seguro-desemprego",
          paragraphs: [
            "O FGTS depositado pode ser sacado na dispensa sem justa causa, inclusive a indireta, e na extinção da empresa ou no fechamento do estabelecimento que leve ao fim do contrato, comprovados por declaração escrita da empresa ou, quando for o caso, por decisão judicial transitada em julgado (Lei 8.036/1990, art. 20, I e II). Os depósitos que faltam podem ser cobrados da empresa na Justiça do Trabalho (art. 25).",
            "O seguro-desemprego é para quem foi dispensado sem justa causa, inclusive na rescisão indireta, e depende dos requisitos da Lei 7.998/1990 (arts. 2º, I, e 3º). Se a empresa sumiu sem registrar a dispensa nem dar baixa na carteira, a reclamação trabalhista pode pedir o reconhecimento do fim do contrato, a baixa na carteira e a liberação do FGTS e do seguro-desemprego.",
          ],
        },
        {
          title: "Quando vale pedir uma análise",
          paragraphs: [
            "Vale olhar o caso com documentos quando a empresa fechou sem pagar e não se sabe se há falência ou recuperação judicial, quando já há edital publicado e prazos de habilitação correndo, quando havia terceirização, trabalho temporário ou outras empresas do mesmo grupo, ou quando o fim do contrato está perto de completar 2 anos. A análise confere os prazos de cada caminho e contra quem cobrar antes de entrar com a ação ou com a habilitação.",
          ],
        },
      ],
      titulos: { quando: "Situações em que dá para cobrar", documentos: "O que reunir", prazos: "Prazos para não perder o crédito" },
    },
    relatedActions: ['demissao-sem-justa-causa', 'verbas-rescissorias'],
    // Item 189 (29/12/2026): a agência de trabalho temporário que fale deixa a empresa tomadora responsável junto.
    // Item 199 (29/12/2026): o artigo de salário atrasado em 2º; a página da baixa na carteira continua entre as 3 que o React
    // mostra; sai demissão sem justa causa, que segue com links de muitas outras páginas.
    relacionadosFixos: ['trabalhista/contrato-temporario-direitos', 'trabalhista/salario-atrasado-o-que-fazer', 'trabalhista/empresa-nao-deu-baixa-na-carteira-o-que-fazer', 'trabalhista/horas-extras'],
    updatedAt: '2026-12-29',
  },
  {
    id: 'aposentadoria-especial-motorista',
    nicheId: 'previdenciario',
    slug: 'aposentadoria-especial-motorista-onibus',
    title: 'Aposentadoria Especial do Motorista de Ônibus: Guia Completo',
    metaTitle: 'Aposentadoria Especial Motorista de Ônibus | INSS',
    metaDescription: 'Motorista de ônibus tem direito a aposentadoria especial? Saiba os requisitos, tempo de contribuição e como solicitar no INSS em 2025.',
    keywords: ['aposentadoria especial motorista ônibus INSS', 'motorista aposentadoria especial', 'aposentadoria motorista ônibus 2025', 'PPP motorista ônibus', 'tempo contribuição motorista'],
    excerpt: 'Descubra se você como motorista de ônibus tem direito à aposentadoria especial e como conseguir esse benefício no INSS.',
    content: {
      intro: 'Motoristas de ônibus podem ter direito à aposentadoria especial com 25 anos de contribuição, sem idade mínima (para quem completou antes da Reforma). Essa aposentadoria reconhece a exposição a agentes nocivos como vibração, ruído e estresse do trânsito.',
      whatIs: 'A aposentadoria especial é um benefício previdenciário concedido a trabalhadores expostos a agentes nocivos à saúde. Para motoristas de ônibus, considera-se a exposição a vibração de corpo inteiro, ruído excessivo e condições estressantes de trabalho urbano.',
      whenYouHaveRight: [
        'Motoristas de ônibus urbano com exposição a vibração',
        'Motoristas de ônibus rodoviário em longas jornadas',
        'Cobradores de ônibus (mesma exposição)',
        'Motoristas de transporte escolar',
        'Quem trabalhou antes e depois da Reforma da Previdência',
        'Motoristas com PPP comprovando exposição',
      ],
      documents: [
        'Carteira de Trabalho completa',
        'PPP (Perfil Profissiográfico Previdenciário)',
        'LTCAT (Laudo Técnico de Condições Ambientais)',
        'CNIS atualizado',
        'Declaração da empresa sobre atividade',
        'Laudos médicos (se houver problemas de saúde)',
      ],
      deadlines: 'Direito adquirido: quem completou 25 anos de exposição até 13/11/2019 pode se aposentar sem idade mínima. Para quem já contribuía e não completou esse tempo, a Reforma criou a transição por pontos: 25 anos de atividade especial e 86 pontos, somando idade e tempo de contribuição. A idade mínima de 60 anos da regra permanente foi derrubada pelo STF em 03/06/2026 (ADI 6309), com recurso em julgamento até 05/02/2027.',
      faq: [
        {
          question: 'Motorista de ônibus tem direito a aposentadoria especial?',
          answer: 'Sim, desde que comprove exposição a agentes nocivos (vibração, ruído) através do PPP e LTCAT fornecidos pela empresa.',
        },
        {
          question: 'Preciso ter 25 anos como motorista?',
          answer: 'São 25 anos de exposição a agentes nocivos. Podem ser somados períodos em diferentes empresas, desde que todos comprovem a exposição.',
        },
        {
          question: 'O INSS costuma negar esse benefício?',
          answer: 'Infelizmente sim. Muitos casos precisam de ação judicial para reconhecimento, especialmente se o PPP não está correto.',
        },
        {
          question: 'Posso continuar trabalhando após a aposentadoria especial?',
          answer: 'Se continuar na mesma atividade nociva, a aposentadoria será suspensa. Pode trabalhar em outras funções não nocivas.',
        },
      ],
    },
    relatedActions: ['aposentadoria', 'auxilio-doenca'],
    updatedAt: '2026-12-31',
  },
  {
    id: 'guarda-netos-avos',
    nicheId: 'familia',
    slug: 'avos-podem-pedir-guarda-netos',
    title: 'Avós Podem Pedir a Guarda dos Netos? Saiba Quando e Como',
    metaTitle: 'Avós Podem Ter Guarda dos Netos | Direito Família',
    metaDescription: 'Avós podem pedir a guarda dos netos? Descubra em quais situações é possível, requisitos e como fazer o pedido na Justiça.',
    keywords: ['guarda netos avós direito', 'avós podem ter guarda', 'guarda avós', 'netos morando com avós', 'transferir guarda para avós'],
    excerpt: 'Entenda quando e como avós podem pedir a guarda dos netos, quais os requisitos e o que a Justiça considera.',
    content: {
      intro: 'Sim, avós podem pedir e obter a guarda dos netos em diversas situações. A Justiça brasileira prioriza o melhor interesse da criança, e quando os pais não podem ou não devem exercer a guarda, os avós são frequentemente a melhor opção.',
      whatIs: 'A guarda é a responsabilidade legal de cuidar, educar e proteger uma criança ou adolescente. Normalmente fica com os pais, mas pode ser transferida para avós quando há motivos que justifiquem.',
      whenYouHaveRight: [
        'Falecimento de um ou ambos os pais',
        'Pais com problemas de dependência química',
        'Abandono ou negligência dos pais',
        'Pais com problemas de saúde mental',
        'Pais presos ou em situação de risco',
        'Criança já mora com os avós há tempo considerável',
        'Acordo entre os pais e avós',
      ],
      documents: [
        'Documentos pessoais dos avós',
        'Certidão de nascimento do neto',
        'Comprovante de residência',
        'Comprovante de renda dos avós',
        'Provas da situação dos pais (se for litigiosa)',
        'Relatórios escolares e médicos da criança',
        'Declarações de testemunhas',
      ],
      deadlines: 'Não há prazo para pedir a guarda. Em casos urgentes (risco à criança), pode-se pedir guarda provisória com liminar. O processo completo pode levar de 6 meses a 2 anos.',
      faq: [
        {
          question: 'Os pais precisam concordar com a guarda para os avós?',
          answer: 'Não necessariamente. Se os pais são negligentes ou há risco para a criança, a guarda pode ser concedida mesmo contra a vontade deles.',
        },
        {
          question: 'Guarda para avós cancela pensão alimentícia dos pais?',
          answer: 'Não. Os pais continuam obrigados a pagar pensão, mesmo com a guarda nos avós. Os avós podem inclusive cobrar pensão dos pais.',
        },
        {
          question: 'Posso pedir a guarda se o neto já mora comigo?',
          answer: 'Sim, e isso fortalece seu pedido. A Justiça tende a manter a criança onde ela já está estabilizada e bem cuidada.',
        },
        {
          question: 'Guarda é a mesma coisa que adoção?',
          answer: 'Não. Na guarda, os pais mantêm o poder familiar (podem visitar, têm obrigações). Na adoção, o vínculo com pais biológicos é extinto.',
        },
      ],
    },
    relatedActions: ['guarda', 'pensao-alimenticia'],
    updatedAt: '2025-01-01',
  },
  {
    id: 'processar-vizinho-barulho',
    nicheId: 'civil',
    slug: 'processar-vizinho-barulho-danos-morais',
    title: 'Vizinho Barulhento: Como Processar por Danos Morais',
    metaTitle: 'Processar Vizinho por Barulho | Danos Morais',
    metaDescription: 'Vizinho faz muito barulho? Saiba como processar por danos morais, reunir provas e conseguir indenização. Guia completo com advogado.',
    keywords: ['processar vizinho barulho danos morais', 'vizinho barulhento processo', 'indenização barulho vizinho', 'perturbação sossego', 'lei do silêncio'],
    excerpt: 'Aprenda como processar um vizinho barulhento, quais provas reunir e como conseguir indenização por danos morais.',
    content: {
      intro: 'O barulho excessivo de vizinhos não é apenas incômodo: é violação do seu direito ao sossego. Quando conversas e notificações não resolvem, a Justiça pode obrigar o vizinho a parar e ainda condená-lo a pagar indenização por danos morais.',
      whatIs: 'A perturbação do sossego é uma infração que pode ter consequências civis (indenização), administrativas (multa do condomínio/prefeitura) e até penais (contravenção penal). O vizinho que perturba sistematicamente pode ser responsabilizado.',
      whenYouHaveRight: [
        'Barulho frequente fora dos horários permitidos',
        'Festas constantes com som alto',
        'Obras fora do horário regulamentar',
        'Animais de estimação barulhentos sem controle',
        'Discussões e brigas frequentes',
        'Som automotivo ou de estabelecimento comercial',
        'Qualquer ruído que impeça seu descanso regular',
      ],
      documents: [
        'Registros de datas e horários do barulho',
        'Gravações de áudio ou vídeo',
        'Boletins de ocorrência',
        'Notificações do condomínio',
        'Testemunhos de outros vizinhos',
        'Laudos médicos (se houve problemas de saúde)',
        'Histórico de reclamações ao síndico/prefeitura',
      ],
      deadlines: 'O prazo para pedir indenização por danos morais é de 3 anos. Para ação de obrigação de não fazer (cessar o barulho), não há prazo enquanto a perturbação continuar.',
      faq: [
        {
          question: 'Qual horário é considerado "lei do silêncio"?',
          answer: 'Varia por cidade, mas geralmente das 22h às 7h em dias úteis e até 9h em fins de semana. Verifique a lei municipal e o regulamento do condomínio.',
        },
        {
          question: 'Posso processar mesmo sem boletim de ocorrência?',
          answer: 'Sim, mas o BO fortalece suas provas. Gravações, testemunhos e notificações do condomínio também são válidos.',
        },
        {
          question: 'Quanto posso receber de indenização?',
          answer: 'Varia conforme a gravidade, frequência e duração. Não há valor tabelado; o valor depende das circunstâncias de cada caso e é fixado pelo juiz; não há valor garantido.',
        },
        {
          question: 'Posso resolver sem processo judicial?',
          answer: 'Sim. Tente conversa amigável, reclamação ao síndico, mediação de conflitos ou reclamação na prefeitura antes de processar.',
        },
      ],
    },
    relatedActions: ['danos-morais', 'acao-cobranca'],
    updatedAt: '2025-01-01',
  },

  // ====================================
  // CONSUMIDOR - NOVOS ARTIGOS 2026
  // ====================================
  {
    id: 'golpe-pix-recuperar',
    nicheId: 'consumidor',
    slug: 'golpe-pix-como-recuperar-dinheiro',
    title: 'Golpe do PIX: Como Recuperar o Dinheiro em 2025',
    metaTitle: 'Golpe do PIX | Como Recuperar Dinheiro | MED',
    metaDescription: 'Caiu no golpe do PIX? Saiba como usar o MED (Mecanismo Especial de Devolução) para recuperar seu dinheiro. Entenda o passo a passo.',
    keywords: ['golpe pix', 'recuperar pix', 'fraude pix', 'MED pix', 'mecanismo especial devolução', 'golpe whatsapp pix', 'banco devolver pix'],
    excerpt: 'Saiba como acionar o MED (Mecanismo Especial de Devolução) e recuperar seu dinheiro após cair em golpe do PIX. Guia completo com prazos e documentos.',
    content: {
      intro: 'O golpe do PIX se tornou uma das fraudes mais comuns no Brasil. A boa notícia é que existe o MED (Mecanismo Especial de Devolução) que pode ajudar a recuperar seu dinheiro.',
      whatIs: 'O MED é um mecanismo criado pelo Banco Central em 2021 que permite bloquear e devolver valores transferidos via PIX em casos de fraude. Quando você registra a reclamação, o banco do recebedor bloqueia o valor e inicia uma análise.',
      whenYouHaveRight: [
        'Transferência feita sob coação ou ameaça',
        'Golpe do falso funcionário de banco',
        'Golpe do WhatsApp clonado',
        'Falso boleto ou QR Code',
        'Invasão de conta bancária',
        'Golpe do falso leilão ou site de compras',
        'Sequestro relâmpago com PIX',
      ],
      documents: [
        'Boletim de ocorrência',
        'Prints de conversas com o golpista',
        'Comprovantes das transferências',
        'Dados do recebedor (chave PIX)',
        'Extrato bancário',
        'Protocolo de reclamação no banco',
      ],
      deadlines: 'Você tem até 80 dias após a transferência para acionar o MED. Quanto antes registrar, maiores as chances de o dinheiro ainda estar na conta do golpista. O banco tem 7 dias para analisar e até 96 horas para bloquear os valores.',
      faq: [
        {
          question: 'O que é o MED do PIX?',
          answer: 'MED significa Mecanismo Especial de Devolução. É um sistema do Banco Central que permite recuperar dinheiro enviado via PIX em casos de fraude ou falha operacional.',
        },
        {
          question: 'Qual o prazo para acionar o MED?',
          answer: 'Você tem até 80 dias após a transferência para solicitar o MED. Porém, quanto mais rápido agir, maiores as chances de recuperar o valor.',
        },
        {
          question: 'O banco é obrigado a devolver o dinheiro?',
          answer: 'Se ficar comprovada a fraude, sim. Se o golpista já sacou o dinheiro, o banco pode ser responsabilizado se houve falha na segurança ou demora no bloqueio.',
        },
        {
          question: 'E se o banco negar a devolução?',
          answer: 'Você pode recorrer ao Banco Central, Procon e Justiça. Muitos casos são resolvidos favoravelmente ao consumidor, com devolução do valor mais danos morais.',
        },
        {
          question: 'Posso processar o banco pelo golpe do PIX?',
          answer: 'Sim. Se o banco não tomou as medidas de segurança adequadas ou demorou para bloquear a conta fraudulenta, pode ser responsabilizado por danos materiais e morais.',
        },
      ],
    },
    relatedActions: ['fraude-bancaria', 'danos-morais'],
    updatedAt: '2026-01-11',
  },
  {
    id: 'cartao-clonado-banco',
    nicheId: 'consumidor',
    slug: 'cartao-clonado-responsabilidade-banco',
    title: 'Cartão Clonado: Quem é Responsável e Como Recuperar',
    metaTitle: 'Cartão Clonado | Responsabilidade do Banco',
    metaDescription: 'Teve o cartão clonado? Saiba por que o banco é responsável e como recuperar seu dinheiro. Entenda seus direitos.',
    keywords: ['cartão clonado', 'fraude cartão crédito', 'banco responsável fraude', 'compra não reconhecida', 'clonagem cartão', 'estorno cartão'],
    excerpt: 'Entenda por que o banco é responsável pela clonagem do seu cartão e como recuperar os valores das compras não reconhecidas.',
    content: {
      intro: 'A clonagem de cartão é uma das fraudes mais comuns no Brasil. O que muita gente não sabe é que o banco é responsável por essas transações fraudulentas, mesmo que você não tenha "culpa" pela clonagem.',
      whatIs: 'A clonagem ocorre quando criminosos copiam os dados do seu cartão para fazer compras indevidas. Pode acontecer em maquininhas adulteradas, sites falsos, ou por vazamento de dados.',
      whenYouHaveRight: [
        'Compras que você não reconhece na fatura',
        'Transações em locais que você nunca esteve',
        'Compras online em sites que você não acessou',
        'Saques que você não realizou',
        'Compras após perda ou roubo do cartão',
        'Valores alterados de compras legítimas',
      ],
      documents: [
        'Fatura com as transações contestadas',
        'Boletim de ocorrência',
        'Protocolo de contestação no banco',
        'Prints de localização no horário da fraude',
        'Comprovantes de viagem (se estava em outro lugar)',
        'E-mails de notificação das transações',
      ],
      deadlines: 'Conteste as transações assim que identificar. O banco tem 7 a 10 dias úteis para responder. Se negar, você pode recorrer ao Procon, Banco Central ou Justiça.',
      faq: [
        {
          question: 'O banco é obrigado a devolver o dinheiro?',
          answer: 'Sim. O STJ já consolidou que o banco responde objetivamente por fraudes, pois a segurança do sistema de cartões é responsabilidade da instituição financeira.',
        },
        {
          question: 'E se eu tiver informado minha senha?',
          answer: 'Se você foi vítima de golpe (phishing, falso funcionário), ainda assim pode ter direito ao estorno. A análise é caso a caso, mas muitos consumidores conseguem.',
        },
        {
          question: 'O banco pode alegar que foi culpa minha?',
          answer: 'O banco precisa provar que você agiu com má-fé ou negligência grave. Sem essa prova, a responsabilidade é do banco.',
        },
        {
          question: 'Posso pedir danos morais pelo cartão clonado?',
          answer: 'Se a fraude causou transtornos além do financeiro (nome negativado, constrangimento, problemas com crédito), você pode pedir danos morais.',
        },
        {
          question: 'Quanto tempo tenho para contestar?',
          answer: 'Conteste assim que identificar. Não há prazo legal rígido para contestação ao banco, mas para processar judicialmente o prazo é de 5 anos.',
        },
      ],
    },
    relatedActions: ['fraude-bancaria', 'danos-morais'],
    updatedAt: '2026-01-11',
  },

  // ============ NOVOS ARTIGOS PREVIDENCIÁRIO - FASE 7 ============
  {
    id: 'revisao-vida-toda',
    nicheId: 'previdenciario',
    slug: 'revisao-da-vida-toda-como-aumentar-aposentadoria',
    title: 'Revisão da Vida Toda: o Que Decidiu o STF e Alternativas',
    metaTitle: 'Revisão da Vida Toda: o Que o STF Decidiu e Alternativas',
    metaDescription: 'Entenda por que o STF afastou a Revisão da Vida Toda em 2024, o que acontece com quem já recebeu e quais revisões ainda podem caber no INSS.',
    keywords: ['revisão da vida toda', 'STF vida toda', 'ADI 2110', 'revisão INSS', 'recalcular benefício', 'revisão aposentadoria'],
    excerpt: 'A Revisão da Vida Toda foi afastada pelo STF em 2024. Veja o que mudou, a situação de quem já tinha ação e quais revisões continuam possíveis.',
    content: {
      intro: 'A Revisão da Vida Toda era a tese que buscava incluir no cálculo da aposentadoria as contribuições anteriores a julho de 1994. Em março de 2024, ao julgar as ADIs 2110 e 2111, o STF declarou constitucional a regra de transição da Lei 9.876/1999, o que, na prática, afastou essa revisão. Este texto explica o que mudou e o que ainda pode ser analisado no seu benefício.',
      whatIs: 'A tese pedia que o segurado pudesse escolher a regra definitiva do art. 29 da Lei 8.213/1991 (todas as contribuições da vida) quando ela fosse mais vantajosa do que a regra de transição do art. 3º da Lei 9.876/1999 (contribuições a partir de julho/1994). O STF chegou a acolher a tese no Tema 1.102 em 2022, mas o julgamento das ADIs 2110 e 2111 em 2024 firmou que a regra de transição é obrigatória. Com isso, novas ações com esse fundamento tendem a ser julgadas improcedentes. O STF também modulou os efeitos para que, em regra, valores já recebidos por decisão judicial até a data do julgamento não precisem ser devolvidos; a situação de cada processo em andamento deve ser conferida nos próprios autos.',
      whenYouHaveRight: [
        'Quem já tinha ação da Vida Toda deve verificar nos autos como a decisão do STF foi aplicada ao seu caso',
        'Quem recebeu valores por decisão judicial deve conferir a modulação de efeitos antes de qualquer devolução',
        'Erro no CNIS (vínculo, salário ou período faltando) pode justificar outra revisão',
        'Tempo especial, rural ou de aluno-aprendiz não reconhecido pode aumentar o benefício',
        'Atividades concomitantes calculadas de forma errada podem gerar diferenças',
        'Revisões dependem do prazo decadencial de 10 anos do art. 103 da Lei 8.213/1991',
      ],
      documents: [
        'Carta de concessão e memória de cálculo do benefício',
        'CNIS completo (extrato de contribuições)',
        'Carteiras de trabalho e carnês antigos',
        'PPP e laudos, se houve atividade especial',
        'Cópia do processo judicial, se já existe ação',
        'Documentos pessoais',
      ],
      deadlines: 'O prazo para pedir revisão do ato de concessão é de 10 anos, contado do dia primeiro do mês seguinte ao do primeiro pagamento (art. 103 da Lei 8.213/1991). Diferenças anteriores a 5 anos do pedido ficam prescritas.',
      faq: [
        {
          question: 'Ainda dá para entrar com a Revisão da Vida Toda?',
          answer: 'Depois do julgamento das ADIs 2110 e 2111 pelo STF em 2024, a tese foi afastada. Uma ação nova com esse único fundamento tende a ser improcedente.',
        },
        {
          question: 'Eu já recebi valores da Vida Toda. Vou ter que devolver?',
          answer: 'O STF modulou os efeitos da decisão para proteger, em regra, valores recebidos de boa-fé por decisão judicial até o julgamento. Cada processo precisa ser conferido nos autos para saber como isso foi aplicado.',
        },
        {
          question: 'Que outras revisões ainda existem?',
          answer: 'Correção de erros no CNIS, inclusão de tempo especial ou rural, ajuste de atividades concomitantes e revisão de cálculo com base em documentos novos são exemplos. Tudo depende da análise do benefício e do prazo decadencial.',
        },
        {
          question: 'Quanto tempo tenho para pedir uma revisão?',
          answer: 'Em regra, 10 anos contados a partir do mês seguinte ao primeiro pagamento do benefício.',
        },
        {
          question: 'Onde encontro mais informações sobre benefícios do INSS?',
          answer: 'No guia de direito previdenciário do site você encontra os principais benefícios do INSS explicados passo a passo.',
        },
      ],
    },
    relatedActions: ['aposentadoria-2025', 'inss-negou-beneficio'],
    updatedAt: '2026-01-12',
  },
  {
    id: 'aposentadoria-especial',
    nicheId: 'previdenciario',
    slug: 'aposentadoria-especial-atividades-insalubres',
    title: 'Aposentadoria Especial: Guia para Trabalhadores de Atividades Insalubres',
    metaTitle: 'Aposentadoria Especial | Insalubridade INSS',
    metaDescription: 'Trabalhou em atividade insalubre ou perigosa? Saiba como conseguir aposentadoria especial: requisitos, PPP, LTCAT e como converter tempo.',
    keywords: ['aposentadoria especial', 'insalubridade INSS', 'PPP aposentadoria', 'LTCAT', 'tempo especial', 'atividade insalubre'],
    excerpt: 'Conheça a aposentadoria especial para quem trabalhou exposto a agentes nocivos e como converter o tempo especial para antecipar sua aposentadoria.',
    content: {
      intro: 'A aposentadoria especial é destinada a trabalhadores que exerceram atividades expostos a agentes nocivos à saúde. Com ela, é possível aposentar com menos tempo de contribuição.',
      whatIs: 'A aposentadoria especial é um benefício concedido a quem trabalhou em condições prejudiciais à saúde ou à integridade física. Exige 15, 20 ou 25 anos de trabalho especial, dependendo do grau de nocividade.',
      whenYouHaveRight: [
        'Trabalhou exposto a agentes químicos (óleos, solventes, metais)',
        'Trabalhou exposto a agentes físicos (ruído, calor, vibração)',
        'Trabalhou exposto a agentes biológicos (vírus, bactérias)',
        'Trabalhou em mineração subterrânea (15 anos)',
        'Trabalhou com amianto ou chumbo (20 anos)',
        'Demais atividades insalubres (25 anos)',
      ],
      documents: [
        'PPP (Perfil Profissiográfico Previdenciário)',
        'LTCAT (Laudo Técnico das Condições Ambientais)',
        'Carteiras de trabalho',
        'CNIS (extrato de contribuições)',
        'Formulários SB-40, DISES BE 5235, DSS-8030 (antigos)',
        'Laudos de insalubridade da empresa',
      ],
      deadlines: 'Não há prazo para pedir. A Reforma de 2019 passou a exigir idade mínima (55, 58 ou 60 anos) além do tempo especial, mas o STF derrubou essa exigência em 03/06/2026 (ADI 6309); há recurso em julgamento até 05/02/2027. Para quem já contribuía em 13/11/2019, a Reforma também criou uma transição por pontos.',
      faq: [
        {
          question: 'O que é aposentadoria especial?',
          answer: 'É um benefício para quem trabalhou exposto a agentes nocivos. Permite aposentar com 15, 20 ou 25 anos de trabalho especial. A idade mínima criada pela Reforma de 2019 foi derrubada pelo STF em 03/06/2026 (ADI 6309), com recurso em julgamento até 05/02/2027.',
        },
        {
          question: 'Quais profissões dão direito?',
          answer: 'Não existe lista fechada de profissões. O que vale é a exposição comprovada a agentes nocivos. Exemplos comuns: enfermeiros, eletricistas, soldadores, mineradores, químicos, frentistas.',
        },
        {
          question: 'Posso converter tempo especial em comum?',
          answer: 'Sim, mas só o tempo especial trabalhado até 13/11/2019. Na atividade de 25 anos, o multiplicador é de 1,4 para homens e 1,2 para mulheres. O tempo posterior não pode ser convertido (EC 103/2019, art. 25, § 2º).',
        },
        {
          question: 'O que é PPP e como conseguir?',
          answer: 'O PPP é o documento que comprova a exposição a agentes nocivos. Deve ser fornecido pela empresa (ou ex-empresa). Você tem direito a exigir mesmo após sair.',
        },
        {
          question: 'Quanto tempo preciso para aposentar?',
          answer: '15 anos para atividades de risco alto (mineração), 20 anos para risco médio (amianto), ou 25 anos para as demais atividades insalubres.',
        },
      ],
    },
    relatedActions: ['aposentadoria-2025', 'auxilio-doenca'],
    updatedAt: '2026-12-31',
  },
  {
    id: 'inss-negou-beneficio',
    nicheId: 'previdenciario',
    slug: 'inss-negou-beneficio-o-que-fazer',
    title: 'INSS Negou Seu Benefício? Veja Como Recorrer',
    metaTitle: 'INSS Negou Benefício | Como Recorrer e Processar',
    metaDescription: 'O INSS indeferiu seu pedido de aposentadoria, auxílio ou BPC? Saiba como recorrer administrativamente ou entrar com ação judicial.',
    keywords: ['INSS negou', 'recurso INSS', 'ação judicial INSS', 'benefício indeferido', 'JEF previdenciário', 'CRPS'],
    excerpt: 'Descubra o que fazer quando o INSS nega seu pedido de benefício: recurso administrativo, ação judicial e como aumentar suas chances.',
    content: {
      intro: 'Ter um benefício negado pelo INSS é mais comum do que parece. Muitos pedidos são indeferidos por falta de documentos, erro de análise ou interpretação restritiva. A boa notícia é que você pode recorrer.',
      whatIs: 'Quando o INSS nega seu pedido, você recebe uma carta com o motivo do indeferimento. A partir daí, pode recorrer administrativamente (dentro do próprio INSS) ou levar a negativa à Justiça.',
      whenYouHaveRight: [
        'Aposentadoria negada por falta de tempo',
        'Auxílio-doença negado na perícia',
        'BPC/LOAS negado por renda familiar',
        'Pensão por morte negada por falta de documentos',
        'Aposentadoria especial negada por falta de PPP',
        'Qualquer benefício indeferido que você acredita ter direito',
      ],
      documents: [
        'Carta de indeferimento do INSS',
        'Todos os documentos do pedido original',
        'Novos documentos que comprovem seu direito',
        'Laudos médicos atualizados (para benefícios por incapacidade)',
        'Comprovantes de contribuição não computados',
        'CNIS atualizado',
      ],
      deadlines: 'Recurso administrativo: 30 dias da ciência da decisão. Ação judicial: não tem prazo fixo, mas quanto antes melhor. O benefício pode ser pago retroativamente.',
      faq: [
        {
          question: 'O que fazer se o INSS negar meu pedido?',
          answer: 'Você tem duas opções: recorrer administrativamente à Junta de Recursos (30 dias) ou entrar com ação judicial no JEF. Muitos advogados recomendam ir direto à Justiça.',
        },
        {
          question: 'Qual o prazo para recorrer?',
          answer: 'O prazo para recurso administrativo é de 30 dias. Para ação judicial, tecnicamente não há prazo, mas os valores atrasados só são pagos a partir de determinado momento.',
        },
        {
          question: 'Posso ir direto para a Justiça?',
          answer: 'Sim. Não é obrigatório esgotar a via administrativa antes de processar o INSS. Muitos casos são revertidos na Justiça Federal.',
        },
        {
          question: 'Quanto custa um processo contra o INSS?',
          answer: 'Ações de até 60 salários mínimos vão ao JEF, sem custas e sem necessidade de advogado (embora seja recomendado). Acima disso, há custas e precisa de advogado.',
        },
        {
          question: 'Quanto tempo demora para ganhar na Justiça?',
          answer: 'No JEF, a média é de 1 a 2 anos. Pode ser mais rápido se houver tutela antecipada (decisão provisória para começar a receber enquanto o processo tramita).',
        },
      ],
    },
    // Item 202 (29/12/2026): a data nova do artigo auxilio-doenca ganhava o desempate e mudava esta lista, de página em
    // aposta (aposta de 28/12, veredito em 04/01/2027; só a ordem mudava). Lista fixada igual à de antes; pode voltar a ser automática depois do veredito.
    relacionadosFixos: ['previdenciario/como-processar-o-inss', 'previdenciario/inss-negou-auxilio-doenca-o-que-fazer', 'previdenciario/auxilio-doenca', 'previdenciario/salario-maternidade'],
    relatedActions: ['auxilio-doenca', 'aposentadoria-2025', 'bpc-loas'],
    updatedAt: '2026-01-12',
  },
];

// Adiciona os artigos novos (2026-11) ao acervo antes de aplicar expansions
blogArticles.push(...newArticles2026);
// Cluster de consórcio (2026-11-06), a partir das buscas reais do Search Console
blogArticles.push(...consorcioArticles);
// Pauta de 07/11/2026 (_planos/SEO-PAUTA.md): temas com busca real e sem página no site
blogArticles.push(...pautaArticles);
// Pauta 2 de 08/11/2026 (_planos/SEO-PAUTA.md)
blogArticles.push(...pauta2Articles);
// Pauta 3 de 15/12/2026: baixa na carteira, alta do INSS sem retorno, BPC suspenso
blogArticles.push(...pauta3Articles);
blogArticles.push(...precatorioArticles);

// Helper function to get articles by niche
// Junta as expansões (src/data/article-expansions) aos artigos curtos
for (const a of blogArticles) {
  const x = articleExpansions[`${a.nicheId}/${a.slug}`];
  if (!x) continue;
  a.content.sections = [...(a.content.sections ?? []), ...x.sections];
  if (x.faq) a.content.faq = [...a.content.faq, ...x.faq];
  // Fica a data mais recente: a do artigo, se ele foi revisto depois da expansão.
  if (x.updatedAt && x.updatedAt > a.updatedAt) a.updatedAt = x.updatedAt;
}

export function getArticlesByNiche(nicheId: string): BlogArticle[] {
  return blogArticles.filter(article => article.nicheId === nicheId);
}

// Helper function to get article by slug
export function getArticleBySlug(nicheId: string, slug: string): BlogArticle | undefined {
  return blogArticles.find(article => article.nicheId === nicheId && article.slug === slug);
}

// Helper function to get niche info

// Artigos relacionados: mesma área, ordenados pelas palavras em comum no título e nas
// palavras-chave; no empate, o mais recente. Antes eram sempre os 3 primeiros da lista,
// e os artigos novos nunca apareciam nos antigos. Usado na página e no HTML estático.
const palavrasDoArtigo = (a: BlogArticle): Set<string> =>
  new Set(
    `${a.title} ${a.keywords.join(" ")}`
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length > 3),
  );

export function getRelatedArticles(article: BlogArticle, limite = 3): BlogArticle[] {
  // Os escolhidos no próprio artigo (relacionadosFixos, que podem ser de outra área) vêm primeiro e aparecem
  // todos, mesmo passando do limite, para a página React e o HTML pronto mostrarem a mesma lista.
  const fixos = (article.relacionadosFixos ?? [])
    .map((chave) => blogArticles.find((a) => `${a.nicheId}/${a.slug}` === chave))
    .filter((a): a is BlogArticle => a !== undefined && a.id !== article.id);
  const base = palavrasDoArtigo(article);
  const porAssunto = blogArticles
    .filter((a) => a.nicheId === article.nicheId && a.id !== article.id && !fixos.includes(a) && !a.foraDasSugestoes)
    .map((a) => {
      let comuns = 0;
      for (const w of palavrasDoArtigo(a)) if (base.has(w)) comuns++;
      return { a, comuns };
    })
    .sort((x, y) => y.comuns - x.comuns || (y.a.updatedAt || "").localeCompare(x.a.updatedAt || ""))
    .map((x) => x.a);
  return [...fixos, ...porAssunto].slice(0, Math.max(limite, fixos.length));
}