import React from "react";
import { trackWhatsappClick } from "@/lib/whatsapp-track";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  MessageCircle,
  Briefcase,
  Clock,
  AlertTriangle,
  Heart,
  UserX,
  Baby,
  Building2,
} from "lucide-react";
import { m, useReducedMotion } from "framer-motion";
import PageTransition from "@/components/motion/PageTransition";
import Navbar from "@/components/Navbar";

const WHATSAPP_NUMBER = "5571996335109";

const createWhatsAppLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// Problemas + Casos Especiais unificados (6 cards principais)
const problems = [
  {
    icon: Briefcase,
    title: "Demissão sem Justa Causa",
    description: "Verbas rescisórias, FGTS + 40%, aviso prévio",
  },
  {
    icon: Clock,
    title: "Horas Extras Não Pagas",
    description: "Últimos 5 anos podem ser cobrados",
  },
  {
    icon: Heart,
    title: "Acidente de Trabalho",
    description: "Indenização por danos, estabilidade, pensão",
  },
  {
    icon: Building2,
    title: "Pejotização Forçada",
    description: "PJ que na prática era CLT tem direitos",
  },
  {
    icon: Baby,
    title: "Gestante Demitida",
    description: "Estabilidade até 5 meses após o parto",
  },
  {
    icon: UserX,
    title: "Demissão Discriminatória",
    description: "Por doença, idade, deficiência ou gravidez",
  },
];


const faqs = [
  {
    question: "Quanto tempo tenho para entrar com ação trabalhista?",
    answer: "Você tem até 2 anos após o fim do contrato para entrar com a ação e pode cobrar os direitos dos 5 anos anteriores à data em que a ação é proposta (CF, art. 7º, XXIX).",
  },
  {
    question: "Preciso pagar algo para iniciar a ação?",
    answer: "Os honorários dependem do tipo de caso e são combinados por escrito antes de qualquer ação.",
  },
  {
    question: "Quanto tempo demora um processo trabalhista?",
    answer: "Depende da Vara e do caso; costuma levar de meses a alguns anos. Um acordo entre as partes pode encerrar o processo antes.",
  },
  {
    question: "Quais documentos preciso?",
    answer: "CTPS, holerites, contrato de trabalho e termo de rescisão. Não tem todos? Orientamos você.",
  },
];

const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LegalService",
      "@id": "https://riccioadvocacia.online/advogado-trabalhista-online#service",
      "name": "Advogado Trabalhista Online - Riccio Advocacia",
      "description": "Advogado trabalhista que atua em demissão, horas extras, assédio moral e acidente de trabalho. Atendimento online. OAB/BA 46.638.",
      "url": "https://riccioadvocacia.online/advogado-trabalhista-online",
      "telephone": "+55 71 99633-5109",
      "areaServed": { "@type": "Country", "name": "Brasil" },
      "serviceType": ["Direito Trabalhista", "Ação Trabalhista"],
    },
    {
      "@type": "FAQPage",
      "@id": "https://riccioadvocacia.online/advogado-trabalhista-online#faq",
      "mainEntity": faqs.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
      }))
    },
  ]
};

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
};

const TrabalhistaLanding = () => {
  const prefersReducedMotion = useReducedMotion();
  const MotionSection = prefersReducedMotion ? 'section' : m.section;
  const MotionDiv = prefersReducedMotion ? 'div' : m.div;


  return (
    <PageTransition>
      <Helmet>
        <title>Advogado Trabalhista Online | Demissão e Horas Extras</title>
        <meta name="description" content="Advogado trabalhista online para demissão, horas extras, pejotização e acidente de trabalho. Atendimento online. OAB/BA 46.638." />
        <link rel="canonical" href="https://riccioadvocacia.online/advogado-trabalhista-online" />
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      </Helmet>

      <div className="min-h-screen bg-black safe-bottom">
        {/* Header Minimalista - Preto com borda dourada - Mobile Optimized */}
        <Navbar />

        {/* Topo no padrão da página inicial: chamada direta e botão para o WhatsApp */}
        <section className="relative overflow-hidden bg-tinta text-claro">
          <video autoPlay muted loop playsInline preload="metadata" poster="/videos/hero-poster.jpg" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover opacity-30">
            <source media="(max-width: 767px)" src="/videos/hero-background-mobile.mp4" type="video/mp4" />
            <source src="/videos/hero-background.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-tinta via-tinta/85 to-tinta/40" aria-hidden="true" />
          <div className="relative z-10 container mx-auto px-5 pt-20 pb-12 md:pt-40 md:pb-24">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-sans font-semibold tracking-[0.22em] uppercase text-marca-clara mb-4 md:mb-6">
                <span className="h-px w-8 bg-marca-clara" />
                Direito do trabalho · OAB/BA 46.638
              </p>
              <h1 className="font-display font-medium text-[2.15rem] leading-[1.08] sm:text-6xl lg:text-7xl tracking-[-0.01em]">
                Demitido?{" "}
                <span className="block text-marca-clara">Entenda os seus direitos</span>
              </h1>
              <p className="mt-4 md:mt-6 text-base sm:text-xl leading-relaxed text-claro max-w-2xl font-sans">
                Rescisão que não fechou, trabalho sem carteira, horas extras, FGTS. Conte o que aconteceu pelo
                WhatsApp e a equipe do escritório explica os caminhos possíveis.
              </p>
              <div className="mt-6 md:mt-9">
                <a
                  onClick={() => trackWhatsappClick("whatsapp_click_trab", "landing_trabalhista")}
                  href={createWhatsAppLink("Olá! Preciso de orientação sobre meus direitos trabalhistas.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-3 min-h-[60px] px-8 rounded-md bg-[#1faa59] hover:bg-[#1b9750] text-white text-base font-sans font-semibold shadow-[0_10px_30px_-10px_rgba(31,170,89,0.7)] transition-colors"
                >
                  <MessageCircle className="h-5 w-5" />
                  Falar pelo WhatsApp
                </a>
              </div>
              <p className="mt-6 text-sm font-sans text-claro-2">
                A ação trabalhista tem prazo de 2 anos depois do fim do contrato (Constituição, art. 7º, XXIX).
                Atendimento online na Bahia, de segunda a sexta, das 8h às 18h.
              </p>
            </div>
          </div>
        </section>

        {/* Entrada para as duas páginas de atendimento (molde do /prev) */}
        <section className="py-10 sm:py-14 bg-black">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-xl sm:text-2xl font-bold text-white mb-6">
              Comece pelo que aconteceu com você
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
              <Link
                to="/trabalhista/demissao-verbas-rescisorias"
                className="block rounded-xl border border-marca-media/40 bg-zinc-900 p-5 sm:p-6 hover:border-marca-media transition-colors"
              >
                <span className="block text-lg font-semibold text-white mb-1">
                  Fui demitido e não recebi tudo
                </span>
                <span className="block text-sm text-zinc-300">
                  Rescisão atrasada ou menor, FGTS sem depósito, multa de 40%.
                </span>
                <span className="mt-3 inline-block text-sm font-semibold text-marca-media">
                  Ver como funciona
                </span>
              </Link>
              <Link
                to="/trabalhista/sem-carteira-assinada"
                className="block rounded-xl border border-marca-media/40 bg-zinc-900 p-5 sm:p-6 hover:border-marca-media transition-colors"
              >
                <span className="block text-lg font-semibold text-white mb-1">
                  Trabalhei sem carteira assinada
                </span>
                <span className="block text-sm text-zinc-300">
                  Reconhecimento do vínculo, registro na carteira e o que ficou sem pagar.
                </span>
                <span className="mt-3 inline-block text-sm font-semibold text-marca-media">
                  Ver como funciona
                </span>
              </Link>
            </div>
          </div>
        </section>


        {/* Problemas Grid - Mobile Cards */}
        <MotionSection 
          className="py-12 sm:py-16 md:py-20 bg-zinc-950"
          {...(!prefersReducedMotion && { initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-50px" }, variants: sectionVariants })}
        >
          <div className="container mx-auto px-4">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
                Qual é o Seu <span className="text-marca-media">Problema?</span>
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
                Atuamos nestas situações. Se a sua não está aqui, fale com a gente.
              </p>
            </div>

            <MotionDiv 
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto"
              {...(!prefersReducedMotion && { variants: staggerContainer, initial: "hidden", whileInView: "visible", viewport: { once: true } })}
            >
              {problems.map((problem, index) => (
                <MotionDiv key={index} {...(!prefersReducedMotion && { variants: itemVariants })}>
                  <div className="group block h-full">
                    <Card className="h-full bg-zinc-900 border-marca-media/20 hover:border-marca-media transition-all duration-300 hover:shadow-lg hover:shadow-marca-media/10 hover:-translate-y-1 active:scale-[0.98] border-l-4 border-l-marca-media">
                      <CardContent className="p-4 sm:p-6">
                        {/* Mobile: Layout vertical, Desktop: horizontal */}
                        <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
                          <div className="flex justify-center sm:justify-start">
                            <div className="p-2.5 sm:p-3 rounded-lg sm:rounded-xl bg-marca-media/10 text-marca-media group-hover:bg-marca-media group-hover:text-black transition-colors">
                              <problem.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                            </div>
                          </div>
                          <div className="flex-1 text-center sm:text-left">
                            <h3 className="font-semibold text-base sm:text-lg text-white mb-1">{problem.title}</h3>
                            <p className="text-xs sm:text-sm text-zinc-400 mb-2">{problem.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </MotionDiv>
              ))}
            </MotionDiv>

          </div>
        </MotionSection>


        {/* FAQ + CTA Final combinados - Touch-friendly */}
        <MotionSection 
          className="py-12 sm:py-16 md:py-20 bg-zinc-950"
          {...(!prefersReducedMotion && { initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-50px" }, variants: sectionVariants })}
        >
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 sm:mb-4">
                  Dúvidas <span className="text-marca-media">Frequentes</span>
                </h2>
              </div>

              <Accordion type="single" collapsible className="w-full mb-8 sm:mb-12">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} className="border-zinc-800">
                    <AccordionTrigger className="text-left text-white hover:text-marca-media py-4 sm:py-5 text-sm sm:text-base min-h-[56px] focus-visible:ring-2 focus-visible:ring-marca-media focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-zinc-400 pb-4 text-sm sm:text-base">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>

            </div>
          </div>
        </MotionSection>

        {/* Footer Simples - Responsivo */}
        <footer className="bg-black border-t border-zinc-900 py-6 sm:py-8 md:py-10 safe-bottom">
          <div className="container mx-auto px-4">
            <div className="flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
              <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
                <span className="font-semibold text-white/70 text-base sm:text-lg tracking-tight">Riccio Advocacia</span>
                <span className="text-zinc-400 text-xs sm:text-sm">Advocacia Trabalhista Online</span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-zinc-400">
                <Link to="/privacidade" className="hover:text-marca-media transition-colors active:scale-95">Privacidade</Link>
                <Link to="/termos-de-uso" className="hover:text-marca-media transition-colors active:scale-95">Termos</Link>
                <Link to="/calculadoras" className="hover:text-marca-media transition-colors active:scale-95">Calculadoras</Link>
              </div>
            </div>
            <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-zinc-900 text-center text-xs sm:text-sm text-zinc-400">
              © {new Date().getFullYear()} Riccio Advocacia · Dr. Gilberto Riccio, OAB/BA 46.638. Todos os direitos reservados.
            </div>
          </div>
        </footer>
      </div>
    </PageTransition>
  );
};

export default TrabalhistaLanding;
