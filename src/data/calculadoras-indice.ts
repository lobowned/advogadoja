import { ANO_SEGURO_DESEMPREGO } from "@/data/valores-vigentes";
import { SITE_URL } from "@/lib/seo/schema";

/**
 * Lista e textos da página /calculadoras, lidos pela página (src/pages/Calculadoras.tsx) e pelo HTML pronto
 * (scripts/vite-plugin-static-seo.ts), para os dois mostrarem o mesmo (item 154 do SEO-LOOP). Antes o HTML pronto
 * tinha só os nomes das calculadoras (72 palavras), sem a introdução, as descrições, o contato e as perguntas.
 * A ordem é a da tela: trabalho e INSS primeiro, depois família, cível e consumidor.
 * A lista estruturada (ItemList) também sai daqui: a de antes vinha de calculator-schemas.ts e citava
 * /calculadora-inventario, /calculadora-danos-morais e /calculadora-dpvat, que redirecionam para artigos,
 * e deixava de fora a de devolução em dobro.
 */
export const CALCULADORAS_TITULO = "Calculadoras de Direitos | Rescisão, FGTS, INSS e outras";
export const CALCULADORAS_DESCRICAO =
  "Calculadoras de rescisão, horas extras, FGTS, seguro-desemprego, pensão, aposentadoria e outras, com os valores do ano e a regra da lei.";
export const CALCULADORAS_INTRO = "Faça uma estimativa com base na legislação brasileira. O resultado sai na hora, sem cadastro.";

export interface CalculadoraDoIndice {
  id: string;
  title: string;
  description: string;
  href: string;
  features: string[];
}

export const CALCULADORAS_INDICE: CalculadoraDoIndice[] = [
  { id: "trabalhista", title: "Calculadora Trabalhista", description: "Calcule suas verbas rescisórias: aviso prévio, FGTS, 13º salário, férias e multas.", href: "/calculadora-trabalhista", features: ["Aviso Prévio", "FGTS + Multa 40%", "13º Proporcional", "Férias + 1/3"] },
  { id: "horas-extras", title: "Calculadora de Horas Extras", description: "Calcule horas extras não pagas com adicional de 50%, domingos e feriados em dobro e reflexos, inclusive no FGTS.", href: "/calculadora-horas-extras", features: ["Adicional 50%", "Feriados 100%", "Reflexos", "Ad. Noturno"] },
  { id: "seguro-desemprego", title: "Calculadora de Seguro-Desemprego", description: "Descubra o valor e quantas parcelas do seguro-desemprego você pode receber.", href: "/calculadora-seguro-desemprego", features: ["Valor Parcela", "Nº Parcelas", `Faixas ${ANO_SEGURO_DESEMPREGO}`, "Requisitos"] },
  { id: "fgts", title: "Calculadora de FGTS", description: "Simule seu saldo de FGTS, multa rescisória e compare modalidades de saque.", href: "/calculadora-fgts", features: ["Saldo FGTS", "Multa 40%", "Saque-Aniversário", "Saque-Rescisão"] },
  { id: "insalubridade", title: "Calculadora de Insalubridade", description: "Calcule o adicional de insalubridade ou periculosidade e reflexos.", href: "/calculadora-insalubridade", features: ["Insalubridade", "Periculosidade", "Reflexos", "FGTS"] },
  { id: "aposentadoria", title: "Calculadora de Aposentadoria", description: "Verifique se você pode se aposentar e estime o valor do benefício INSS.", href: "/calculadora-aposentadoria", features: ["Idade Mínima", "Tempo Contribuição", "Valor Benefício", "Pós-Reforma"] },
  { id: "pensao-morte", title: "Calculadora de Pensão por Morte", description: "Estime o valor da pensão por morte do INSS para dependentes.", href: "/calculadora-pensao-morte", features: ["Valor Benefício", "Cota Dependentes", "Duração", "Pós-Reforma"] },
  { id: "auxilio-doenca", title: "Calculadora de Auxílio-Doença", description: "Calcule o valor do auxílio-doença comum ou acidentário do INSS.", href: "/calculadora-auxilio-doenca", features: ["Valor 91%", "Carência", "Comum", "Acidentário"] },
  { id: "bpc-loas", title: "Calculadora BPC/LOAS", description: "Verifique se você tem direito ao benefício assistencial de 1 salário mínimo.", href: "/calculadora-bpc-loas", features: ["Renda Per Capita", "Idoso 65+", "Deficiência", "Documentos"] },
  { id: "pensao", title: "Calculadora de Pensão Alimentícia", description: "Estime o valor da pensão alimentícia baseado na renda e número de dependentes.", href: "/calculadora-pensao", features: ["% sobre Renda", "Custos Especiais", "Múltiplos Filhos", "Valor Anual"] },
  { id: "partilha", title: "Calculadora de Partilha de Bens", description: "Estime a divisão de bens no divórcio conforme seu regime de casamento.", href: "/calculadora-partilha-bens", features: ["Comunhão Parcial", "Comunhão Universal", "Separação Total", "Dívidas"] },
  { id: "atualizacao-divida", title: "Calculadora de Atualização de Dívida", description: "Atualize dívidas com correção monetária, juros de mora e multa.", href: "/calculadora-atualizacao-divida", features: ["INPC/IPCA", "IGP-M/SELIC", "Juros de mora", "Multa 2%"] },
  { id: "aluguel", title: "Calculadora de Aluguel Atrasado", description: "Calcule o débito total do inquilino incluindo multa, juros e encargos.", href: "/calculadora-aluguel-atrasado", features: ["Aluguéis", "Multa", "IPTU/Cond.", "Correção"] },
  // "Danos Morais" e "Correção" saíram dos itens: a calculadora só dobra o valor pago (art. 42 do CDC) desde que
  // tirou os danos morais inventados; indenização não tem tabela (Provimento OAB 205/2021).
  { id: "devolucao-dobro", title: "Calculadora Devolução em Dobro", description: "Estime a devolução por cobrança indevida (Art. 42 CDC).", href: "/calculadora-devolucao-dobro", features: ["Art. 42 CDC", "Dobro do Valor", "Cobrança Indevida"] },
];

export const CALCULADORAS_CONTATO = {
  titulo: "Quer ajuda com o seu caso?",
  texto: "Conte o seu caso à equipe da Riccio Advocacia (OAB/BA 46.638) pelo WhatsApp, de segunda a sexta, das 8h às 18h.",
};

export const PERGUNTAS_CALCULADORAS: { pergunta: string; resposta: string }[] = [
  {
    pergunta: "Os cálculos são precisos?",
    resposta: "Nossas calculadoras fornecem estimativas baseadas em parâmetros gerais da legislação. O valor exato pode variar conforme as particularidades do seu caso.",
  },
  {
    pergunta: "Preciso pagar para usar?",
    resposta: "Não. As calculadoras são de uso aberto e não pedem cadastro. O resultado é uma estimativa.",
  },
  {
    pergunta: "Meus dados são salvos?",
    resposta: "Seus dados de cálculo não são armazenados. A calculadora roda localmente no seu navegador para máxima privacidade.",
  },
];

export function listaDeCalculadorasLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Calculadoras de direitos",
    description: "Lista das calculadoras do site, para cálculos trabalhistas, previdenciários, de família, cíveis e do consumidor.",
    numberOfItems: CALCULADORAS_INDICE.length,
    itemListElement: CALCULADORAS_INDICE.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.title,
      url: `${SITE_URL}${c.href}`,
    })),
  };
}
