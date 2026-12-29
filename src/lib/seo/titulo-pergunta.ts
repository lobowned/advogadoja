/**
 * Título das páginas de pergunta (/perguntas/...), o mesmo na página React (src/pages/FAQQuestion.tsx) e no HTML pronto
 * (scripts/vite-plugin-static-seo.ts). O Google corta o título por volta de 60 caracteres e mostra o nome do site à
 * parte; com " | Riccio Advocacia" depois da pergunta, 20 das 136 páginas do sitemap-foco passavam disso (item 121 do
 * SEO-LOOP, 29/12/2026). Mesma regra das calculadoras no plugin: marca inteira se couber, senão " | Riccio", senão só
 * a pergunta.
 */
export const LIMITE_TITULO_PERGUNTA = 60;

export function tituloDaPergunta(pergunta: string): string {
  const q = pergunta.trim();
  const completo = `${q} | Riccio Advocacia`;
  if (completo.length <= LIMITE_TITULO_PERGUNTA) return completo;
  const curto = `${q} | Riccio`;
  if (curto.length <= LIMITE_TITULO_PERGUNTA) return curto;
  return q;
}
