/**
 * Links fixos que não acham destino (item 103 do SEO-LOOP, 29/12/2026). relacionadosFixos, perguntasFixas (artigos)
 * e artigosFixos (perguntas) somem calados da página quando o endereço tem erro ou o destino saiu do ar; o plugin do
 * HTML pronto imprime um AVISO para cada um, e o build segue.
 */
export interface FonteDosLinks {
  artigos: { nicheId: string; slug: string; relacionadosFixos?: string[]; perguntasFixas?: string[] }[];
  perguntas: { slug: string; artigosFixos?: string[] }[];
  artigosNoAr: { nicheId: string; slug: string }[];
  perguntasNoAr: { slug: string; noindex?: boolean }[];
}

export function linksFixosQuebrados(f: FonteDosLinks): string[] {
  const artigos = new Set(f.artigosNoAr.map((a) => `${a.nicheId}/${a.slug}`));
  const perguntas = new Set(f.perguntasNoAr.filter((p) => !p.noindex).map((p) => p.slug));
  const avisos: string[] = [];
  for (const a of f.artigos) {
    for (const k of a.relacionadosFixos ?? [])
      if (!artigos.has(k)) avisos.push(`/artigos/${a.nicheId}/${a.slug}: relacionadosFixos "${k}" não é artigo no ar`);
    for (const s of a.perguntasFixas ?? [])
      if (!perguntas.has(s)) avisos.push(`/artigos/${a.nicheId}/${a.slug}: perguntasFixas "${s}" não é pergunta no ar`);
  }
  for (const p of f.perguntas)
    for (const k of p.artigosFixos ?? [])
      if (!artigos.has(k)) avisos.push(`/perguntas/${p.slug}: artigosFixos "${k}" não é artigo no ar`);
  return avisos;
}
