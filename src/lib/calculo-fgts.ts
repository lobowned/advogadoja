/**
 * Conta do FGTS na saída do emprego, separada da tela para poder ser testada (scripts/testa-calculo-fgts.ts).
 * Item 151 do SEO-LOOP, conferida no Planalto em 29/12/2026 (Lei 8.036/1990, sem o texto riscado):
 * - art. 18, §§ 1º e 2º, e CLT, art. 484-A: multa de 40% na demissão sem justa causa; metade no acordo, com
 *   saque de até 80% do saldo;
 * - art. 20-A, § 2º, II: quem optou pelo saque-aniversário não saca o saldo na demissão sem justa causa nem no
 *   acordo (incisos I e I-A do art. 20 ficam de fora);
 * - art. 20-D, § 7º: na demissão sem justa causa, quem está no saque-aniversário saca a multa. A lei não fala do
 *   acordo, mas as perguntas frequentes do FGTS (fgts.gov.br, da Caixa, conferidas em 29/12/2026) dizem que a mesma
 *   regra vale no acordo, com a multa de 20%;
 * - art. 20, XX, art. 20-D e Anexo: parcela anual do saque-aniversário, no mês do aniversário, pela tabela abaixo.
 */
export type SaidaFGTS = "sem_justa_causa" | "acordo" | "pedido" | "justa_causa";

/** Anexo da Lei 8.036/1990 (incluído pela Lei 13.932/2019). */
export const FAIXAS_SAQUE_ANIVERSARIO = [
  { ate: 500, aliquota: 0.5, adicional: 0 },
  { ate: 1000, aliquota: 0.4, adicional: 50 },
  { ate: 5000, aliquota: 0.3, adicional: 150 },
  { ate: 10000, aliquota: 0.2, adicional: 650 },
  { ate: 15000, aliquota: 0.15, adicional: 1150 },
  { ate: 20000, aliquota: 0.1, adicional: 1900 },
  { ate: Infinity, aliquota: 0.05, adicional: 2900 },
];

const centavos = (v: number) => Math.round(v * 100) / 100;

export function parcelaSaqueAniversario(saldo: number): number {
  if (!(saldo > 0)) return 0;
  const faixa = FAIXAS_SAQUE_ANIVERSARIO.find((f) => saldo <= f.ate)!;
  return centavos(saldo * faixa.aliquota + faixa.adicional);
}

export interface SaidaCalculada {
  /** Estimativa: 8% do salário por mês, sem juros e correção. */
  saldo: number;
  multa: number;
  /** O que pode ser sacado na rescisão. */
  saque: number;
  liberado: "saldo-e-multa" | "80-e-multa" | "so-multa" | "nada";
  /** Parcela anual do saque-aniversário (no mês do aniversário, não na rescisão); 0 no saque-rescisão. */
  parcelaAnual: number;
}

export function calcularSaidaFGTS(salario: number, meses: number, saida: SaidaFGTS, saqueAniversario: boolean): SaidaCalculada {
  const saldo = centavos(Math.max(0, salario || 0) * 0.08 * Math.max(0, Math.floor(meses || 0)));
  const multa = centavos(saldo * (saida === "sem_justa_causa" ? 0.4 : saida === "acordo" ? 0.2 : 0));
  let saque = 0;
  let liberado: SaidaCalculada["liberado"] = "nada";
  if (saida === "sem_justa_causa" || saida === "acordo") {
    if (!saqueAniversario) {
      saque = centavos(saldo * (saida === "acordo" ? 0.8 : 1) + multa);
      liberado = saida === "acordo" ? "80-e-multa" : "saldo-e-multa";
    } else {
      saque = multa;
      liberado = "so-multa";
    }
  }
  return { saldo, multa, saque, liberado, parcelaAnual: saqueAniversario ? parcelaSaqueAniversario(saldo) : 0 };
}
