import { createContext, useContext } from "react";

/**
 * As páginas trabalhistas usam o mesmo molde visual das previdenciárias (/prev).
 * Este contexto diz ao cabeçalho, ao rodapé e aos blocos fixos de que área é a página,
 * para trocarem só os textos (nome da área, menu, frases que falam de INSS).
 */
export type AreaKey = "prev" | "trab";

export interface AreaConfig {
  key: AreaKey;
  brand: string;
  brandSub: string;
  homeTo: string;
  homeQuizKey: string;
  nav: { label: string; to: string }[];
  footerText: string;
  footerLinks: { label: string; to: string }[];
  heroBadge: string;
  teamIntro: string;
  teamBio: string;
  lastStat: { num: string; label: string };
  /** Nome do evento enviado ao dataLayer quando o visitante vai para o WhatsApp. */
  conversionEvent: string;
}

export const AREAS: Record<AreaKey, AreaConfig> = {
  prev: {
    key: "prev",
    brand: "Riccio Advocacia",
    brandSub: "INSS · OAB/BA 46.638",
    homeTo: "/prev",
    homeQuizKey: "home",
    nav: [
      { label: "Aposentadorias", to: "/prev/aposentadorias" },
      { label: "Auxílio-Doença", to: "/prev/auxilio-doenca" },
      { label: "BPC/LOAS", to: "/prev/bpc-loas" },
      { label: "Maternidade", to: "/prev/salario-maternidade" },
      { label: "Trabalhista", to: "/advogado-trabalhista-online" },
      { label: "Contato", to: "/prev/contato" },
    ],
    footerText:
      "Assessoria jurídica em direito previdenciário. Análise técnica do seu CNIS e estratégia personalizada para cada caso.",
    footerLinks: [
      { label: "Aposentadorias", to: "/prev/aposentadorias" },
      { label: "Auxílio-Doença", to: "/prev/auxilio-doenca" },
      { label: "Aposentadoria por Invalidez", to: "/prev/invalidez" },
      { label: "BPC / LOAS", to: "/prev/bpc-loas" },
    ],
    heroBadge: "Atuação em INSS",
    teamIntro:
      "A análise do seu caso, os pedidos ao INSS e as ações na Justiça são conduzidos pelo Dr. Gilberto Riccio.",
    teamBio:
      "Atua em aposentadorias, auxílio-doença, BPC/LOAS, pensão por morte, revisões e benefícios negados pelo INSS, com atendimento online na Bahia.",
    lastStat: { num: "CNIS", label: "Análise do histórico no INSS" },
    conversionEvent: "whatsapp_click_prev",
  },
  trab: {
    key: "trab",
    brand: "Riccio Advocacia",
    brandSub: "Trabalhista · OAB/BA 46.638",
    homeTo: "/trabalhista/demissao-verbas-rescisorias",
    homeQuizKey: "trab-verbas",
    nav: [
      { label: "Demissão e verbas", to: "/trabalhista/demissao-verbas-rescisorias" },
      { label: "Sem carteira assinada", to: "/trabalhista/sem-carteira-assinada" },
      { label: "Guia trabalhista", to: "/guia/trabalhista" },
      { label: "INSS", to: "/prev" },
    ],
    footerText:
      "Assessoria jurídica para o trabalhador. Conferência da rescisão, do FGTS e dos documentos antes de qualquer decisão.",
    footerLinks: [
      { label: "Demissão e verbas rescisórias", to: "/trabalhista/demissao-verbas-rescisorias" },
      { label: "Trabalho sem carteira assinada", to: "/trabalhista/sem-carteira-assinada" },
      { label: "Guia de direitos trabalhistas", to: "/guia/trabalhista" },
    ],
    heroBadge: "Atuação trabalhista",
    teamIntro:
      "A análise do seu caso, a conferência dos valores e a ação na Justiça do Trabalho são conduzidas pelo Dr. Gilberto Riccio.",
    teamBio:
      "Atua na defesa do trabalhador em demissão, verbas rescisórias, vínculo sem carteira assinada, FGTS e horas extras, com atendimento online na Bahia.",
    lastStat: { num: "TRCT", label: "Conferência da rescisão e do FGTS" },
    conversionEvent: "whatsapp_click_trab",
  },
};

const PrevAreaContext = createContext<AreaConfig>(AREAS.prev);

export const PrevAreaProvider = PrevAreaContext.Provider;

export function useArea(): AreaConfig {
  return useContext(PrevAreaContext);
}
