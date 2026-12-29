// Teste da conta da rescisão (src/lib/calculo-rescisao.ts), sem instalar nada.
// Uso: npx tsx scripts/testa-calculo-rescisao.ts   Item 149 do SEO-LOOP, 29/12/2026.
import { calcularRescisao, type EntradaRescisao } from "../src/lib/calculo-rescisao";

let falhas = 0;
function confere(nome: string, obtido: unknown, esperado: unknown) {
  const ok = JSON.stringify(obtido) === JSON.stringify(esperado);
  if (!ok) falhas++;
  console.log(`${ok ? "ok   " : "FALHA"} ${nome}: ${JSON.stringify(obtido)}${ok ? "" : ` (esperado ${JSON.stringify(esperado)})`}`);
}

const base: EntradaRescisao = {
  salario: 3000, meses: 30, tipo: "sem-justa-causa", avisoIndenizado: true, mesSaida: 6,
  feriasVencidas: "nao", decimoTerceiro: true, horasExtrasMes: 0,
};

// 1. Sem justa causa, 30 meses, saída em junho: aviso de 36 dias (Lei 12.506/2011), 13º 6/12, férias 6/12 + 1/3,
//    FGTS de 30 meses e multa de 40%.
let r = calcularRescisao(base);
confere("sem justa causa: itens", [r.saldoSalario, r.diasAviso, r.aviso, r.mesesDecimo, r.decimo, r.mesesFerias, r.feriasProporcionais, r.fgts, r.multaFgts], [1500, 36, 3600, 6, 1500, 6, 2000, 7200, 2880]);
// Projeção do aviso de 36 dias: 15 completam o mês da saída, sobram 21 (15 ou mais = 1 mês): 250 de 13º + 333,33 de férias.
confere("sem justa causa: projeção do aviso", [r.mesesProjecao, r.projecao], [1, 583.33]);
confere("sem justa causa: total sem a multa do 477", [r.total, r.multa477], [19263.33, 3000]);

// 2. Acordo (CLT, art. 484-A): metade do aviso, multa de 20% e saque de 80% do FGTS.
r = calcularRescisao({ ...base, tipo: "acordo" });
confere("acordo (sem projeção)", [r.aviso, r.fgts, r.multaFgts, r.mesesProjecao, r.total], [1800, 5760, 1440, 0, 14000]);

// 3. Justa causa: só saldo e férias vencidas (CLT, art. 146).
r = calcularRescisao({ ...base, tipo: "justa-causa", feriasVencidas: "simples" });
confere("justa causa", [r.saldoSalario, r.aviso, r.decimo, r.feriasProporcionais, r.feriasVencidas, r.fgts, r.multaFgts, r.total], [1500, 0, 0, 0, 4000, 0, 0, 5500]);

// 4. Pedido de demissão com 8 meses, saída em agosto: 13º 8/12 e férias 8/12 + 1/3; sem aviso, sem FGTS na soma.
r = calcularRescisao({ ...base, tipo: "pedido-demissao", meses: 8, mesSaida: 8, avisoIndenizado: false });
confere("pedido de demissão", [r.decimo, r.feriasProporcionais, r.fgts, r.multaFgts, r.total], [2000, 2666.67, 0, 0, 6166.67]);

// 5. 13º pelo ano da saída, não pelo aniversário do contrato (Lei 4.090/1962).
r = calcularRescisao({ ...base, meses: 3, mesSaida: 10 });
confere("13º limitado ao tempo de contrato", r.mesesDecimo, 3);
r = calcularRescisao({ ...base, meses: 40, mesSaida: 2 });
confere("13º de quem sai em fevereiro", [r.mesesDecimo, r.mesesFerias], [2, 4]);

// 6. Férias vencidas em dobro só depois do prazo (CLT, arts. 134 e 137).
r = calcularRescisao({ ...base, feriasVencidas: "dobro" });
confere("férias vencidas em dobro", r.feriasVencidas, 8000);

// 7. Período completo (24 meses): férias proporcionais zeradas; o período completo é férias vencidas.
r = calcularRescisao({ ...base, meses: 24 });
confere("24 meses: proporcionais 0", [r.mesesFerias, r.feriasProporcionais], [0, 0]);

// 8. Aviso prévio: máximo de 90 dias (Lei 12.506/2011).
r = calcularRescisao({ ...base, meses: 300 });
confere("aviso máximo", r.diasAviso, 90);

// 9. Horas extras só dos últimos 60 meses (Constituição, art. 7º, XXIX).
r = calcularRescisao({ ...base, meses: 80, horasExtrasMes: 10 });
confere("horas extras limitadas a 60 meses", [r.mesesHorasExtras, r.horasExtras], [60, 12272.73]);

// 10. Projeção do aviso pelos dias (sobra depois dos 15 dias que completam o mês da saída).
const proj = (meses: number) => calcularRescisao({ ...base, meses }).mesesProjecao;
confere("projeção: 30, 45, 60 e 90 dias de aviso", [proj(8), proj(60), proj(120), proj(300)], [1, 1, 2, 3]);
confere("projeção: aviso trabalhado não projeta", calcularRescisao({ ...base, avisoIndenizado: false }).mesesProjecao, 0);
r = calcularRescisao({ ...base, decimoTerceiro: false });
confere("projeção sem o 13º marcado: só férias", r.projecao, 333.33);
// A multa do FGTS não conta a projeção (OJ 42, II, da SDI-1 do TST).
confere("multa do FGTS igual com projeção", calcularRescisao(base).multaFgts, 2880);

console.log(falhas ? `${falhas} falha(s)` : "Tudo certo");
process.exit(falhas ? 1 : 0);
