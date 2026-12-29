// Teste da conta do adicional de insalubridade ou periculosidade (src/lib/calculo-adicional.ts), sem instalar nada.
// Uso: npx tsx scripts/testa-calculo-adicional.ts   Item 152 do SEO-LOOP, 29/12/2026.
import { calcularAdicional } from "../src/lib/calculo-adicional";

let falhas = 0;
function confere(nome: string, obtido: unknown, esperado: unknown) {
  const ok = JSON.stringify(obtido) === JSON.stringify(esperado);
  if (!ok) falhas++;
  console.log(`${ok ? "ok   " : "FALHA"} ${nome}: ${JSON.stringify(obtido)}${ok ? "" : ` (esperado ${JSON.stringify(esperado)})`}`);
}
const linhas = (r: ReturnType<typeof calcularAdicional>) => [r.mensal, r.meses, r.atrasado, r.reflexoFerias, r.reflexo13, r.fgts, r.total];
const SM = 1621; // salário mínimo de 2026, fixo no teste para não mudar com o ano

// Insalubridade grau médio, 24 meses: 20% de R$ 1.621 = R$ 324,20 por mês.
confere("insalubridade média, 24 meses", linhas(calcularAdicional({ tipo: "insalubridade", grau: "medio", salario: 3000, salarioMinimo: SM, meses: 24 })),
  [324.2, 24, 7780.8, 864.53, 648.4, 674.34, 9968.07]);
// O salário não muda a insalubridade (base é o salário mínimo, CLT, art. 192).
confere("insalubridade não depende do salário", calcularAdicional({ tipo: "insalubridade", grau: "medio", salario: 9000, salarioMinimo: SM, meses: 24 }).total, 9968.07);
// Graus: 10%, 20% e 40%.
confere("graus", (["minimo", "medio", "maximo"] as const).map((g) => calcularAdicional({ tipo: "insalubridade", grau: g, salario: 0, salarioMinimo: SM, meses: 1 }).mensal), [162.1, 324.2, 648.4]);
// Periculosidade: 30% do salário, 12 meses.
confere("periculosidade, 12 meses", linhas(calcularAdicional({ tipo: "periculosidade", salario: 3000, salarioMinimo: SM, meses: 12 })),
  [900, 12, 10800, 1200, 900, 936, 13836]);
// Meses vazio conta 1; acima de 60 conta 60.
confere("meses vazio = 1", linhas(calcularAdicional({ tipo: "insalubridade", grau: "minimo", salario: 0, salarioMinimo: SM, meses: 0 })),
  [162.1, 1, 162.1, 18.01, 13.51, 14.05, 207.67]);
confere("80 meses contam 60", linhas(calcularAdicional({ tipo: "insalubridade", grau: "maximo", salario: 0, salarioMinimo: SM, meses: 80 })),
  [648.4, 60, 38904, 4322.67, 3242, 3371.68, 49840.35]);

console.log(falhas ? `${falhas} falha(s)` : "Tudo certo");
process.exit(falhas ? 1 : 0);
