import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MessageCircle, Calculator, Menu } from "lucide-react";
import { usaTemaNovo } from "@/lib/tema-da-rota";

const WHATSAPP_NUMBER = '5571996335109';
const DEFAULT_MESSAGE = 'Olá! Preciso de orientação jurídica.';

interface NavbarProps {
  onCtaClick?: () => void;
}

const LINKS = [
  { to: "/advogado-trabalhista-online", texto: "Trabalhista" },
  { to: "/prev", texto: "INSS" },
  { to: "/calculadoras", texto: "Calculadoras" },
  { to: "/artigos", texto: "Artigos" },
];

/** Barra do estilo novo: pílula escura solta do topo. */
const NavbarNova = ({ onCta }: { onCta: () => void }) => (
  <nav aria-label="Principal" className="barra-topo fixed inset-x-2.5 top-2.5 z-50 md:inset-x-4 md:top-4">
    <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-2 rounded-full bg-[#0d0d0d]/95 pl-4 pr-2 sm:pl-6 text-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.5)] ring-1 ring-white/15 backdrop-blur-md">
      <Link to="/" className="mr-auto flex flex-col justify-center leading-tight" aria-label="Riccio Advocacia, página inicial">
        <span className="whitespace-nowrap text-[15px] font-medium tracking-[-0.03em] sm:text-[17px]">Riccio Advocacia</span>
        <span className="text-xs text-[#d2d2d2]">OAB/BA 46.638</span>
      </Link>
      <div className="hidden items-center md:flex">
        {LINKS.map((l) => (
          <Link key={l.to} to={l.to} className="flex items-center px-3.5 text-[15px] text-[#ececec] underline-offset-4 hover:text-white hover:underline">
            {l.texto}
          </Link>
        ))}
      </div>
      <button
        type="button"
        onClick={onCta}
        className="flex h-12 items-center gap-2.5 rounded-full bg-white pl-4 pr-1 text-[15px] font-medium text-[#0d0d0d] transition-transform active:scale-95"
      >
        WhatsApp
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[#0f8a43] text-white">
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </span>
      </button>
      <details className="relative md:hidden">
        <summary aria-label="Abrir menu" className="grid h-12 w-12 cursor-pointer list-none place-items-center rounded-full bg-white text-[#0d0d0d] [&::-webkit-details-marker]:hidden">
          <Menu className="h-5 w-5" aria-hidden="true" />
        </summary>
        <div className="absolute right-0 top-14 w-56 rounded-3xl bg-white p-2.5 text-[#0d0d0d] shadow-2xl ring-1 ring-black/10">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="flex items-center rounded-2xl px-4 hover:bg-[#f0f0ee]">{l.texto}</Link>
          ))}
        </div>
      </details>
    </div>
  </nav>
);

const Navbar = ({ onCtaClick }: NavbarProps) => {
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCTA = () => {
    if (onCtaClick) {
      onCtaClick();
    } else {
      // Default: open WhatsApp
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;
      window.open(url, '_blank');
    }
  };

  if (usaTemaNovo(pathname)) return <NavbarNova onCta={handleCTA} />;

  // Barra sempre escura: legível sobre o hero de vídeo e sobre páginas claras
  const linkClass = 'font-medium transition-colors text-claro hover:text-marca-clara py-2';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 backdrop-blur-md ${
        isScrolled
          ? 'bg-black/90 border-b border-marca-media/30'
          : 'bg-black/80'
      }`}
    >
      <div className="container mx-auto px-3 md:px-4">
        <div className="flex items-center justify-between h-14 md:h-20">

          {/* Links do site inteiro: os hubs que importam para quem lê e para o Google.
              Antes: "#"/"#advogados" (quebrados fora da home), Casos (resultados com valor,
              vedado pela OAB), Notícias (conteúdo de terceiros) e Mapa. */}
          <div className="flex items-center gap-3 sm:gap-5 md:gap-8">
            <Link to="/" className="font-display text-base md:text-xl text-claro tracking-wide whitespace-nowrap" aria-label="Riccio Advocacia, página inicial">
              Riccio <span className="text-marca-clara">Advocacia</span>
            </Link>
            <Link to="/advogado-trabalhista-online" className={`${linkClass} text-xs md:text-sm`}>
              Trabalhista
            </Link>
            <Link to="/prev" className={`${linkClass} text-xs md:text-sm`}>
              INSS
            </Link>
            <Link to="/calculadoras" className={`${linkClass} text-xs md:text-sm hidden sm:inline`}>
              <Calculator className="w-3.5 h-3.5 sm:w-4 sm:h-4 inline-block align-middle mr-1" />
              <span className="align-middle">Calculadoras</span>
            </Link>
            <Link to="/artigos" className={`${linkClass} text-xs md:text-sm hidden md:inline`}>
              Artigos
            </Link>
          </div>

          {/* CTA Button with Icon - WhatsApp */}
          <Button 
            onClick={handleCTA}
            size="sm"
            className="h-9 px-3 text-xs sm:h-10 sm:px-4 sm:text-sm md:px-6 font-semibold transition-all gap-1.5 bg-transparent border border-marca-media/70 text-marca-clara hover:bg-marca-media/10 rounded-none"
          >
            <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden xs:inline">WhatsApp</span>
            <span className="xs:hidden">Falar</span>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
