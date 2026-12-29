/**
 * Conta do adicional de insalubridade ou de periculosidade não pago, separada da tela para poder ser testada
 * (scripts/testa-calculo-adicional.ts). Item 152 do SEO-LOOP, conferida no Planalto em 29/12/2026:
 * - CLT, art. 192: insalubridade de 10%, 20% ou 40% do salário mínimo, nos graus mínimo, médio e máximo;
 * - CLT, art. 193, § 1º: periculosidade de 30% do salário, sem gratificações, prêmios e participação nos lucros;
 *   § 2º: os dois não se somam, o empregado escolhe um;
 * - CLT, art. 142, § 5º: o adicional entra na remuneração das férias (mais 1/3, Constituição, art. 7º, XVII);
 * - Lei 4.090/1962, art. 1º, § 1º: entra no 13º (1/12 por mês);
 * - Lei 8.036/1990, art. 15: FGTS de 8% sobre o adicional e o 13º; sobre as férias fica de fora, por cautela
 *   (férias indenizadas não têm FGTS);
 * - Constituição, art. 7º, XXIX: só os últimos 5 anos (60 meses) podem ser cobrados.
 * Não entram: descanso semanal (o adicional mensal já o remunera), aviso prévio e multa de 40% do FGTS, que dependem
 * de como foi a saída.
 */
export type TipoAdicional = "insalubridade" | "periculosidade";
export type GrauInsalubridade = "minimo" | "medio" | "maximo";

export const PERCENTUAL_INSALUBRIDADE: Record<GrauInsalubridade, number> = { minimo: 0.1, medio: 0.2, maximo: 0.4 };

const centavos = (v: number) => Math.round(v * 100) / 100;

export interface EntradaAdicional {
  tipo: TipoAdicional;
  grau?: GrauInsalubridade;
  salario: number;
  salarioMinimo: number;
  /** Meses sem o adicional; vazio ou zero conta 1 mês; acima de 60 conta 60. */
  meses: number;
}

export interface AdicionalCalculado {
  percentual: number;
  base: number;
  mensal: number;
  meses: number;
  atrasado: number;
  reflexoFerias: number;
  reflexo13: number;
  fgts: number;
  total: number;
}

export function calcularAdicional(e: EntradaAdicional): AdicionalCalculado {
  const periculosidade = e.tipo === "periculosidade";
  const percentual = periculosidade ? 0.3 : PERCENTUAL_INSALUBRIDADE[e.grau ?? "minimo"];
  const base = periculosidade ? Math.max(0, e.salario || 0) : e.salarioMinimo;
  const mensal = centavos(base * percentual);
  const meses = Math.min(60, Math.max(1, Math.floor(e.meses || 0)));
  const atrasado = centavos(mensal * meses);
  const reflexoFerias = centavos((mensal * meses / 12) * 4 / 3);
  const reflexo13 = centavos(mensal * meses / 12);
  const fgts = centavos((atrasado + reflexo13) * 0.08);
  return {
    percentual,
    base,
    mensal,
    meses,
    atrasado,
    reflexoFerias,
    reflexo13,
    fgts,
    total: centavos(atrasado + reflexoFerias + reflexo13 + fgts),
  };
}
