/** Páginas de anúncio, telas internas e páginas de campanha antigas ficam com o visual de antes: mudar a página de destino mexe nas campanhas. */
const VISUAL_ANTERIOR = [
  /^\/(prev|trabalhista|criminal|riccioadvocacia|admin|questionario|concluido|conversao)(\/|$)/,
  /^\/(selecionar-|liminar-)/,
  /^\/(advogado-trabalhista-online|advogado-cartao-consignado|advogado-problemas-voo|plano-saude-negou|fraude-bancaria|negativacao-indevida|cobranca-indevida)\/?$/,
];

export const usaTemaNovo = (rota: string): boolean => !VISUAL_ANTERIOR.some((r) => r.test(rota));
