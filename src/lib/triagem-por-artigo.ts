/**
 * Para onde um artigo trabalhista ou previdenciário manda o leitor que quer falar do caso:
 * a página de triagem (quiz de 3 perguntas + WhatsApp do escritório) mais próxima do assunto.
 * Outras áreas não têm triagem própria e devolvem null.
 */
export interface DestinoTriagem {
  href: string;
  titulo: string;
  botao: string;
}

export function triagemDoArtigo(nicheId: string, slug: string): DestinoTriagem | null {
  if (nicheId === "previdenciario") {
    if (!slug) return { href: "/prev", titulo: "Problema com o INSS?", botao: "Contar o meu caso" };
    if (/bpc|loas/.test(slug))
      return { href: "/prev/bpc-loas", titulo: "O INSS negou o BPC/LOAS?", botao: "Contar o meu caso" };
    if (/auxilio-doenca|inss-negou|pericia|incapacidade/.test(slug))
      return { href: "/prev/auxilio-doenca", titulo: "O INSS negou ou cortou o seu benefício?", botao: "Contar o meu caso" };
    if (/maternidade/.test(slug))
      return { href: "/prev/salario-maternidade", titulo: "Dúvida sobre o salário-maternidade?", botao: "Contar o meu caso" };
    return { href: "/prev/aposentadorias", titulo: "Quer entender a sua aposentadoria?", botao: "Contar o meu caso" };
  }
  if (nicheId === "trabalhista") {
    if (/sem-carteira|vinculo|pejotizacao/.test(slug))
      return { href: "/trabalhista/sem-carteira-assinada", titulo: "Trabalhou sem carteira assinada?", botao: "Contar o meu caso" };
    return {
      href: "/trabalhista/demissao-verbas-rescisorias",
      titulo: "Saiu do emprego e ficou coisa sem pagar?",
      botao: "Contar o meu caso",
    };
  }
  return null;
}
