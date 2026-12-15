import { whatsappLink } from "@/lib/prev-config";
import { trackWhatsappClick } from "@/lib/whatsapp-track";

/** Abre o WhatsApp do escritório. Nas duas áreas atendidas, registra a conversão da área. */
export function falarPeloWhatsapp(area: "trab" | "prev" | "geral", contexto: string, mensagem: string): void {
  if (area === "trab") trackWhatsappClick("whatsapp_click_trab", contexto);
  if (area === "prev") trackWhatsappClick("whatsapp_click_prev", contexto);
  window.open(whatsappLink(mensagem), "_blank", "noopener");
}
