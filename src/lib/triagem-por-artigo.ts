/**
 * Para onde um artigo trabalhista ou previdenciário manda o leitor que quer falar do caso:
 * a página de triagem (quiz de 3 perguntas + WhatsApp do escritório) mais próxima do assunto.
 * Outras áreas não têm triagem própria e devolvem null.
 */
export interface DestinoTriagem {
  /** Página do questionário; vazio quando o botão abre o WhatsApp direto. */
  href: string;
  titulo: string;
  botao: string;
  /** Sem questionário do mesmo assunto: o botão abre o WhatsApp com a página na mensagem e conta a conversão desta área. */
  whatsappDireto?: "trab" | "prev";
}

/**
 * Artigos cujo assunto não tem questionário próprio (29/12/2026, item 101 do SEO-LOOP): antes caíam em
 * "Saiu do emprego e ficou coisa sem pagar?" ou "Quer entender a sua aposentadoria?", que não falam do que a pessoa leu.
 */
const WHATSAPP_DIRETO: Record<string, { titulo: string; area: "trab" | "prev" }> = {
  "previdenciario/o-que-muda-em-2027-inss-e-trabalho": { titulo: "Ficou com dúvida sobre o que muda no seu caso?", area: "prev" },
  "previdenciario/calendario-inss-2027": { titulo: "O benefício não caiu na data ou foi suspenso?", area: "prev" },
  "previdenciario/pensao-por-morte": { titulo: "Dúvida sobre a pensão por morte?", area: "prev" },
  "previdenciario/auxilio-reclusao": { titulo: "Dúvida sobre o auxílio-reclusão?", area: "prev" },
  "previdenciario/auxilio-acidente": { titulo: "Dúvida sobre o auxílio-acidente?", area: "prev" },
  "previdenciario/qualidade-de-segurado-carencia": { titulo: "Dúvida sobre a sua qualidade de segurado?", area: "prev" },
  "previdenciario/rpv-precatorio-inss-falecido-quem-recebe": { titulo: "Um parente faleceu e deixou valor a receber do INSS?", area: "prev" },
  "trabalhista/licenca-paternidade": { titulo: "Dúvida sobre a licença-paternidade?", area: "trab" },
  "trabalhista/abono-salarial-pis-pasep": { titulo: "Dúvida sobre o abono do PIS?", area: "trab" },
  "trabalhista/fim-da-escala-6x1-jornada-40-horas": { titulo: "Dúvida sobre a sua jornada de trabalho?", area: "trab" },
  "trabalhista/home-office-teletrabalho-direitos": { titulo: "Dúvida sobre os seus direitos no home office?", area: "trab" },
  "trabalhista/atestado-medico-trabalho": { titulo: "Problema com atestado médico no trabalho?", area: "trab" },
  "trabalhista/alta-do-inss-empresa-nao-aceita-de-volta": { titulo: "A empresa não aceitou você de volta depois da alta do INSS?", area: "trab" },
  "trabalhista/audiencia-trabalhista-o-que-esperar": { titulo: "Tem audiência trabalhista marcada?", area: "trab" },
  "trabalhista/assedio-moral": { titulo: "Está passando por assédio no trabalho?", area: "trab" },
  // Item 188: sem isso o botão levaria a /trabalhista/demissao-verbas-rescisorias, página da aposta de 29/12 (veredito em 05/01/2027).
  "trabalhista/contrato-temporario-direitos": { titulo: "O contrato temporário acabou e ficou algo sem pagar?", area: "trab" },
  // Item 190: mesmo motivo do item 188 (o botão padrão levaria à página da aposta de 29/12).
  "trabalhista/ferias-coletivas": { titulo: "As férias coletivas foram pagas certo?", area: "trab" },
  // Item 194: mesmo motivo do item 188.
  "trabalhista/trabalho-no-feriado-pagamento-em-dobro": { titulo: "Trabalhou no feriado e não recebeu em dobro?", area: "trab" },
  // Item 196: mesmo motivo do item 188.
  "trabalhista/burnout-no-trabalho-direitos": { titulo: "O burnout tem relação com o seu trabalho?", area: "trab" },
  // Item 198: mesmo motivo do item 188.
  "trabalhista/salario-atrasado-o-que-fazer": { titulo: "A empresa está atrasando o seu salário?", area: "trab" },
};

export function triagemDoArtigo(nicheId: string, slug: string): DestinoTriagem | null {
  const direto = slug ? WHATSAPP_DIRETO[`${nicheId}/${slug}`] : undefined;
  if (direto) return { href: "", titulo: direto.titulo, botao: "Falar pelo WhatsApp", whatsappDireto: direto.area };
  if (nicheId === "previdenciario") {
    if (!slug) return { href: "/prev", titulo: "Problema com o INSS?", botao: "Contar o meu caso" };
    if (/bpc|loas/.test(slug))
      return { href: "/prev/bpc-loas", titulo: "O INSS negou o BPC/LOAS?", botao: "Contar o meu caso" };
    if (/auxilio-doenca|inss-negou|pericia|incapacidade/.test(slug))
      return { href: "/prev/auxilio-doenca", titulo: "O INSS negou ou cortou o seu benefício?", botao: "Contar o meu caso" };
    if (/maternidade/.test(slug))
      return { href: "/prev/salario-maternidade", titulo: "Dúvida sobre o salário-maternidade?", botao: "Contar o meu caso" };
    if (/como-processar-o-inss/.test(slug)) return { href: "/prev", titulo: "Problema com o INSS?", botao: "Contar o meu caso" };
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
