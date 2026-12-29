import { valorDaAposentadoria, type ValorAposentadoria } from "./calculo-aposentadoria";

/**
 * Conta da pensão por morte do INSS, separada da tela para poder ser testada (scripts/testa-calculo-pensao.ts).
 * Quando o falecido não era aposentado, a base vem de aposentadoriaPorIncapacidade (mais abaixo, item 145).
 * Conferido no Planalto em 29/12/2026 (item 144 do SEO-LOOP):
 * - Emenda Constitucional 103/2019, art. 23: cota familiar de 50% mais 10 pontos percentuais por dependente,
 *   até 100% (caput); com dependente inválido ou com deficiência intelectual, mental ou grave, 100% até o teto
 *   do INSS (§ 2º, I). A parte acima do teto (§ 2º, II) só existe para servidor público, porque nenhum
 *   benefício do INSS passa do teto.
 * - Lei 8.213/1991, art. 33: o benefício não fica abaixo do salário mínimo nem acima do teto.
 */
export interface PensaoMorte {
  /** Benefício do falecido usado na conta, já limitado ao teto. */
  base: number;
  /** true quando o valor informado passava do teto e foi limitado. */
  limitadoAoTeto: boolean;
  /** Percentual aplicado sobre a base (cota familiar, ou 100% com dependente inválido). */
  percentual: number;
  /** Pensão antes do piso. */
  valor: number;
  /** Pensão depois do piso do salário mínimo. */
  valorFinal: number;
  /** true quando o piso do salário mínimo elevou o valor. */
  pisoAplicado: boolean;
  /** Valor final dividido entre os dependentes. */
  cotaPorDependente: number;
}

export function calcularPensaoMorte(
  beneficio: number,
  dependentes: number,
  comDependenteInvalido: boolean,
  piso: number,
  teto: number,
): PensaoMorte {
  const n = Math.max(1, Math.floor(dependentes) || 1);
  const informado = Math.max(0, beneficio || 0);
  const base = Math.min(informado, teto);
  const percentual = comDependenteInvalido ? 100 : Math.min(50 + n * 10, 100);
  const valor = Math.round(base * percentual) / 100;
  const valorFinal = Math.max(valor, piso);
  return {
    base,
    limitadoAoTeto: informado > teto,
    percentual,
    valor,
    valorFinal,
    pisoAplicado: valorFinal > valor,
    cotaPorDependente: Math.round((valorFinal / n) * 100) / 100,
  };
}

/**
 * Aposentadoria por incapacidade permanente a que o falecido teria direito na data do óbito. É a base da pensão
 * quando ele ainda não era aposentado (Emenda Constitucional 103/2019, art. 23, caput), em vez do salário.
 * A conta é a mesma da aposentadoria comum (src/lib/calculo-aposentadoria.ts, conferida no Planalto): 60% da média
 * desde julho de 1994 mais 2 pontos por ano acima de 20 anos (homem) ou 15 (mulher), ou 100% da média quando decorre
 * de acidente do trabalho, doença profissional ou doença do trabalho (art. 26, § 3º, II). Item 145 do SEO-LOOP.
 */
export type AposentadoriaHipotetica = ValorAposentadoria;

export function aposentadoriaPorIncapacidade(
  media: number,
  anosDeContribuicao: number,
  sexo: "M" | "F",
  acidenteDoTrabalho: boolean,
  piso: number,
  teto: number,
): AposentadoriaHipotetica {
  return valorDaAposentadoria(media, anosDeContribuicao, sexo, acidenteDoTrabalho, piso, teto);
}
