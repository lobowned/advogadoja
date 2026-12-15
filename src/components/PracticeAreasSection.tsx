import { Link } from "react-router-dom";
import { Briefcase, HeartPulse, ArrowRight, Check } from "lucide-react";
import { trackWhatsappClick } from "@/lib/whatsapp-track";
import { HOME_AREAS, HOME_INTRO, type HomeArea } from "@/data/home-content";

const WHATSAPP_NUMBER = "5571997036269";

const areaIcons: Record<HomeArea["id"], typeof Briefcase> = {
  trabalhista: Briefcase,
  previdenciario: HeartPulse,
};

/** As duas áreas do escritório. Textos e links em src/data/home-content.ts (os mesmos vão no HTML pronto da home). */
const PracticeAreasSection = () => (
  <section id="areas" className="py-16 sm:py-24 bg-background border-b border-accent/30">
    <div className="container mx-auto px-5">
      <div className="max-w-3xl mb-12">
        <p className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-sans font-semibold tracking-[0.22em] uppercase text-[#8a6a1f] mb-4">
          <span className="h-px w-8 bg-accent" />
          Áreas de atuação
        </p>
        <h2 className="font-display font-medium text-4xl md:text-5xl text-foreground leading-[1.1] mb-5">
          Duas áreas. É só nisso que o escritório trabalha.
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground font-sans leading-relaxed">{HOME_INTRO}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {HOME_AREAS.map((area) => {
          const Icon = areaIcons[area.id];
          const evento = area.id === "trabalhista" ? "whatsapp_click_trab" : "whatsapp_click_prev";
          return (
            <article
              key={area.id}
              className="flex flex-col rounded-lg border border-accent/40 bg-card shadow-[0_12px_40px_-24px_rgba(19,17,16,0.45)] overflow-hidden"
            >
              <div className="bg-[#131110] text-[#f5efe0] px-7 py-7 sm:px-9 sm:py-8">
                <div className="flex items-center gap-4">
                  <span className="w-12 h-12 rounded-full border border-[#e3bd55]/60 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-[#e3bd55]" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#e3bd55]">{area.title}</p>
                    <h3 className="font-display font-medium text-3xl leading-tight">{area.chamada}</h3>
                  </div>
                </div>
                <p className="mt-4 text-[15px] font-sans leading-relaxed text-[#e9e1cf]">{area.description}</p>
              </div>

              <div className="flex-1 flex flex-col px-7 py-7 sm:px-9 sm:py-8">
                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 mb-7">
                  {area.services.map((service) => (
                    <li key={service} className="flex items-start gap-2.5 text-[15px] font-sans text-foreground">
                      <Check className="w-4 h-4 mt-1 text-[#8a6a1f] shrink-0" strokeWidth={2.5} />
                      {service}
                    </li>
                  ))}
                </ul>

                <ul className="mb-8 divide-y divide-accent/25 border-y border-accent/25">
                  {area.topics.map((t) => (
                    <li key={t.href}>
                      <Link
                        to={t.href}
                        className="group flex items-center justify-between gap-4 py-3.5 text-[15px] font-sans font-medium text-foreground hover:text-[#8a6a1f] transition-colors"
                      >
                        {t.label}
                        <ArrowRight className="w-4 h-4 shrink-0 text-[#8a6a1f] transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-col sm:flex-row sm:items-center gap-4">
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(area.message)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsappClick(evento, `inicio_cartao_${area.id}`)}
                    data-testid={`cartao-whatsapp-${area.id}`}
                    className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 rounded-md bg-[#1faa59] hover:bg-[#1b9750] text-white text-[15px] font-sans font-semibold transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.5-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z"/></svg>
                    {area.botao}
                  </a>
                  <Link
                    to={area.href}
                    className="text-sm font-sans text-muted-foreground underline underline-offset-4 decoration-accent/60 hover:text-foreground transition-colors"
                  >
                    Saiba mais sobre {area.linkLabel}
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default PracticeAreasSection;
