/**
 * A calculadora do mesmo assunto de um artigo trabalhista ou previdenciário (29/12/2026, item 129 do SEO-LOOP).
 * Até então nenhum artigo levava a uma calculadora. A lista é por endereço e só tem artigo cujo assunto a calculadora
 * cobre de fato: a de aposentadoria usa só a regra geral de 2019 (62 e 65 anos), por isso fica fora dos artigos de
 * regras de transição, professor, especial, rural, pessoa com deficiência e invalidez; a de rescisão soma a multa de
 * 40% do FGTS, por isso fica fora do artigo da empregada doméstica.
 * Usada pela página React (BlogPost) e pelo HTML pronto (scripts/vite-plugin-static-seo.ts).
 */
export interface CalculadoraDoArtigo {
  href: string;
  titulo: string;
  texto: string;
}

const CALCULADORAS = {
  rescisao: {
    href: "/calculadora-trabalhista",
    titulo: "Calculadora de rescisão trabalhista",
    texto: "Simule as verbas da saída com o seu salário, as datas do contrato e o tipo de rescisão.",
  },
  horasExtras: {
    href: "/calculadora-horas-extras",
    titulo: "Calculadora de horas extras",
    texto: "Veja o valor das horas extras com 50% e 100% e os reflexos nas outras verbas.",
  },
  fgts: {
    href: "/calculadora-fgts",
    titulo: "Calculadora de FGTS",
    texto: "Calcule o saldo e a multa de 40% e compare o saque-rescisão com o saque-aniversário.",
  },
  insalubridade: {
    href: "/calculadora-insalubridade",
    titulo: "Calculadora de insalubridade e periculosidade",
    texto: "Simule o adicional de insalubridade pelo grau (10%, 20% ou 40%) ou o de periculosidade.",
  },
  aposentadoria: {
    href: "/calculadora-aposentadoria",
    titulo: "Calculadora de aposentadoria do INSS",
    texto: "Veja se já cumpre a idade e o tempo da regra geral de 2019 e estime o valor do benefício.",
  },
  pensaoMorte: {
    href: "/calculadora-pensao-morte",
    titulo: "Calculadora de pensão por morte",
    texto: "Estime a pensão pela cota de 50% mais 10% por dependente e por quanto tempo cada um recebe.",
  },
  auxilioDoenca: {
    href: "/calculadora-auxilio-doenca",
    titulo: "Calculadora de auxílio-doença",
    texto: "Estime o valor do benefício por incapacidade temporária, comum ou acidentário.",
  },
  bpc: {
    href: "/calculadora-bpc-loas",
    titulo: "Calculadora do BPC/LOAS",
    texto: "Veja se a renda por pessoa da família permite o benefício de 1 salário mínimo.",
  },
} satisfies Record<string, CalculadoraDoArtigo>;

/** "área/endereço" do artigo → calculadora. Artigo fora da lista não mostra calculadora. */
const POR_ARTIGO: Record<string, keyof typeof CALCULADORAS> = {
  "trabalhista/aviso-previo": "rescisao",
  "trabalhista/demissao-sem-justa-causa": "rescisao",
  "trabalhista/demissao-justa-causa": "rescisao",
  "trabalhista/pedido-demissao-vs-rescisao-acordo": "rescisao",
  "trabalhista/verbas-rescisorias-o-que-voce-tem-direito": "rescisao",
  "trabalhista/rescisao-indireta": "rescisao",
  "trabalhista/multa-477-atraso-rescisao": "rescisao",
  "trabalhista/horas-extras": "horasExtras",
  "trabalhista/adicional-insalubridade-periculosidade": "insalubridade",
  "trabalhista/empresa-nao-depositou-fgts-o-que-fazer": "fgts",
  "previdenciario/aposentadoria": "aposentadoria",
  "previdenciario/simular-aposentadoria-meu-inss": "aposentadoria",
  "previdenciario/auxilio-doenca": "auxilioDoenca",
  "previdenciario/inss-negou-auxilio-doenca-o-que-fazer": "auxilioDoenca",
  "previdenciario/pericia-inss": "auxilioDoenca",
  "previdenciario/bpc-loas": "bpc",
  "previdenciario/bpc-loas-negado-o-que-fazer": "bpc",
  "previdenciario/bpc-suspenso-bloqueado-ou-cortado-o-que-fazer": "bpc",
  "previdenciario/pensao-por-morte": "pensaoMorte",
};

export function calculadoraDoArtigo(nicheId: string | undefined, slug: string | undefined): CalculadoraDoArtigo | null {
  if (!nicheId || !slug) return null;
  const chave = POR_ARTIGO[`${nicheId}/${slug}`];
  return chave ? CALCULADORAS[chave] : null;
}
