/**
 * Conta da aposentadoria do INSS pela regra da Emenda Constitucional 103/2019, separada da tela para poder ser
 * testada (scripts/testa-calculo-aposentadoria.ts). Usada pela calculadora de aposentadoria e, para a aposentadoria
 * por incapacidade, pela de pensão por morte. Conferido no Planalto em 29/12/2026 (item 148 do SEO-LOOP):
 * - Emenda Constitucional 103/2019, art. 26, caput: média de todos os salários de contribuição desde julho de 1994
 *   (não só os maiores); § 1º: a média é limitada ao teto do INSS antes do percentual; § 2º: 60% da média mais
 *   2 pontos percentuais por ano de contribuição acima de 20 anos; § 5º: para as mulheres, acima de 15 anos;
 *   § 3º, II: 100% da média na aposentadoria por incapacidade que decorre de acidente do trabalho ou de doença
 *   profissional ou do trabalho.
 * - Lei 8.213/1991, art. 33: nenhum benefício fica abaixo do salário mínimo nem acima do teto. O percentual pode
 *   passar de 100%; quem limita é o teto.
 * - Idade e tempo da regra geral: art. 18 (já filiado em 13/11/2019: 65 anos o homem, 62 a mulher desde 2023,
 *   com 15 anos de contribuição) e art. 19 (filiado depois: 65 anos e 20 de contribuição o homem, 62 e 15 a mulher).
 */
export interface ValorAposentadoria {
  /** Média usada na conta, já limitada ao teto. */
  media: number;
  /** true quando a média informada passava do teto e foi limitada. */
  mediaLimitada: boolean;
  /** Percentual aplicado sobre a média. */
  percentual: number;
  /** Valor da aposentadoria, entre o piso e o teto. */
  valor: number;
  /** "piso" quando o salário mínimo elevou o valor, "teto" quando o teto o limitou. */
  ajuste: "piso" | "teto" | null;
}

export function valorDaAposentadoria(
  media: number,
  anosDeContribuicao: number,
  sexo: "M" | "F",
  cemPorCento: boolean,
  piso: number,
  teto: number,
): ValorAposentadoria {
  const informada = Math.max(0, media || 0);
  const m = Math.min(informada, teto);
  const limiar = sexo === "F" ? 15 : 20;
  const anos = Math.max(0, Math.floor(anosDeContribuicao || 0));
  const percentual = cemPorCento ? 100 : 60 + 2 * Math.max(0, anos - limiar);
  const bruto = Math.round(m * percentual) / 100;
  return {
    media: m,
    mediaLimitada: informada > teto,
    percentual,
    valor: Math.min(Math.max(bruto, piso), teto),
    ajuste: bruto < piso ? "piso" : bruto > teto ? "teto" : null,
  };
}

export interface RegraGeral {
  idadeMinima: number;
  tempoMinimo: number;
  elegivel: boolean;
}

export function regraGeral(idade: number, anosDeContribuicao: number, sexo: "M" | "F", filiadoAntesDaReforma: boolean): RegraGeral {
  const idadeMinima = sexo === "F" ? 62 : 65;
  const tempoMinimo = sexo === "M" && !filiadoAntesDaReforma ? 20 : 15;
  return { idadeMinima, tempoMinimo, elegivel: idade >= idadeMinima && anosDeContribuicao >= tempoMinimo };
}

