// Teste da conta das horas extras (src/lib/calculo-horas-extras.ts), sem instalar nada.
// Uso: npx tsx scripts/testa-calculo-horas-extras.ts   Item 150 do SEO-LOOP, 29/12/2026.
import { calcularHorasExtras, type EntradaHorasExtras } from "../src/lib/calculo-horas-extras";

let falhas = 0;
function confere(nome: string, obtido: unknown, esperado: unknown) {
  const ok = JSON.stringify(obtido) === JSON.stringify(esperado);
  if (!ok) falhas++;
  console.log(`${ok ? "ok   " : "FALHA"} ${nome}: ${JSON.stringify(obtido)}${ok ? "" : ` (esperado ${JSON.stringify(esperado)})`}`);
}

const base: EntradaHorasExtras = { salario: 3000, jornadaSemanal: 44, horasPorSemana: 5, meses: 24, horasFeriado: 0, noturno: false };

// 1. R$ 3.000, 44 h (salário ÷ 220), 5 h por semana, 24 meses: 519,6 horas a R$ 20,45 (hora de R$ 13,64 mais 50%).
let r = calcularHorasExtras(base);
confere("24 meses: horas e divisor", [Math.round(r.horas * 10) / 10, r.divisor], [519.6, 220]);
confere("24 meses: valores", [r.horasExtras, r.reflexoDSR, r.reflexoFerias, r.reflexo13, r.fgts, r.total], [10628.18, 1771.36, 1180.91, 885.68, 1062.82, 15528.95]);

// 2. 80 meses informados: a conta usa os últimos 60 (Constituição, art. 7º, XXIX).
r = calcularHorasExtras({ ...base, meses: 80 });
confere("80 meses: limite de 60", [r.mesesInformados, r.mesesConsiderados, Math.round(r.horas)], [80, 60, 1299]);
confere("80 meses: valores", [r.horasExtras, r.reflexoDSR, r.reflexoFerias, r.reflexo13, r.fgts, r.total], [26570.45, 4428.41, 2952.27, 2214.2, 2657.05, 38822.38]);

// 3. Jornada de 42 h desde 16/12/2026: salário ÷ 210.
r = calcularHorasExtras({ ...base, jornadaSemanal: 42 });
confere("42 horas: divisor 210", [r.divisor, Math.round(r.valorHoraExtra * 100) / 100], [210, 21.43]);

// 4. Noturno: 20% sobre as horas extras, e os reflexos contam esse valor.
r = calcularHorasExtras({ ...base, noturno: true });
confere("noturno", [r.adicionalNoturno, r.reflexo13], [2125.64, 1062.82]);

// 5. 16 horas em feriado: R$ 13,64 x 2 por hora, e entram no FGTS.
r = calcularHorasExtras({ ...base, horasFeriado: 16 });
confere("feriados", [r.feriados, r.fgts], [436.36, 1097.73]);

// 6. Sem salário ou sem meses, tudo zero.
confere("zero", calcularHorasExtras({ ...base, meses: 0 }).total, 0);

console.log(falhas ? `${falhas} falha(s)` : "Tudo certo");
process.exit(falhas ? 1 : 0);
