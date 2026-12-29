/**
 * Conta da rescisão trabalhista, separada da tela para poder ser testada (scripts/testa-calculo-rescisao.ts).
 * Conferida no Planalto em 29/12/2026, sem o texto riscado (item 149 do SEO-LOOP):
 * - CLT, art. 487, § 1º, e Lei 12.506/2011: aviso prévio de 30 dias mais 3 por ano completo, até 90;
 * - aviso indenizado na demissão sem justa causa conta como tempo de serviço e soma 1/12 de 13º e de férias
 *   por mês projetado, com 15 dias ou mais valendo mês (CLT, art. 487, § 1º; Súmula 371 do TST; Lei 4.090/1962,
 *   art. 1º, § 2º); a multa do FGTS não muda (OJ 42, II, da SDI-1 do TST). Item 149b;
 * - CLT, art. 484-A: no acordo, metade do aviso indenizado e da multa do FGTS, e saque de até 80% do FGTS;
 * - Lei 4.090/1962: 13º de 1/12 por mês trabalhado no ano da saída; sem 13º proporcional na justa causa;
 * - CLT, arts. 134, 137 e 146: férias vencidas pagas na saída, em dobro só depois dos 12 meses que a empresa
 *   tem para conceder; proporcionais com 1/3 em toda saída, menos na justa causa, mesmo antes de 12 meses
 *   (art. 147 e Súmulas 171, 261 e 328 do TST, conferidas em jurisprudencia.tst.jus.br em 29/12/2026);
 * - Lei 8.036/1990, art. 18: multa de 40% sobre os depósitos (20% no acordo);
 * - CLT, art. 477, §§ 6º e 8º: pagamento em 10 dias; a multa de um salário só existe se a empresa atrasar,
 *   por isso fica fora do total;
 * - Constituição, art. 7º, XXIX: horas extras cobradas só dos últimos 5 anos (60 meses).
 */
export type TipoRescisao = "sem-justa-causa" | "pedido-demissao" | "acordo" | "justa-causa" | "termino-contrato";
export type FeriasVencidas = "nao" | "simples" | "dobro";

export interface EntradaRescisao {
  salario: number;
  /** Tempo de serviço total, em meses. */
  meses: number;
  tipo: TipoRescisao;
  avisoIndenizado: boolean;
  /** Mês da saída, de 1 (janeiro) a 12 (dezembro). */
  mesSaida: number;
  feriasVencidas: FeriasVencidas;
  /** 13º do ano da saída ainda não pago. */
  decimoTerceiro: boolean;
  horasExtrasMes: number;
  /** Divisor da hora: 220 para 44 horas semanais. */
  divisor?: number;
}

export interface Rescisao {
  saldoSalario: number;
  diasAviso: number;
  aviso: number;
  mesesDecimo: number;
  decimo: number;
  mesesFerias: number;
  feriasProporcionais: number;
  feriasVencidas: number;
  /** Meses a mais de 13º e de férias pela projeção do aviso indenizado (só na demissão sem justa causa). */
  mesesProjecao: number;
  /** Valor desses meses: 1/12 de 13º (se marcado) e 1/12 de férias com 1/3, por mês. */
  projecao: number;
  /** FGTS que pode ser sacado (estimativa dos depósitos): 80% no acordo; 0 sem saque (pedido de demissão e justa causa). */
  fgts: number;
  multaFgts: number;
  mesesHorasExtras: number;
  horasExtras: number;
  /** Multa do art. 477, § 8º: só se a empresa atrasar; não entra no total. */
  multa477: number;
  total: number;
}

const centavos = (v: number) => Math.round(v * 100) / 100;

export function calcularRescisao(e: EntradaRescisao): Rescisao {
  const salario = Math.max(0, e.salario || 0);
  const meses = Math.max(0, Math.floor(e.meses || 0));
  const justaCausa = e.tipo === "justa-causa";
  const demitidoPelaEmpresa = e.tipo === "sem-justa-causa" || e.tipo === "acordo";

  const saldoSalario = centavos((salario / 30) * 15);

  const diasAviso = e.avisoIndenizado && demitidoPelaEmpresa ? Math.min(90, 30 + 3 * Math.floor(meses / 12)) : 0;
  const aviso = centavos((salario / 30) * diasAviso * (e.tipo === "acordo" ? 0.5 : 1));

  const mes = Math.min(12, Math.max(1, Math.floor(e.mesSaida || 12)));
  const mesesDecimo = e.decimoTerceiro && !justaCausa ? Math.min(mes, meses) : 0;
  const decimo = centavos((salario / 12) * mesesDecimo);

  const mesesFerias = justaCausa ? 0 : meses % 12;
  const feriasProporcionais = centavos(((salario / 12) * mesesFerias * 4) / 3);
  const feriasVencidas = centavos(e.feriasVencidas === "nao" ? 0 : ((salario * 4) / 3) * (e.feriasVencidas === "dobro" ? 2 : 1));

  // O saldo supõe saída no dia 15: os primeiros 15 dias do aviso completam o mês da saída, que já está na conta.
  // O que sobra vira meses, e a fração de 15 dias ou mais conta como mês inteiro.
  const resto = e.tipo === "sem-justa-causa" ? diasAviso - 15 : 0;
  const mesesProjecao = resto > 0 ? Math.floor(resto / 30) + (resto % 30 >= 15 ? 1 : 0) : 0;
  const projecao = centavos((salario / 12) * mesesProjecao * ((e.decimoTerceiro ? 1 : 0) + 4 / 3));

  const depositos = salario * 0.08 * meses;
  const fgts = e.tipo === "pedido-demissao" || justaCausa ? 0 : centavos(depositos * (e.tipo === "acordo" ? 0.8 : 1));
  const multaFgts = centavos(e.tipo === "sem-justa-causa" ? depositos * 0.4 : e.tipo === "acordo" ? depositos * 0.2 : 0);

  const mesesHorasExtras = Math.min(meses, 60);
  const horasExtras = centavos((salario / (e.divisor || 220)) * 1.5 * Math.max(0, e.horasExtrasMes || 0) * mesesHorasExtras);

  const total = centavos(saldoSalario + aviso + decimo + feriasProporcionais + feriasVencidas + projecao + fgts + multaFgts + horasExtras);
  return {
    saldoSalario, diasAviso, aviso, mesesDecimo, decimo, mesesFerias, feriasProporcionais, feriasVencidas, mesesProjecao, projecao,
    fgts, multaFgts, mesesHorasExtras, horasExtras, multa477: centavos(salario), total,
  };
}
