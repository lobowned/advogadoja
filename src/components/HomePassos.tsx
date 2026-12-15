import { HOME_AREAS, HOME_PASSOS } from "@/data/home-content";
import { trackWhatsappClick } from "@/lib/whatsapp-track";

const WHATSAPP_NUMBER = "5571997036269";

/** Como funciona o atendimento, em três passos, e a chamada final para o WhatsApp. */
const HomePassos = () => {
  const [trab, prev] = HOME_AREAS;
  return (
    <section className="bg-[#131110] text-[#f5efe0] py-16 sm:py-24" aria-labelledby="home-passos">
      <div className="container mx-auto px-5">
        <div className="max-w-3xl mb-12">
          <p className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-sans font-semibold tracking-[0.22em] uppercase text-[#e3bd55] mb-4">
            <span className="h-px w-8 bg-[#e3bd55]" />
            Como funciona
          </p>
          <h2 id="home-passos" className="font-display font-medium text-4xl md:text-5xl leading-[1.1]">
            Do primeiro contato à análise do caso, tudo pelo celular.
          </h2>
        </div>

        <ol className="grid gap-8 md:grid-cols-3">
          {HOME_PASSOS.map((p, i) => (
            <li key={p.titulo} className="border-t border-[#e3bd55]/40 pt-6">
              <span className="font-display text-5xl text-[#e3bd55] leading-none">{i + 1}</span>
              <h3 className="mt-4 font-display font-medium text-2xl">{p.titulo}</h3>
              <p className="mt-2 text-[15px] font-sans leading-relaxed text-[#cfc6b3]">{p.texto}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 rounded-lg border border-[#e3bd55]/35 bg-[#1b1816] px-6 py-8 sm:px-10 sm:py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <p className="font-display font-medium text-3xl leading-tight">Conte o seu caso agora.</p>
            <p className="mt-2 text-[15px] font-sans text-[#cfc6b3]">Mensagens fora do horário são respondidas no próximo dia útil.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(trab.message)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsappClick("whatsapp_click_trab", "inicio_passos_trabalhista")}
              className="inline-flex items-center justify-center min-h-[52px] px-6 rounded-md bg-[#1faa59] hover:bg-[#1b9750] text-white text-[15px] font-sans font-semibold transition-colors"
            >
              Problema no trabalho
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(prev.message)}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsappClick("whatsapp_click_prev", "inicio_passos_previdenciario")}
              className="inline-flex items-center justify-center min-h-[52px] px-6 rounded-md bg-[#1faa59] hover:bg-[#1b9750] text-white text-[15px] font-sans font-semibold transition-colors"
            >
              Problema com o INSS
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomePassos;
