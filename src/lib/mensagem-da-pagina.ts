/**
 * Mensagem pronta do WhatsApp que diz qual página a pessoa leu, para a equipe saber de onde veio o contato
 * (origem "site: <título>" na planilha do atendimento, skill atendimento-riccio). Usada pelo botão verde
 * flutuante e pelo botão do meio dos artigos que não têm questionário do mesmo assunto.
 */
export const WHATSAPP_ESCRITORIO = "5571996335109";

/** "Olá! Li no site a página "<título>" e <pedido>"; o título perde o que vem depois de " | ". Vazio sem título. */
export function mensagemDaPagina(tituloDaAba: string, pedido: string): string {
  const titulo = tituloDaAba.split(" | ")[0].replace(/\s+/g, " ").trim().slice(0, 100);
  return titulo ? `Olá! Li no site a página "${titulo}" e ${pedido}` : "";
}

export const linkDoWhatsapp = (mensagem: string): string =>
  `https://wa.me/${WHATSAPP_ESCRITORIO}?text=${encodeURIComponent(mensagem)}`;
