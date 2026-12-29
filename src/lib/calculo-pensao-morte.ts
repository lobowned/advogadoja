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
 * Conferido no Planalto em 29/12/2026 (item 145 do SEO-LOOP), Emenda Constitucional 103/2019, art. 26:
 * média de todos os salários de contribuição desde julho de 1994, limitada ao teto (caput e § 1º); 60% da média
 * mais 2 pontos percentuais por ano de contribuição acima de 20 anos (§ 2º, III), ou acima de 15 anos para as
 * mulheres (§ 5º); 100% da média quando decorre de acidente do trabalho, doença profissional ou doença do
 * trabalho (§ 3º, II). O percentual pode passar de 100%: quem limita é o teto (Lei 8.213/1991, art. 33).
 */
export interface AposentadoriaHipotetica {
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

export function aposentadoriaPorIncapacidade(
  media: number,
  anosDeContribuicao: number,
  sexo: "M" | "F",
  acidenteDoTrabalho: boolean,
  piso: number,
  teto: number,
): AposentadoriaHipotetica {
  const informada = Math.max(0, media || 0);
  const m = Math.min(informada, teto);
  const limiar = sexo === "F" ? 15 : 20;
  const anos = Math.max(0, Math.floor(anosDeContribuicao || 0));
  const percentual = acidenteDoTrabalho ? 100 : 60 + 2 * Math.max(0, anos - limiar);
  const bruto = Math.round(m * percentual) / 100;
  return {
    media: m,
    mediaLimitada: informada > teto,
    percentual,
    valor: Math.min(Math.max(bruto, piso), teto),
    ajuste: bruto < piso ? "piso" : bruto > teto ? "teto" : null,
  };
}
