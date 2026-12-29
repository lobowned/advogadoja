/**
 * Conta das horas extras, separada da tela para poder ser testada (scripts/testa-calculo-horas-extras.ts).
 * Item 150 do SEO-LOOP, 29/12/2026. Regras conferidas no Planalto:
 * - CLT, art. 59, § 1º: adicional de pelo menos 50%;
 * - Decreto 13.173/2026, art. 5º: divisor 220 (44 h semanais), 210 (42 h) ou 200 (40 h) (item 46);
 * - Lei 605/1949, arts. 7º e 9º, e Súmula 146 do TST (conferida em jurisprudencia.tst.jus.br): horas extras
 *   habituais entram no descanso semanal; domingo ou feriado trabalhado sem folga no lugar é pago em dobro;
 * - CLT, art. 73: adicional noturno de 20%;
 * - Lei 4.090/1962, art. 1º, § 1º, e CLT, art. 142, § 5º: reflexos no 13º e nas férias com 1/3;
 * - Lei 8.036/1990, art. 15: FGTS de 8% sobre a remuneração, inclusive o 13º;
 * - Constituição, art. 7º, XXIX: só os últimos 5 anos (60 meses) podem ser cobrados.
 */
export interface EntradaHorasExtras {
  salario: number;
  /** Jornada semanal da época das horas extras: 44, 42 ou 40. */
  jornadaSemanal: number;
  horasPorSemana: number;
  /** Meses com horas extras, como a pessoa informou (a conta usa no máximo 60). */
  meses: number;
  /** Horas em domingos ou feriados sem folga no lugar, no período todo. */
  horasFeriado: number;
  noturno: boolean;
}

export interface HorasExtras {
  divisor: number;
  valorHora: number;
  mesesInformados: number;
  mesesConsiderados: number;
  horas: number;
  valorHoraExtra: number;
  horasExtras: number;
  adicionalNoturno: number;
  valorHoraFeriado: number;
  feriados: number;
  reflexoDSR: number;
  reflexoFerias: number;
  reflexo13: number;
  fgts: number;
  total: number;
}

const SEMANAS_POR_MES = 4.33;
const centavos = (v: number) => Math.round(v * 100) / 100;

export function calcularHorasExtras(e: EntradaHorasExtras): HorasExtras {
  const salario = Math.max(0, e.salario || 0);
  const divisor = (e.jornadaSemanal || 44) * 5;
  const valorHora = salario / divisor;

  const mesesInformados = Math.max(0, Math.floor(e.meses || 0));
  const mesesConsiderados = Math.min(mesesInformados, 60);
  const horas = Math.max(0, e.horasPorSemana || 0) * SEMANAS_POR_MES * mesesConsiderados;
  const valorHoraExtra = valorHora * 1.5;
  const horasExtras = horas * valorHoraExtra;
  // Suposição: todas as horas extras foram à noite; os 20% entram sobre a hora extra.
  const adicionalNoturno = e.noturno ? horasExtras * 0.2 : 0;

  const valorHoraFeriado = valorHora * 2;
  const feriados = Math.max(0, e.horasFeriado || 0) * valorHoraFeriado;

  // Reflexos sobre as horas extras com o adicional noturno. Descanso semanal: suposição de 1 dia para 6 de trabalho.
  const base = horasExtras + adicionalNoturno;
  const reflexoDSR = base / 6;
  const reflexoFerias = (base / 12) * (4 / 3);
  const reflexo13 = base / 12;
  // FGTS sobre horas extras, domingos e feriados, descanso semanal e 13º. As férias ficam fora (conta conservadora).
  const fgts = 0.08 * (base + feriados + reflexoDSR + reflexo13);

  const r = {
    horasExtras: centavos(horasExtras), adicionalNoturno: centavos(adicionalNoturno), feriados: centavos(feriados),
    reflexoDSR: centavos(reflexoDSR), reflexoFerias: centavos(reflexoFerias), reflexo13: centavos(reflexo13),
    fgts: centavos(fgts),
  };
  const total = centavos(r.horasExtras + r.adicionalNoturno + r.feriados + r.reflexoDSR + r.reflexoFerias + r.reflexo13 + r.fgts);
  return {
    divisor, valorHora, mesesInformados, mesesConsiderados, horas, valorHoraExtra, valorHoraFeriado, ...r, total,
  };
}
