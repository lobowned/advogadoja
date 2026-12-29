// Teste da conta do FGTS na saída (src/lib/calculo-fgts.ts), sem instalar nada.
// Uso: npx tsx scripts/testa-calculo-fgts.ts   Item 151 do SEO-LOOP, 29/12/2026.
import { calcularSaidaFGTS, parcelaSaqueAniversario } from "../src/lib/calculo-fgts";

let falhas = 0;
function confere(nome: string, obtido: unknown, esperado: unknown) {
  const ok = JSON.stringify(obtido) === JSON.stringify(esperado);
  if (!ok) falhas++;
  console.log(`${ok ? "ok   " : "FALHA"} ${nome}: ${JSON.stringify(obtido)}${ok ? "" : ` (esperado ${JSON.stringify(esperado)})`}`);
}
const resumo = (r: ReturnType<typeof calcularSaidaFGTS>) => [r.saldo, r.multa, r.saque, r.liberado, r.parcelaAnual];

// R$ 3.000 por 30 meses: saldo estimado de R$ 7.200.
confere("saque-rescisão, sem justa causa", resumo(calcularSaidaFGTS(3000, 30, "sem_justa_causa", false)), [7200, 2880, 10080, "saldo-e-multa", 0]);
confere("saque-rescisão, acordo (80% + 20%)", resumo(calcularSaidaFGTS(3000, 30, "acordo", false)), [7200, 1440, 7200, "80-e-multa", 0]);
confere("pedido de demissão", resumo(calcularSaidaFGTS(3000, 30, "pedido", false)), [7200, 0, 0, "nada", 0]);
confere("justa causa", resumo(calcularSaidaFGTS(3000, 30, "justa_causa", false)), [7200, 0, 0, "nada", 0]);
// Saque-aniversário: na saída, só a multa (art. 20-D, § 7º; no acordo, orientação do FGTS); a parcela anual é no aniversário.
confere("saque-aniversário, sem justa causa", resumo(calcularSaidaFGTS(3000, 30, "sem_justa_causa", true)), [7200, 2880, 2880, "so-multa", 2090]);
confere("saque-aniversário, acordo (só a multa de 20%)", resumo(calcularSaidaFGTS(3000, 30, "acordo", true)), [7200, 1440, 1440, "so-multa", 2090]);
// Faixas do Anexo da Lei 8.036/1990.
confere("faixas do saque-aniversário", [400, 500, 800, 3000, 7200, 12000, 18000, 30000].map(parcelaSaqueAniversario), [200, 250, 370, 1050, 2090, 2950, 3700, 4400]);
confere("saldo zero", parcelaSaqueAniversario(0), 0);

console.log(falhas ? `${falhas} falha(s)` : "Tudo certo");
process.exit(falhas ? 1 : 0);
