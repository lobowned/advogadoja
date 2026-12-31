import { forwardRef, type AnchorHTMLAttributes, type MouseEvent } from "react";
import { linkDoWhatsapp, mensagemDaPagina } from "@/lib/mensagem-da-pagina";

const MENSAGEM_PADRAO = "Olá! Vi o site de vocês e preciso de orientação jurídica.";

/** Link que abre o WhatsApp do escritório; na hora do clique, a mensagem diz em que página a pessoa estava. */
const LinkWhatsapp = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement>>(
  ({ children, onClick, ...props }, ref) => (
    <a
      {...props}
      ref={ref}
      href={linkDoWhatsapp(MENSAGEM_PADRAO)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        const texto = mensagemDaPagina(document.title, "preciso de orientação jurídica.");
        if (texto) e.currentTarget.href = linkDoWhatsapp(texto);
        onClick?.(e);
      }}
    >
      {children}
    </a>
  ),
);
LinkWhatsapp.displayName = "LinkWhatsapp";

export default LinkWhatsapp;
