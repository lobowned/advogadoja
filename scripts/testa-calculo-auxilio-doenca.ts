// Teste da conta do auxílio-doença (src/lib/calculo-auxilio-doenca.ts), sem instalar nada.
// Uso: npx tsx scripts/testa-calculo-auxilio-doenca.ts   Itens 146 e 146b do SEO-LOOP, 29/12/2026.
import { calcularAuxilioDoenca } from "../src/lib/calculo-auxilio-doenca";

const PISO = 1621;
const TETO = 8475.55;
let falhas = 0;

function confere(nome: string, obtido: unknown, esperado: unknown) {
  const ok = JSON.stringify(obtido) === JSON.stringify(esperado);
  if (!ok) falhas++;
  console.log(`${ok ? "ok   " : "FALHA"} ${nome}: ${JSON.stringify(obtido)}${ok ? "" : ` (esperado ${JSON.stringify(esperado)})`}`);
}

// 1. 91% da média (Lei 8.213/1991, art. 61).
let r = calcularAuxilioDoenca(3000, null, 24, false, PISO, TETO);
confere("91% da média", [r.valor91, r.valorFinal, r.ajuste], [2730, 2730, null]);

// 2. Não passa da média dos últimos 12 salários (art. 29, § 10).
r = calcularAuxilioDoenca(3000, 2500, 24, false, PISO, TETO);
confere("limitado pelos 12 últimos", [r.limitadoPelos12, r.valorFinal], [true, 2500]);
r = calcularAuxilioDoenca(3000, 3200, 24, false, PISO, TETO);
confere("12 últimos acima: não muda", [r.limitadoPelos12, r.valorFinal], [false, 2730]);

// 3. Piso do salário mínimo (art. 33).
r = calcularAuxilioDoenca(1500, null, 24, false, PISO, TETO);
confere("piso", [r.valor91, r.valorFinal, r.ajuste], [1365, 1621, "piso"]);

// 4. Média limitada ao teto antes dos 91% (Emenda Constitucional 103/2019, art. 26, § 1º).
r = calcularAuxilioDoenca(10000, null, 24, false, PISO, TETO);
confere("média acima do teto", [r.media, r.mediaLimitada, r.valorFinal], [8475.55, true, 7712.75]);

// 5. Carência de 12 contribuições (art. 25, I) e dispensa (art. 26, II, e art. 151).
r = calcularAuxilioDoenca(3000, null, 6, false, PISO, TETO);
confere("6 meses sem dispensa: sem carência", [r.carenciaOk, r.valorFinal], [false, 0]);
r = calcularAuxilioDoenca(3000, null, 6, true, PISO, TETO);
confere("6 meses com dispensa", [r.carenciaOk, r.valorFinal], [true, 2730]);
r = calcularAuxilioDoenca(3000, null, 12, false, PISO, TETO);
confere("12 meses: carência cumprida", [r.carenciaOk, r.valorFinal], [true, 2730]);

console.log(falhas ? `${falhas} falha(s)` : "Tudo certo");
process.exit(falhas ? 1 : 0);
