// Teste da conta da pensão por morte (src/lib/calculo-pensao-morte.ts), sem instalar nada.
// Uso: npx tsx scripts/testa-calculo-pensao.ts   Itens 144 e 145 do SEO-LOOP, 29/12/2026.
import { calcularPensaoMorte, aposentadoriaPorIncapacidade } from "../src/lib/calculo-pensao-morte";

const PISO = 1621;
const TETO = 8475.55;
let falhas = 0;

function confere(nome: string, obtido: unknown, esperado: unknown) {
  const ok = JSON.stringify(obtido) === JSON.stringify(esperado);
  if (!ok) falhas++;
  console.log(`${ok ? "ok   " : "FALHA"} ${nome}: ${JSON.stringify(obtido)}${ok ? "" : ` (esperado ${JSON.stringify(esperado)})`}`);
}

// 1. Regra geral: 50% + 10 pontos por dependente (Emenda Constitucional 103/2019, art. 23, caput).
let r = calcularPensaoMorte(3000, 2, false, PISO, TETO);
confere("2 dependentes, 70%", [r.percentual, r.valorFinal, r.cotaPorDependente, r.pisoAplicado], [70, 2100, 1050, false]);

// 2. Dependente inválido ou com deficiência intelectual, mental ou grave: 100% (art. 23, § 2º).
r = calcularPensaoMorte(3000, 2, true, PISO, TETO);
confere("com dependente inválido, 100%", [r.percentual, r.valorFinal, r.cotaPorDependente], [100, 3000, 1500]);

// 3. Piso do salário mínimo sobre o total (Lei 8.213/1991, art. 33); a cota vem do valor final.
r = calcularPensaoMorte(1621, 1, false, PISO, TETO);
confere("piso com 1 dependente", [r.valor, r.valorFinal, r.cotaPorDependente, r.pisoAplicado], [972.6, 1621, 1621, true]);
r = calcularPensaoMorte(2000, 2, false, PISO, TETO);
confere("piso com 2 dependentes", [r.valor, r.valorFinal, r.cotaPorDependente, r.pisoAplicado], [1400, 1621, 810.5, true]);

// 4. Nada passa do teto do INSS (art. 33).
r = calcularPensaoMorte(10000, 1, true, PISO, TETO);
confere("base limitada ao teto", [r.base, r.limitadoAoTeto, r.valorFinal], [8475.55, true, 8475.55]);

// 5. Cinco dependentes ou mais chegam a 100%; quantidade inválida vira 1.
r = calcularPensaoMorte(3000, 6, false, PISO, TETO);
confere("6 dependentes, 100%", [r.percentual, r.valorFinal, r.cotaPorDependente], [100, 3000, 500]);
r = calcularPensaoMorte(3000, 0, false, PISO, TETO);
confere("0 dependente conta como 1", [r.percentual, r.cotaPorDependente], [60, 1800]);

// 6. Centavos arredondados.
r = calcularPensaoMorte(1234.56 * 2, 2, false, PISO, TETO);
confere("centavos", [r.valor, r.cotaPorDependente], [1728.38, 864.19]);

// 7. Falecido que não era aposentado: a base é a aposentadoria por incapacidade permanente (item 145;
//    Emenda Constitucional 103/2019, art. 23, caput, e art. 26, §§ 1º, 2º, III, 3º, II, e 5º).
let a = aposentadoriaPorIncapacidade(3000, 25, "M", false, PISO, TETO);
confere("homem, 25 anos: 70%", [a.percentual, a.valor, a.ajuste], [70, 2100, null]);
a = aposentadoriaPorIncapacidade(3000, 25, "F", false, PISO, TETO);
confere("mulher, 25 anos: 80%", [a.percentual, a.valor], [80, 2400]);
a = aposentadoriaPorIncapacidade(3000, 15, "M", false, PISO, TETO);
confere("homem, 15 anos: 60%, sem ponto negativo", [a.percentual, a.valor], [60, 1800]);
a = aposentadoriaPorIncapacidade(3000, 3, "M", true, PISO, TETO);
confere("acidente do trabalho: 100%", [a.percentual, a.valor], [100, 3000]);
a = aposentadoriaPorIncapacidade(12000, 20, "M", false, PISO, TETO);
confere("média acima do teto", [a.media, a.mediaLimitada, a.valor], [8475.55, true, 5085.33]);
a = aposentadoriaPorIncapacidade(1621, 10, "M", false, PISO, TETO);
confere("piso na aposentadoria", [a.valor, a.ajuste], [1621, "piso"]);
a = aposentadoriaPorIncapacidade(3000, 40, "F", false, PISO, TETO);
confere("mulher, 40 anos: 110%", [a.percentual, a.valor], [110, 3300]);
a = aposentadoriaPorIncapacidade(8000, 40, "F", false, PISO, TETO);
confere("110% limitado ao teto", [a.valor, a.ajuste], [8475.55, "teto"]);

// 8. Conta inteira: a pensão sai da aposentadoria a que teria direito, não do salário.
r = calcularPensaoMorte(aposentadoriaPorIncapacidade(3000, 25, "M", false, PISO, TETO).valor, 2, false, PISO, TETO);
confere("não aposentado, 2 dependentes", [r.valor, r.valorFinal, r.cotaPorDependente], [1470, 1621, 810.5]);
r = calcularPensaoMorte(aposentadoriaPorIncapacidade(5000, 30, "F", false, PISO, TETO).valor, 1, false, PISO, TETO);
confere("não aposentada, 1 dependente", [r.base, r.valorFinal], [4500, 2700]);
r = calcularPensaoMorte(aposentadoriaPorIncapacidade(4000, 5, "M", true, PISO, TETO).valor, 3, false, PISO, TETO);
confere("acidente do trabalho, 3 dependentes", [r.base, r.valorFinal], [4000, 3200]);

console.log(falhas ? `${falhas} falha(s)` : "Tudo certo");
process.exit(falhas ? 1 : 0);
