/**
 * Registra no dataLayer a ida do visitante ao WhatsApp, para o GTM contar como conversão.
 * Eventos aceitos pelo acionador do GTM: "whatsapp_click_prev" e "whatsapp_click_trab".
 * Nunca interrompe o clique: se o dataLayer falhar, o link abre do mesmo jeito.
 */
export type WhatsappEvent = "whatsapp_click_prev" | "whatsapp_click_trab";

// Dois cliques seguidos no mesmo botão contam uma conversão só.
let lastEvent = "";
let lastAt = 0;

export function trackWhatsappClick(event: WhatsappEvent, context: string): void {
  const now = Date.now();
  if (event === lastEvent && now - lastAt < 2000) return;
  lastEvent = event;
  lastAt = now;
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event, prev_context: context });
  } catch (e) {
    console.warn("[whatsapp] dataLayer push failed", e);
  }
}
