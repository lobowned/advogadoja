/**
 * Conta do auxílio-doença (auxílio por incapacidade temporária) do INSS, separada da tela para poder ser testada
 * (scripts/testa-calculo-auxilio-doenca.ts). Conferido no Planalto em 29/12/2026 (itens 146 e 146b do SEO-LOOP):
 * - Emenda Constitucional 103/2019, art. 26, caput e § 1º: média de todos os salários de contribuição desde julho
 *   de 1994, limitada ao teto do INSS;
 * - Lei 8.213/1991, art. 61: o auxílio é 91% dessa média; art. 29, § 10: não pode passar da média dos últimos
 *   12 salários de contribuição; art. 33: não fica abaixo do salário mínimo nem acima do teto;
 * - Lei 8.213/1991, art. 25, I: carência de 12 contribuições; art. 26, II, e art. 151: sem carência em acidente
 *   de qualquer natureza, doença profissional ou do trabalho e nas doenças graves da lista, surgidas depois da
 *   filiação ao INSS.
 */
export interface AuxilioDoenca {
  /** Média usada na conta, já limitada ao teto. */
  media: number;
  /** true quando a média informada passava do teto e foi limitada. */
  mediaLimitada: boolean;
  /** 91% da média. */
  valor91: number;
  /** Média dos últimos 12 salários, quando informada. */
  limite12: number | null;
  /** true quando a média dos últimos 12 baixou o valor. */
  limitadoPelos12: boolean;
  /** Valor entre o piso e o teto, antes da carência. */
  valor: number;
  /** "piso" quando o salário mínimo elevou o valor, "teto" quando o teto o limitou. */
  ajuste: "piso" | "teto" | null;
  /** true quando a carência está cumprida ou dispensada. */
  carenciaOk: boolean;
  /** Valor final: 0 quando falta carência. */
  valorFinal: number;
}

export function calcularAuxilioDoenca(
  media: number,
  mediaDosUltimos12: number | null,
  mesesDeContribuicao: number,
  dispensaCarencia: boolean,
  piso: number,
  teto: number,
): AuxilioDoenca {
  const informada = Math.max(0, media || 0);
  const m = Math.min(informada, teto);
  const valor91 = Math.round(m * 91) / 100;
  const limite12 = mediaDosUltimos12 && mediaDosUltimos12 > 0 ? mediaDosUltimos12 : null;
  const limitadoPelos12 = limite12 !== null && limite12 < valor91;
  const bruto = limitadoPelos12 ? (limite12 as number) : valor91;
  const valor = Math.min(Math.max(bruto, piso), teto);
  const carenciaOk = dispensaCarencia || Math.floor(mesesDeContribuicao || 0) >= 12;
  return {
    media: m,
    mediaLimitada: informada > teto,
    valor91,
    limite12,
    limitadoPelos12,
    valor,
    ajuste: bruto < piso ? "piso" : bruto > teto ? "teto" : null,
    carenciaOk,
    valorFinal: carenciaOk ? valor : 0,
  };
}
