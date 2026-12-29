/**
 * Texto da página /advogado-bahia, lido pela página (src/pages/AdvogadoBahia.tsx) e pelo gerador do HTML
 * pronto (scripts/vite-plugin-static-seo.ts), para os dois mostrarem o mesmo (item 159, 29/12/2026).
 * Até aqui o HTML pronto listava 6 áreas e a descrição falava em consumidor, enquanto a página mostra
 * só trabalho e INSS.
 */

export const BAHIA_TITULO = "Advogado Online na Bahia | Salvador, Feira de Santana e Mais | Riccio";

export const BAHIA_DESCRICAO =
  "Advogado online na Bahia: Salvador, Feira de Santana, Vitória da Conquista e todas as cidades baianas. Trabalhista e INSS. Atendimento online pelo WhatsApp.";

export const BAHIA_INTRO =
  "Atendimento online para Salvador, Feira de Santana, Vitória da Conquista e qualquer cidade baiana, com o Dr. Gilberto Riccio (OAB/BA 46.638).";

export const BAHIA_CIDADES = {
  titulo: "Atendimento online em toda a Bahia",
  texto:
    "Escolha a sua cidade para ver onde o caso tramita e as áreas atendidas. Se a sua cidade não está na lista, o atendimento é o mesmo: online, pelo WhatsApp.",
};

export interface AreaDaBahia {
  /** Também forma o endereço: /advogado-<id>. */
  id: "trabalhista" | "previdenciario";
  name: string;
  text: string;
}

export const BAHIA_AREAS: { titulo: string; texto: string; areas: AreaDaBahia[] } = {
  titulo: "Áreas de Atuação na Bahia",
  texto: "O escritório atende direito do trabalho e INSS, online, para qualquer cidade da Bahia.",
  areas: [
    { id: "trabalhista", name: "Trabalhista", text: "Rescisão, horas extras, FGTS, vínculo sem carteira e acidente de trabalho." },
    { id: "previdenciario", name: "Previdenciário", text: "Aposentadoria, auxílio-doença, BPC/LOAS, pensão por morte e revisão." },
  ],
};

export interface InfoDaBahia {
  id: "inss" | "tjba" | "trt5" | "defensoria";
  titulo: string;
  nome?: string;
  site: { href: string; texto: string };
  nota?: string;
}

export const BAHIA_INFO: { titulo: string; itens: InfoDaBahia[] } = {
  titulo: "Informações Úteis - Bahia",
  itens: [
    {
      id: "inss",
      titulo: "INSS",
      site: { href: "https://meu.inss.gov.br", texto: "meu.inss.gov.br" },
      nota: "Pedidos, perícia e extrato de contribuições pelo Meu INSS ou pela Central 135.",
    },
    {
      id: "tjba",
      titulo: "TJBA",
      nome: "Tribunal de Justiça da Bahia",
      site: { href: "https://www.tjba.jus.br", texto: "tjba.jus.br" },
      nota: "Juizados Especiais em todas as comarcas",
    },
    {
      id: "trt5",
      titulo: "TRT-5",
      nome: "Tribunal Regional do Trabalho da 5ª Região",
      site: { href: "https://www.trt5.jus.br", texto: "trt5.jus.br" },
    },
    {
      id: "defensoria",
      titulo: "Defensoria Pública",
      site: { href: "https://www.defensoria.ba.def.br", texto: "defensoria.ba.def.br" },
    },
  ],
};

export const BAHIA_PERGUNTAS = {
  titulo: "Perguntas Frequentes - Bahia",
  texto: "Dúvidas comuns sobre questões jurídicas no estado da Bahia.",
};

/** As perguntas da Bahia que a página mostra: as 6 primeiras de trabalho e INSS, na ordem do arquivo. */
export function perguntasDaBahia<T extends { id: string; area?: string }>(faqs: T[]): T[] {
  return faqs.filter((f) => f.id.startsWith("bahia-") && (f.area === "trabalhista" || f.area === "previdenciario")).slice(0, 6);
}

export const BAHIA_FECHO = {
  titulo: "Precisa de Advogado na Bahia?",
  texto:
    "Conte o que aconteceu pelo WhatsApp: a equipe organiza as informações e o advogado responsável analisa o caso. Segunda a sexta, das 8h às 18h.",
};
