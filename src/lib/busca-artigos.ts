/** Busca da lista de artigos: aceita texto sem acento, plural e palavras de ligação; o que casa no título vem antes. */
interface ArtigoBuscavel { title: string; excerpt: string; metaDescription: string; keywords: string[] }

export const semAcento = (s: string): string => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// Já sem acento. Não ajudam a achar o artigo e faziam a busca voltar vazia.
const LIGACAO = new Set("a o as os e ou de da do das dos em na no nas nos um uma para pra por pelo pela com sem que quem como qual quais quando onde se ao aos meu minha eu me nao tenho posso quero saber sobre foi fui ser ter pode posso devo faz fazer".split(" "));

// Como a pessoa fala, para como o artigo escreve.
const SINONIMO: Record<string, string> = { demitido: "demiss", demitida: "demiss", demitir: "demiss", gravida: "gestant", gestante: "gestant", gravidez: "gestant", patrao: "empresa", encostado: "auxilio-doenca", encostada: "auxilio-doenca" };

/** Tira o plural simples: "ferias" continua, "direitos" vira "direito". */
const radical = (t: string): string => (t.length > 4 && t.endsWith("s") && t !== "ferias" ? t.slice(0, -1) : t);

export function buscarArtigos<T extends ArtigoBuscavel>(artigos: readonly T[], consulta: string, limite = 5): T[] {
  const palavras = semAcento(consulta).split(/[^a-z0-9]+/).filter(Boolean);
  const uteis = palavras.filter((p) => !LIGACAO.has(p) && p.length > 1);
  const termos = (uteis.length ? uteis : palavras).map((t) => SINONIMO[t] ?? radical(t));
  if (!termos.length) return [];
  const achados = artigos.flatMap((artigo, ordem) => {
    const titulo = semAcento(artigo.title);
    const palavrasChave = semAcento(artigo.keywords.join(" "));
    const resto = semAcento(`${artigo.excerpt} ${artigo.metaDescription}`);
    let pontos = 0;
    let casados = 0;
    for (const t of termos) {
      const p = titulo.includes(t) ? 5 : palavrasChave.includes(t) ? 3 : resto.includes(t) ? 1 : 0;
      if (p) casados++;
      pontos += p;
    }
    return casados ? [{ artigo, casados, pontos, ordem }] : [];
  });
  // Primeiro quem tem todas as palavras; se ninguém tem, quem tem pelo menos metade delas.
  const completos = achados.filter((a) => a.casados === termos.length);
  const lista = completos.length ? completos : achados.filter((a) => a.casados * 2 >= termos.length);
  return lista
    .sort((a, b) => b.casados - a.casados || b.pontos - a.pontos || a.ordem - b.ordem)
    .slice(0, limite)
    .map((a) => a.artigo);
}
