import { Helmet } from "react-helmet-async";
import { trackWhatsappClick } from "@/lib/whatsapp-track";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  MessageCircle,
  MapPin,
  Clock,
  CheckCircle2,
} from "lucide-react";

import PrevLayout from "@/components/prev/PrevLayout";
import PrevTeam from "@/components/prev/PrevTeam";
import PrevCredibility from "@/components/prev/PrevCredibility";
import PrevFaq from "@/components/prev/PrevFaq";
import PrevHeroSplit from "@/components/prev/PrevHeroSplit";
import { PREV_FAQ_GERAL } from "@/data/prev-faq-geral";

import {
  LAWYER,
  WHATSAPP_MESSAGES,
  whatsappLink,
} from "@/lib/prev-config";

export default function PrevContato() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    topic: "aposentadoria",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Encaminhar para WhatsApp com tudo já preenchido — sem dependência de backend
    const msg = `Olá! Preenchi o formulário de contato do INSS no site. Meu nome é ${form.name}.\nAssunto: ${form.topic}.\n\n${form.message}`;

    // ===== Conversão GTM/Google Ads (mesma do quiz) =====
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const w = window as any;
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: "whatsapp_click_prev",
        prev_context: "contato_form",
        prev_topic: form.topic,
      });
    } catch (e) {
      console.warn("[prev] dataLayer push failed", e);
    }

    window.open(whatsappLink(msg), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const cityKnown = !LAWYER.city.includes("{");
  const addressKnown = LAWYER.addressLine.length > 0 && !LAWYER.addressLine.includes("{");

  return (
    <>
      <Helmet>
        <title>Contato — Advogado Previdenciário</title>
        <meta
          name="description"
          content="Entre em contato pelo WhatsApp, e-mail ou formulário para uma primeira análise do seu caso previdenciário."
        />
        <link rel="canonical" href="https://riccioadvocacia.online/prev/contato" />
      </Helmet>

      <PrevLayout ctaMessage={WHATSAPP_MESSAGES.contato}>
        {/* HERO — Editorial Trust Split */}
        <PrevHeroSplit
          breadcrumb="Contato"
          heroTitle={
            <>
              Vamos conversar sobre{" "}
              <span className="italic text-prev-gold">o seu caso</span>.
            </>
          }
          heroSubtitle="O caminho mais direto é o WhatsApp. Se preferir, preencha o formulário abaixo: a mensagem também segue para o WhatsApp do escritório."
          quizKey="contato"
          whatsappButtonText="Falar pelo WhatsApp agora"
        />


        {/* CARDS DE CONTATO — grid editorial sem cantos arredondados */}
        <section className="py-14 md:py-32 bg-prev-beige">
          <div className="max-w-5xl mx-auto px-5">
            <div className="grid md:grid-cols-3 gap-px bg-prev-navy/10 border border-prev-navy/10 mb-20">
              {/* WhatsApp */}
              <motion.a
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                href={whatsappLink(WHATSAPP_MESSAGES.contato)}
                onClick={() => trackWhatsappClick("whatsapp_click_prev", "contato_link")}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-prev-beige p-8 hover:bg-white transition-colors duration-500"
              >
                <MessageCircle className="w-7 h-7 text-prev-gold mb-6 group-hover:scale-110 transition-transform duration-500" strokeWidth={1.2} />
                <h3 className="font-serif text-[1.35rem] text-prev-navy mb-2 leading-tight">WhatsApp</h3>
                <p className="text-[10px] uppercase tracking-[0.22em] text-prev-navy/55 mb-4 font-semibold">
                  Canal principal
                </p>
                <p className="text-prev-navy/72 text-[14.5px] leading-[1.7]">
                  Conte sua situação e veja quais são os próximos passos.
                </p>
              </motion.a>

              {/* Documentos (pelo WhatsApp: o e-mail do domínio antigo não recebe mensagens) */}
              <motion.a
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.08 }}
                href={whatsappLink("Olá! Já sou cliente do escritório e quero saber do meu processo.")}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-prev-beige p-8 hover:bg-white transition-colors duration-500"
              >
                <Mail className="w-7 h-7 text-prev-gold mb-6 group-hover:scale-110 transition-transform duration-500" strokeWidth={1.2} />
                <h3 className="font-serif text-[1.35rem] text-prev-navy mb-2 leading-tight">Já sou cliente</h3>
                <p className="text-[10px] uppercase tracking-[0.22em] text-prev-navy/55 mb-4 font-semibold">
                  Processo e documentos
                </p>
                <p className="text-prev-navy/72 text-[14.5px] leading-[1.7]">
                  Quer saber do seu processo ou enviar um documento? Fale por aqui, na mesma conversa.
                </p>
              </motion.a>

              {/* Atendimento */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.16 }}
                className="bg-prev-beige p-8"
              >
                <Clock className="w-7 h-7 text-prev-gold mb-6" strokeWidth={1.2} />
                <h3 className="font-serif text-[1.35rem] text-prev-navy mb-2 leading-tight">Atendimento</h3>
                <p className="text-[10px] uppercase tracking-[0.22em] text-prev-navy/55 mb-4 font-semibold">
                  Horário comercial
                </p>
                <p className="text-prev-navy/72 text-[14.5px] leading-[1.7]">
                  {LAWYER.businessHours}
                  {cityKnown && (
                    <span className="block mt-3 text-prev-navy/55 text-xs">
                      <MapPin className="inline-block w-3.5 h-3.5 mr-1" strokeWidth={1.5} />
                      {addressKnown ? LAWYER.addressLine : "Online em toda a Bahia"}
                    </span>
                  )}
                </p>
              </motion.div>
            </div>

            {/* Formulário editorial */}
            <div className="bg-white p-8 sm:p-12 border border-prev-navy/10">
              <div className="max-w-2xl mx-auto">
                <span className="prev-eyebrow mb-4">Ou deixe sua mensagem</span>
                <h2 className="font-serif text-3xl sm:text-4xl text-prev-navy leading-[1.05] mb-3 mt-3">
                  Preencha o formulário
                </h2>
                <p className="text-prev-navy/65 mb-10 text-[15px] leading-relaxed">
                  Ao enviar, sua mensagem é direcionada para nosso WhatsApp.
                </p>


                {submitted ? (
                  <div className="text-center py-10">
                    <div className="w-16 h-16 mx-auto rounded-full bg-prev-gold/15 flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-8 h-8 text-prev-navy" strokeWidth={1.5} />
                    </div>
                    <h3 className="font-serif text-xl text-prev-navy mb-2">
                      Sua mensagem foi encaminhada
                    </h3>
                    <p className="text-prev-navy/65 text-sm">
                      Se a janela do WhatsApp não abriu, verifique o bloqueador
                      de popup ou{" "}
                      <a
                        href={whatsappLink(WHATSAPP_MESSAGES.contato)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-prev-navy"
                      >
                        clique aqui
                      </a>
                      .
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-xs text-prev-navy/70 font-medium block mb-2">
                          Seu nome
                        </label>
                        <input
                          required
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-lg border border-prev-navy/15 bg-white text-prev-navy placeholder:text-prev-navy/30 focus:outline-none focus:border-prev-gold focus:ring-2 focus:ring-prev-gold/20"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-prev-navy/70 font-medium block mb-2">
                          Telefone (com DDD)
                        </label>
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="(71) 99999-9999"
                          className="w-full px-4 py-2.5 rounded-lg border border-prev-navy/15 bg-white text-prev-navy placeholder:text-prev-navy/30 focus:outline-none focus:border-prev-gold focus:ring-2 focus:ring-prev-gold/20"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-prev-navy/70 font-medium block mb-2">
                        Assunto
                      </label>
                      <select
                        value={form.topic}
                        onChange={(e) => setForm({ ...form, topic: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-prev-navy/15 bg-white text-prev-navy focus:outline-none focus:border-prev-gold focus:ring-2 focus:ring-prev-gold/20"
                      >
                        <option value="aposentadoria">Aposentadoria</option>
                        <option value="auxilio-doenca">Auxílio-Doença</option>
                        <option value="invalidez">Aposentadoria por Invalidez</option>
                        <option value="bpc-loas">BPC / LOAS</option>
                        <option value="outro">Outro assunto previdenciário</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs text-prev-navy/70 font-medium block mb-2">
                        Conte rapidamente seu caso
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Quando começou a trabalhar, idade aproximada, situação atual..."
                        className="w-full px-4 py-2.5 rounded-lg border border-prev-navy/15 bg-white text-prev-navy placeholder:text-prev-navy/30 focus:outline-none focus:border-prev-gold focus:ring-2 focus:ring-prev-gold/20 resize-none"
                      />
                    </div>

                    <p className="text-xs text-prev-navy/50 leading-relaxed">
                      Ao enviar, você concorda com nossa{" "}
                      <a href="/privacidade" className="underline">
                        Política de Privacidade
                      </a>
                      . Seus dados são tratados em conformidade com a LGPD e
                      utilizados exclusivamente para retorno sobre seu caso.
                    </p>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1FB855] text-white px-7 py-4 rounded-full font-semibold text-base shadow-lg shadow-[#25D366]/30 transition-all hover:-translate-y-0.5"
                    >
                      <MessageCircle className="w-5 h-5" strokeWidth={2.2} />
                      Enviar pelo WhatsApp
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* NOSSA EQUIPE */}
        <PrevTeam />

        {/* DEFENDEMOS SEUS DIREITOS */}
        <PrevCredibility />

        {/* FAQ */}
        <PrevFaq items={PREV_FAQ_GERAL} />
      </PrevLayout>
    </>
  );
}
