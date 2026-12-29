import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Clock, MapPin } from "lucide-react";
import { HOME_AREAS, HOME_H1 } from "@/data/home-content";
import { trackWhatsappClick } from "@/lib/whatsapp-track";

const WHATSAPP_NUMBER = "5571997036269";

const link = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/**
 * Topo da página inicial: diz o que o escritório faz (trabalho e INSS) e leva direto ao WhatsApp.
 * Cada botão conta a conversão da sua área.
 */
const HeroSection = () => {
  const [trab, prev] = HOME_AREAS;

  return (
    <section className="relative overflow-hidden w-full bg-[#0f0d0c] text-[#f5efe0]">
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-35"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/videos/hero-poster.jpg"
        aria-hidden="true"
      >
        <source media="(max-width: 767px)" src="/videos/hero-background-mobile.mp4" type="video/mp4" />
        <source src="/videos/hero-background.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0f0d0c] via-[#0f0d0c]/85 to-[#0f0d0c]/40" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0f0d0c] to-transparent" aria-hidden="true" />

      <div className="relative z-10 container mx-auto px-5 pt-20 pb-12 md:pt-40 md:pb-24">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-sans font-semibold tracking-[0.22em] uppercase text-[#e3bd55] mb-4 md:mb-6">
            <span className="h-px w-8 bg-[#e3bd55]" />
            Riccio Advocacia · OAB/BA 46.638
          </p>

          <h1 className="font-display font-medium text-[2.15rem] leading-[1.08] sm:text-6xl lg:text-7xl tracking-[-0.01em]">
            {HOME_H1.replace(" na Bahia", "")}
            {/* Espaço antes da segunda linha: sem ele, o texto do h1 lido por robôs vira "INSSna Bahia". */}
            {" "}
            <span className="block text-[#e3bd55]">na Bahia</span>
          </h1>

          <p className="hero-text mt-4 md:mt-6 text-base sm:text-xl leading-relaxed text-[#e9e1cf] max-w-2xl font-sans">
            Foi demitido, trabalhou sem carteira ou teve o benefício negado pelo INSS? Conte o que aconteceu
            pelo WhatsApp. A equipe do escritório ouve o seu caso e explica os caminhos possíveis.
          </p>

          <div className="mt-6 md:mt-9 grid gap-3 sm:grid-cols-2 max-w-2xl">
            <a
              href={link(trab.message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsappClick("whatsapp_click_trab", "inicio_topo_trabalhista")}
              data-testid="hero-whatsapp-trabalhista"
              className="group inline-flex items-center justify-center gap-3 min-h-[60px] px-6 rounded-md bg-[#1faa59] hover:bg-[#1b9750] text-white text-base font-sans font-semibold shadow-[0_10px_30px_-10px_rgba(31,170,89,0.7)] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.5-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z"/></svg>
              Problema no trabalho
            </a>
            <a
              href={link(prev.message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsappClick("whatsapp_click_prev", "inicio_topo_previdenciario")}
              data-testid="hero-whatsapp-previdenciario"
              className="group inline-flex items-center justify-center gap-3 min-h-[60px] px-6 rounded-md bg-[#1faa59] hover:bg-[#1b9750] text-white text-base font-sans font-semibold shadow-[0_10px_30px_-10px_rgba(31,170,89,0.7)] transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.5-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z"/></svg>
              Problema com o INSS
            </a>
          </div>
          <p className="mt-3 text-sm text-[#cfc6b3] font-sans">Os dois botões abrem a conversa no WhatsApp do escritório.</p>

          <ul className="mt-10 grid gap-x-8 gap-y-3 sm:grid-cols-3 text-sm font-sans text-[#e9e1cf] max-w-2xl">
            <li className="flex items-center gap-2.5"><ShieldCheck className="w-5 h-5 text-[#e3bd55] shrink-0" strokeWidth={1.5} />Advogado inscrito na OAB/BA</li>
            <li className="flex items-center gap-2.5"><Clock className="w-5 h-5 text-[#e3bd55] shrink-0" strokeWidth={1.5} />Segunda a sexta, 8h às 18h</li>
            <li className="flex items-center gap-2.5"><MapPin className="w-5 h-5 text-[#e3bd55] shrink-0" strokeWidth={1.5} />Online em toda a Bahia</li>
          </ul>

          <p className="mt-8 text-sm font-sans text-[#cfc6b3]">
            Prefere ler antes?{" "}
            <Link to={trab.href} className="underline underline-offset-4 decoration-[#e3bd55]/70 hover:text-[#f3d98b]">Direitos no trabalho</Link>
            {" · "}
            <Link to={prev.href} className="underline underline-offset-4 decoration-[#e3bd55]/70 hover:text-[#f3d98b]">Benefícios do INSS</Link>
            <ArrowRight className="inline w-3.5 h-3.5 ml-1.5 -mt-0.5" />
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
