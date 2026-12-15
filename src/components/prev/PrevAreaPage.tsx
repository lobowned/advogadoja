import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle } from "lucide-react";

import PrevLayout from "./PrevLayout";
import PrevComoFunciona from "./PrevComoFunciona";
import PrevFaq from "./PrevFaq";
import PrevTeam from "./PrevTeam";
import PrevCredibility from "./PrevCredibility";
import PrevWhatsappButton from "./PrevWhatsappButton";
import PrevHeroSplit from "./PrevHeroSplit";
import { AREAS, PrevAreaProvider, type AreaKey } from "./PrevAreaContext";


interface FaqItem {
  q: string;
  a: string;
}

interface StatItem {
  number: string;
  label: string;
}

interface TrustRow {
  label: string;
  value: string;
}

interface PrevAreaPageProps {
  // SEO
  metaTitle: string;
  metaDescription: string;
  canonicalPath: string;

  // Conteúdo
  breadcrumb: string;
  heroTitle: React.ReactNode;
  heroSubtitle: string;

  // Quiz
  /** Chave do quiz (corresponde ao slug). Se omitido, usa whatsappMessage diretamente. */
  quizKey?: string;
  /** Paleta do quiz modal */
  palette?: "default" | "rose";

  // Stats (faixa logo abaixo do hero)
  stats?: [StatItem, StatItem, StatItem];

  // Quem pode pedir
  whoSectionTitle: string;
  whoItems: string[];

  // Documentos
  docsSectionTitle: string;
  docsItems: string[];

  // Erros comuns
  commonMistakes?: string[];

  // Estratégia
  strategyTitle: string;
  strategyText: string;

  // FAQ
  faq: FaqItem[];

  // WhatsApp
  whatsappMessage: string;
  whatsappButtonText?: string;

  // Hero trust card (opcionais com defaults)
  experienceYears?: string;
  trustRows?: TrustRow[];
  hideTrustCard?: boolean;
  /** Slug do advogado em lawyers.ts pra exibir no card de autoridade do hero */
  lawyerId?: string;

  /** Área da página: troca cabeçalho, rodapé e textos fixos. Padrão: previdenciário. */
  area?: AreaKey;
  /** Título do bloco de erros comuns (o padrão fala do INSS). */
  mistakesTitle?: React.ReactNode;
  /** Frase do bloco final, acima do botão. */
  finalText?: string;
  /** Artigos do site sobre o mesmo assunto, para quem ainda quer ler antes de conversar. */
  leiaTambem?: { href: string; label: string }[];
}


// Dúvidas de quem ainda não chamou — entram no fim do FAQ de toda página,
// sem repetir pergunta que a página já responde.
const FAQ_ANTES_DE_CHAMAR = [
  {
    q: "Quanto custa?",
    a: "Os honorários dependem do tipo de caso e são combinados por escrito antes de qualquer ação, depois que o Dr. Gilberto entende a sua situação.",
  },
  {
    q: "Preciso ir ao escritório?",
    a: "Não. O atendimento é feito por WhatsApp, ligação ou vídeo, para toda a Bahia. Os documentos são enviados por foto e assinados pelo celular.",
  },
  {
    q: "Preciso mandar documentos para começar?",
    a: "Não. Na primeira conversa basta contar o que aconteceu. Os documentos são pedidos depois, um a um, e a equipe ajuda a localizar o que faltar.",
  },
  {
    q: "Quem vai me atender?",
    a: "A primeira conversa é com a equipe do escritório, que organiza as informações do seu caso. A análise e a orientação jurídica são do Dr. Gilberto Riccio, OAB/BA 46.638.",
  },
  {
    q: "Como sei que estou falando com o escritório de verdade?",
    a: "O único WhatsApp do escritório é o (71) 99703-6269. O escritório nunca pede Pix para liberar benefício ou processo, nem a senha do gov.br.",
  },
];

const DEFAULT_TRUST_ROWS: TrustRow[] = [
  { label: "Atendimento Nacional", value: "100% Online" },
  { label: "Sigilo profissional", value: "Garantido" },
  { label: "Advogado responsável", value: "OAB/BA 46.638" },
];

export default function PrevAreaPage({
  metaTitle,
  metaDescription,
  canonicalPath,
  breadcrumb,
  heroTitle,
  heroSubtitle,
  quizKey,
  palette = "default",
  stats,
  commonMistakes,
  whoSectionTitle,
  whoItems,
  docsSectionTitle,
  docsItems,
  strategyTitle,
  strategyText,
  faq,
  whatsappMessage,
  whatsappButtonText = "Conversar agora pelo WhatsApp",
  experienceYears = "+10",
  trustRows = DEFAULT_TRUST_ROWS,
  hideTrustCard = false,
  lawyerId,
  area = "prev",
  mistakesTitle,
  finalText,
  leiaTambem,
}: PrevAreaPageProps) {

  return (
    <PrevAreaProvider value={AREAS[area]}>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={`https://riccioadvocacia.online${canonicalPath}`} />
      </Helmet>

      <PrevLayout ctaMessage={whatsappMessage} quizKey={quizKey} palette={palette}>
        {/* HERO — Editorial Trust Split */}
        <PrevHeroSplit
          breadcrumb={breadcrumb}
          heroTitle={heroTitle}
          heroSubtitle={heroSubtitle}
          quizKey={quizKey}
          palette={palette}
          whatsappButtonText={whatsappButtonText}
          lawyerId={lawyerId}
        />



        {/* STATS — faixa editorial */}
        {stats && (
          <section className="bg-prev-beige border-b border-prev-navy/8 py-10 sm:py-16">
            <div className="max-w-5xl mx-auto px-5">
              <div className="flex flex-col divide-y divide-prev-navy/10 sm:flex-row sm:divide-y-0 sm:divide-x sm:grid sm:grid-cols-3 sm:gap-8">
                {stats.map((s, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="flex items-baseline justify-between gap-4 py-4 sm:flex-col sm:items-center sm:justify-center sm:text-center sm:py-0 sm:px-6"
                  >
                    <div className="font-serif text-3xl sm:text-5xl lg:text-6xl text-prev-navy leading-none tnum sm:mb-3">
                      {s.number}
                    </div>
                    <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-prev-navy/60 leading-tight text-right sm:text-center max-w-[55%] sm:max-w-none">
                      {s.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* COMO FUNCIONA + sem documentos + contra golpe */}
        <PrevComoFunciona />

        {/* QUEM PODE PEDIR */}
        <section className="py-24 md:py-32 bg-white">
          <div className="max-w-5xl mx-auto px-5">
            <div className="grid md:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20">
              <div>
                <span className="prev-eyebrow mb-4">Quem se enquadra</span>
                <h2 className="font-serif text-4xl lg:text-5xl text-prev-navy leading-[1.05] mt-3">
                  {whoSectionTitle}
                </h2>
              </div>
              <ul className="space-y-5 pt-2">
                {whoItems.map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="flex items-start gap-4 pb-5 border-b border-prev-navy/8 last:border-0"
                  >
                    <CheckCircle2 className="w-5 h-5 text-prev-gold flex-shrink-0 mt-1" strokeWidth={1.2} />
                    <span className="text-prev-navy/80 leading-[1.7] text-[16px]">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* DOCUMENTOS */}
        <section className="py-24 md:py-32 bg-prev-beige">
          <div className="max-w-5xl mx-auto px-5">
            <div className="grid md:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20">
              <div>
                <span className="prev-eyebrow mb-4">Documentação inicial</span>
                <h2 className="font-serif text-4xl lg:text-5xl text-prev-navy leading-[1.05] mb-6 mt-3">
                  {docsSectionTitle}
                </h2>
                <p className="text-prev-navy/65 leading-[1.7] text-[15.5px]">
                  Esses são pontos de partida — outros documentos podem ser
                  pedidos conforme o caso. Não se preocupe se faltar algum:
                  ajudamos a localizar.
                </p>
              </div>
              <ul className="grid sm:grid-cols-2 gap-3 self-start">
                {docsItems.map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="flex items-start gap-3 bg-white border border-prev-navy/8 px-4 py-3.5 hover:border-prev-gold/40 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-prev-gold flex-shrink-0 mt-1" strokeWidth={1.4} />
                    <span className="text-prev-navy/80 text-[14.5px] leading-relaxed">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ESTRATÉGIA — coluna estreita editorial com aspas decorativas */}
        <section className="py-24 md:py-32 bg-white relative overflow-hidden">
          <div
            aria-hidden
            className="absolute top-16 left-1/2 -translate-x-[24rem] prev-quote-mark hidden md:block"
          >
            "
          </div>
          <div className="max-w-2xl mx-auto px-5 relative">
            <span className="prev-eyebrow mb-4">Como agimos</span>
            <h2 className="font-serif text-4xl lg:text-5xl text-prev-navy leading-[1.05] mb-8 mt-3">
              {strategyTitle}
            </h2>
            <div className="text-prev-navy/78 leading-[1.85] text-[17px] space-y-5">
              {strategyText.split("\n\n").map((para, idx) => (
                <p key={idx} className={idx === 0 ? "prev-dropcap" : ""}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* ERROS COMUNS — cards numerados editoriais */}
        {commonMistakes && commonMistakes.length > 0 && (
          <section className="py-24 md:py-32 bg-prev-navy text-prev-beige relative overflow-hidden">
            <div
              aria-hidden
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, #F5F1EA 1px, transparent 0)",
                backgroundSize: "32px 32px",
              }}
            />
            <div className="max-w-5xl mx-auto px-5 relative">
              <div className="max-w-2xl mb-14">
                <span className="prev-eyebrow mb-4">Erros que custam caro</span>
                <h2 className="font-serif text-4xl sm:text-5xl leading-[1.05] mt-3">
                  {mistakesTitle ?? (
                    <>
                      O que faz o INSS{" "}
                      <span className="italic text-prev-gold">negar</span> (e como
                      evitar)
                    </>
                  )}
                </h2>
              </div>
              <ul className="grid sm:grid-cols-2 gap-2 sm:gap-px bg-prev-beige/10">
                {commonMistakes.map((mistake, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className="bg-prev-navy p-7 border-l-2 border-prev-gold flex gap-5"
                  >
                    <span className="font-serif text-prev-gold/80 text-3xl leading-none tnum flex-shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-prev-beige/85 leading-[1.7] text-[15px]">
                      {mistake}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* NOSSA EQUIPE */}
        <PrevTeam />

        {/* DEFENDEMOS SEUS DIREITOS */}
        <PrevCredibility />

        {/* FAQ */}
        <PrevFaq items={[...faq, ...FAQ_ANTES_DE_CHAMAR.filter((x) => !faq.some((f) => f.q === x.q))]} />

        {leiaTambem && leiaTambem.length > 0 && (
          <section className="bg-white py-10 border-t border-prev-navy/10">
            <div className="max-w-3xl mx-auto px-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-prev-gold font-semibold mb-4">Leia também</p>
              <ul className="space-y-3">
                {leiaTambem.map((l) => (
                  <li key={l.href}>
                    <Link to={l.href} className="text-prev-navy underline underline-offset-4 decoration-prev-gold/60 hover:decoration-prev-gold text-base leading-relaxed">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* CTA FINAL editorial */}
        <section className="py-24 md:py-32 bg-prev-beige relative overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.025]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, #0B1B2B 1px, transparent 0)",
              backgroundSize: "28px 28px",
            }}
          />
          <div className="max-w-2xl mx-auto px-5 text-center relative">
            <span className="prev-eyebrow mb-4 justify-center">Próximo passo</span>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-prev-navy leading-[1.02] mb-6 mt-3">
              Conte o <span className="italic text-prev-gold">seu caso</span>.
            </h2>
            <p className="text-prev-navy/72 text-lg mb-10 leading-[1.7] max-w-lg mx-auto">
              {finalText ??
                "Conte a sua situação: se já pediu, se pretende pedir, se foi negado. O escritório explica o caminho."}
            </p>
            <PrevWhatsappButton
              quizKey={quizKey || ""}
              palette={palette}
              className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1FB855] text-white px-9 py-4 rounded-full font-semibold text-lg shadow-xl shadow-[#25D366]/30 transition-all hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5" strokeWidth={2.2} />
              Falar agora pelo WhatsApp
            </PrevWhatsappButton>
            <p className="text-xs text-prev-navy/70 mt-5 tracking-wide">
              Atendimento online pelo WhatsApp · Sigilo profissional
            </p>
          </div>
        </section>
      </PrevLayout>
    </PrevAreaProvider>
  );
}
