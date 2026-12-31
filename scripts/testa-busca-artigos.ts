import { liveArticlesMeta } from "../src/data/blog-articles-meta";
import { buscarArtigos } from "../src/lib/busca-artigos";
const antiga = (q: string) => { const ts = q.toLowerCase().split(" ").filter(Boolean); return liveArticlesMeta.filter((a) => { const s = [a.title, a.excerpt, a.metaDescription, ...a.keywords].join(" ").toLowerCase(); return ts.every((t) => s.includes(t)); }); };
let falhas = 0;
for (const q of ["rescisao", "pericia", "auxilio doenca", "ferias", "justa causa", "fui demitido", "carteira assinada", "horas extras", "pensao por morte", "aposentadoria por idade", "loas", "salario maternidade", "seguro desemprego", "fgts não depositado", "como provar que trabalhei sem carteira", "inss negou meu beneficio", "acidente de trabalho", "pensao alimenticia", "emprestimo consignado", "decimo terceiro", "demissão grávida", "assedio moral", "gravida pode ser demitida", "patrao não pagou", "xyzabc"]) {
  const n = buscarArtigos(liveArticlesMeta, q);
  if (!n.length !== (q === "xyzabc")) falhas++;
  console.log(`${q} | antes ${antiga(q).length} | agora ${n.length}: ${n.slice(0, 2).map((a) => a.title.slice(0, 55)).join(" / ")}`);
}
console.log("falhas:", falhas); process.exit(falhas ? 1 : 0);
