// Teste da conta da aposentadoria (src/lib/calculo-aposentadoria.ts), sem instalar nada.
// Uso: npx tsx scripts/testa-calculo-aposentadoria.ts   Item 148 do SEO-LOOP, 29/12/2026.
import { valorDaAposentadoria, regraGeral } from "../src/lib/calculo-aposentadoria";

const PISO = 1621;
const TETO = 8475.55;
let falhas = 0;

function confere(nome: string, obtido: unknown, esperado: unknown) {
  const ok = JSON.stringify(obtido) === JSON.stringify(esperado);
  if (!ok) falhas++;
  console.log(`${ok ? "ok   " : "FALHA"} ${nome}: ${JSON.stringify(obtido)}${ok ? "" : ` (esperado ${JSON.stringify(esperado)})`}`);
}

// 1. Idade e tempo da regra geral (Emenda Constitucional 103/2019, arts. 18 e 19).
const e = (idade: number, anos: number, sexo: "M" | "F", antes: boolean) => regraGeral(idade, anos, sexo, antes).elegivel;
confere("homem 65 anos, 15 de contribuição, filiado antes da reforma", e(65, 15, "M", true), true);
confere("homem 65 anos, 15 de contribuição, filiado depois", e(65, 15, "M", false), false);
confere("homem 65 anos, 20 de contribuição, filiado depois", e(65, 20, "M", false), true);
confere("mulher 62 anos, 15 de contribuição", e(62, 15, "F", false), true);
confere("mulher 61 anos, 30 de contribuição", e(61, 30, "F", true), false);
confere("homem 64 anos, 40 de contribuição", e(64, 40, "M", true), false);

// 2. Valor: 60% da média + 2 pontos por ano acima de 20 (homem) ou 15 (mulher) (art. 26, §§ 2º e 5º).
let v = valorDaAposentadoria(3000, 20, "M", false, PISO, TETO);
confere("homem, 20 anos: 60%", [v.percentual, v.valor, v.ajuste], [60, 1800, null]);
v = valorDaAposentadoria(3000, 30, "M", false, PISO, TETO);
confere("homem, 30 anos: 80%", [v.percentual, v.valor], [80, 2400]);
v = valorDaAposentadoria(3000, 30, "F", false, PISO, TETO);
confere("mulher, 30 anos: 90%", [v.percentual, v.valor], [90, 2700]);

// 3. O percentual passa de 100%; quem limita é o teto (Lei 8.213/1991, art. 33).
v = valorDaAposentadoria(3000, 40, "F", false, PISO, TETO);
confere("mulher, 40 anos: 110%", [v.percentual, v.valor], [110, 3300]);
v = valorDaAposentadoria(8000, 40, "F", false, PISO, TETO);
confere("110% limitado ao teto", [v.valor, v.ajuste], [8475.55, "teto"]);

// 4. Média limitada ao teto antes do percentual (art. 26, § 1º).
v = valorDaAposentadoria(12000, 30, "M", false, PISO, TETO);
confere("média acima do teto", [v.media, v.mediaLimitada, v.valor], [8475.55, true, 6780.44]);

// 5. Piso do salário mínimo (art. 33).
v = valorDaAposentadoria(2000, 15, "M", false, PISO, TETO);
confere("piso", [v.valor, v.ajuste], [1621, "piso"]);

// 6. 100% da média na incapacidade por acidente do trabalho (art. 26, § 3º, II).
v = valorDaAposentadoria(3000, 3, "M", true, PISO, TETO);
confere("100% por acidente do trabalho", [v.percentual, v.valor], [100, 3000]);

console.log(falhas ? `${falhas} falha(s)` : "Tudo certo");
process.exit(falhas ? 1 : 0);
