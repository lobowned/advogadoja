import { Link } from "react-router-dom";
import SiteLinks from "@/components/SiteLinks";

export const WHATSAPP_GUIAS = "5571997036269";
export const waLink = (texto: string) =>
  `https://wa.me/${WHATSAPP_GUIAS}?text=${encodeURIComponent(texto)}`;

const GuiaFooter = () => (
  <footer className="border-t border-accent/30 bg-[#131110] text-[#cfc6b3] py-10 sm:py-12 safe-bottom [&_.text-foreground]:text-[#f5efe0] [&_.text-muted-foreground]:text-[#cfc6b3] [&_a:hover]:text-[#f3d98b]">
    <div className="container mx-auto px-4">
      <div className="mb-8 pb-8 border-b border-border/60">
        <SiteLinks />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center md:text-left text-sm text-muted-foreground">
        <div>
          <p className="font-semibold text-foreground mb-2">Riccio Advocacia</p>
          <p>Advogado responsável: Gilberto Riccio, OAB/BA 46.638</p>
          <p className="mt-2">Trabalhista e INSS. Atendimento online em toda a Bahia, de segunda a sexta, das 8h às 18h</p>
        </div>
        <nav className="flex flex-wrap justify-center md:justify-end gap-4 text-xs">
          <Link to="/guias" className="hover:text-foreground py-2">Guias</Link>
          <Link to="/artigos" className="hover:text-foreground py-2">Artigos</Link>
          <Link to="/perguntas" className="hover:text-foreground py-2">FAQ</Link>
          <Link to="/termos-de-uso" className="hover:text-foreground py-2">Termos</Link>
          <Link to="/privacidade" className="hover:text-foreground py-2">Privacidade</Link>
        </nav>
      </div>
      <p className="mt-6 text-xs text-muted-foreground text-center md:text-left">
        Conteúdo informativo. Não substitui a análise individual do caso por advogado.
      </p>
    </div>
  </footer>
);

export default GuiaFooter;
