/**
 * Perguntas (src/data/faqs-meta.ts) mostradas no fim de cada artigo: da mesma área do artigo, primeiro as
 * que dividem mais palavras com o título e o endereço dele, depois as primeiras da área, que são as
 * principais. Usada pela página React (BlogPost) e pelo HTML pronto (vite-plugin-static-seo), para as
 * duas mostrarem as mesmas perguntas.
 *
 * Até 29/12/2026 os artigos só linkavam outros artigos, e as páginas de perguntas não tinham link
 * nenhum dos artigos que o Google já indexou.
 */
type Pergunta = { slug: string; question: string; area: string; noindex?: boolean };

const VAZIAS = new Set([
  "a", "o", "as", "os", "ao", "aos", "de", "da", "do", "das", "dos", "e", "em", "no", "na", "nos", "nas",
  "um", "uma", "para", "pra", "por", "pelo", "pela", "com", "sem", "que", "se", "ou", "meu", "minha", "seu",
  "sua", "tenho", "tem", "posso", "pode", "como", "qual", "quais", "quanto", "quando", "onde", "mais", "voce",
  "fazer", "direito", "direitos", "guia", "completo", "saiba", "tudo", "sobre", "apos", "ate", "entre",
  "depois", "antes", "ser", "sao", "esta", "isso", "nao", "quem", "ter",
  // Comuns demais na área para indicar o assunto ("assédio moral no trabalho" não tem a ver com o endereço da Vara).
  "trabalho", "trabalhador", "trabalhadore", "trabalhista", "empresa", "empregado", "empregador", "inss", "lei",
  "calcular", "receber", "valor", "regra", "novo", "nova", "pagar", "pago", "paga",
]);

function palavras(texto: string): Set<string> {
  const out = new Set<string>();
  const limpo = texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  for (const w of limpo.split(/[^a-z0-9]+/)) {
    if (w.length < 3 || VAZIAS.has(w) || /^\d+$/.test(w)) continue;
    // Plural simples: "horas extras" e "hora extra" contam como a mesma coisa.
    out.add(w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w);
  }
  return out;
}

export function perguntasDoArtigo<T extends Pergunta>(
  artigo: { nicheId: string; title: string; slug: string; perguntasFixas?: string[]; perguntasSoFixas?: boolean },
  perguntas: readonly T[],
  limite = 4,
): T[] {
  // As escolhidas no próprio artigo (perguntasFixas, de qualquer área) vêm primeiro e aparecem todas.
  const fixas = (artigo.perguntasFixas ?? [])
    .map((s) => perguntas.find((p) => p.slug === s && !p.noindex))
    .filter((p): p is T => p !== undefined);
  // Artigo que pediu só as suas (perguntasSoFixas): não completa com as da área.
  if (artigo.perguntasSoFixas) return fixas;
  const doArtigo = palavras(`${artigo.title} ${artigo.slug.replace(/-/g, " ")}`);
  const daArea = perguntas.filter((p) => p.area === artigo.nicheId && !p.noindex && !fixas.includes(p));
  const parecidas = daArea
    .map((p, i) => {
      let n = 0;
      for (const w of palavras(`${p.question} ${p.slug.replace(/-/g, " ")}`)) if (doArtigo.has(w)) n++;
      return { p, i, n };
    })
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n || a.i - b.i)
    .map((x) => x.p);
  const resto = daArea.filter((p) => !parecidas.includes(p));
  return [...fixas, ...parecidas, ...resto].slice(0, Math.max(limite, fixas.length));
}
