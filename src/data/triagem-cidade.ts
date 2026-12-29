/**
 * Páginas de triagem (3 perguntas antes do WhatsApp) que as páginas "advogado <área> em <cidade>" mostram.
 * Ficam aqui, e não no componente (CityNicheLanding), para o HTML pronto (vite-plugin-static-seo) levar os mesmos
 * links. Até 29/12/2026 eles só existiam na página React, e /prev/aposentadorias não tinha caminho a partir da home.
 */
export const TRIAGEM_DA_CIDADE: Record<string, { evento: "whatsapp_click_prev" | "whatsapp_click_trab"; links: { href: string; label: string }[] }> = {
  trabalhista: {
    evento: "whatsapp_click_trab",
    links: [
      { href: "/trabalhista/demissao-verbas-rescisorias", label: "Fui demitido e a rescisão veio errada ou não veio" },
      { href: "/trabalhista/sem-carteira-assinada", label: "Trabalhei sem carteira assinada" },
      { href: "/calculadora-trabalhista", label: "Simular as verbas da rescisão" },
    ],
  },
  previdenciario: {
    evento: "whatsapp_click_prev",
    links: [
      { href: "/prev/auxilio-doenca", label: "O INSS negou ou cortou o auxílio-doença" },
      { href: "/prev/bpc-loas", label: "O INSS negou o BPC/LOAS" },
      { href: "/prev/aposentadorias", label: "Quero me aposentar" },
    ],
  },
};
