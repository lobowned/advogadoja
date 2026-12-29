/**
 * Perguntas (src/data/programmatic-faqs.ts) sobre cada cidade, por área da página "advogado <área> em <cidade>".
 * Até 29/12/2026 nenhuma página de cidade linkava as perguntas da própria cidade.
 * Usada por CityNicheLanding e pelo HTML pronto (vite-plugin-static-seo), que avisa se a pergunta não existir.
 */
export const PERGUNTAS_DA_CIDADE: Record<string, Partial<Record<string, string[]>>> = {
  salvador: {
    trabalhista: ["vara-trabalho-salvador-endereco"],
    previdenciario: ["inss-salvador-agendar-pericia"],
  },
  "feira-de-santana": {
    trabalhista: ["vara-trabalho-feira-de-santana", "direitos-trabalhadores-feira-santana"],
  },
  camacari: {
    trabalhista: ["direitos-trabalhadores-polo-petroquimico", "acidente-trabalho-camacari"],
  },
  ilheus: {
    trabalhista: ["direitos-trabalhadores-turismo-ilheus"],
  },
  "vitoria-da-conquista": {
    previdenciario: ["inss-vitoria-conquista-aposentadoria", "advogado-previdenciario-vitoria-conquista"],
  },
  juazeiro: {
    previdenciario: ["inss-juazeiro-bahia"],
  },
};
