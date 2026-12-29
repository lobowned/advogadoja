/**
 * "Leia também" dos guias de precatório (item 165, 29/12/2026): os dois guias e os dois artigos sobre o crédito
 * de quem faleceu. A mesma lista vai para as páginas React e para o HTML pronto (scripts/vite-plugin-static-seo.ts).
 * Antes os dois guias só levavam ao WhatsApp e só recebiam link da página /guias.
 */
export const LEIA_TAMBEM_PRECATORIO: { href: string; label: string }[] = [
  { href: "/como-conferir-precatorio-de-familiar-falecido", label: "Como conferir se um familiar falecido deixou precatório ou RPV" },
  { href: "/vender-precatorio-o-que-saber-antes", label: "Vender precatório: o que saber antes de assinar" },
  {
    href: "/artigos/previdenciario/rpv-precatorio-inss-falecido-quem-recebe",
    label: "RPV ou precatório do INSS de quem faleceu: quem recebe e como a família se habilita",
  },
  {
    href: "/artigos/civil/precatorio-estado-da-bahia-servidor-falecido-herdeiros",
    label: "Precatório do Estado da Bahia de servidor falecido: como os herdeiros se habilitam",
  },
];

/** A lista sem a própria página. */
export const leiaTambemPrecatorio = (rota: string) => LEIA_TAMBEM_PRECATORIO.filter((l) => l.href !== rota);
