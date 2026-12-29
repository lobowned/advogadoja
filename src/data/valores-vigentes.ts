/**
 * Valores oficiais usados pelas calculadoras. ATUALIZAR TODO JANEIRO.
 * Um lugar só: as calculadoras e os textos leem daqui.
 *
 * Conferido em 06/11/2026 nas fontes oficiais:
 * - Salário mínimo 2026: R$ 1.621,00 (Decreto 12.797/2025).
 * - Piso e teto dos benefícios do INSS 2026: R$ 1.621,00 e R$ 8.475,55
 *   (Portaria Interministerial MPS/MF nº 13, de 9/1/2026).
 * - Seguro-desemprego 2026, vigência 11/1/2026 (MTE): até R$ 2.222,17 = 80% da média;
 *   de R$ 2.222,18 a R$ 3.703,99 = R$ 1.777,74 + 50% do que passar de R$ 2.222,17;
 *   acima de R$ 3.703,99 = R$ 2.518,65 (teto).
 *
 * Conferido em 28/12/2026 no Planalto:
 * - Salário mínimo 2027: R$ 1.743,00 a partir de 1º/1/2027 (Decreto 13.219, de 23/12/2026, art. 1º).
 *
 * A troca para 2027 acontece sozinha à 0h de 1º/1/2027 (horário de Brasília), no navegador de quem visita e no build:
 * salário mínimo, piso do INSS (Constituição, art. 201, § 2º) e piso do seguro-desemprego (Lei 7.998/1990, art. 5º, § 2º).
 * O teto do INSS e as faixas do seguro-desemprego de 2027 só saem em janeiro (portaria do MPS/MF e tabela do MTE): até
 * lá ficam os de 2026. Cada texto escreve o ano do valor que cita (ANO_SALARIO_MINIMO, ANO_TETO_INSS, ANO_SEGURO_DESEMPREGO).
 */
const VIRADA_2027 = Date.UTC(2027, 0, 1, 3); // 0h de 1º/1/2027 em Brasília (UTC-3)
const EM_2027 = Date.now() >= VIRADA_2027;

/** Ano do salário mínimo em vigor; o piso do INSS e o do seguro-desemprego acompanham. */
export const ANO_SALARIO_MINIMO = EM_2027 ? 2027 : 2026;
export const SALARIO_MINIMO = EM_2027 ? 1743.0 : 1621.0;

export const PISO_INSS = SALARIO_MINIMO;

/** O teto de 2027 sai em janeiro (Portaria Interministerial MPS/MF). */
export const ANO_TETO_INSS = 2026;
export const TETO_INSS = 8475.55;

/** A tabela de 2027 sai em janeiro (MTE). */
export const ANO_SEGURO_DESEMPREGO = 2026;
export const SEGURO_DESEMPREGO = {
  vigencia: "11/01/2026",
  faixa1Ate: 2222.17,
  faixa2Ate: 3703.99,
  faixa2Base: 1777.74,
  teto: 2518.65,
  piso: SALARIO_MINIMO,
} as const;

export const brl = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
