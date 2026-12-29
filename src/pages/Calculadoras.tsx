import { Helmet } from "react-helmet-async";
import { falarPeloWhatsapp } from "@/lib/falar-whatsapp";
import { Link } from "react-router-dom";
import PageTransition from "@/components/motion/PageTransition";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Briefcase, Users, Calculator, ArrowRight, MessageCircle, Clock, Scale, TrendingUp, Home, Building2, Wallet, Heart, Stethoscope, HandHeart, ScrollText, ShieldAlert, Car, Plane, AlertCircle, Receipt, HeartPulse, Shield, type LucideIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import {
  CALCULADORAS_CONTATO,
  CALCULADORAS_DESCRICAO,
  CALCULADORAS_INDICE,
  CALCULADORAS_INTRO,
  CALCULADORAS_TITULO,
  PERGUNTAS_CALCULADORAS,
  listaDeCalculadorasLd,
} from "@/data/calculadoras-indice";
import { BackButton } from "@/components/BackButton";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";

// Ícone e cores de cada calculadora. A lista, os nomes, as descrições e os textos da página ficam em
// src/data/calculadoras-indice.ts, que também monta o HTML pronto que o Google lê (item 154 do SEO-LOOP).
const VISUAL: Record<string, { icon: LucideIcon; color: string; bgLight: string }> = {
  trabalhista: { icon: Briefcase, color: "from-amber-500 to-orange-500", bgLight: "bg-amber-50 dark:bg-amber-950/20" },
  "horas-extras": { icon: Clock, color: "from-amber-500 to-orange-500", bgLight: "bg-amber-50 dark:bg-amber-950/20" },
  "seguro-desemprego": { icon: Briefcase, color: "from-amber-500 to-orange-500", bgLight: "bg-amber-50 dark:bg-amber-950/20" },
  fgts: { icon: Wallet, color: "from-amber-500 to-orange-500", bgLight: "bg-amber-50 dark:bg-amber-950/20" },
  insalubridade: { icon: ShieldAlert, color: "from-amber-500 to-orange-500", bgLight: "bg-amber-50 dark:bg-amber-950/20" },
  pensao: { icon: Users, color: "from-blue-500 to-indigo-500", bgLight: "bg-blue-50 dark:bg-blue-950/20" },
  partilha: { icon: Home, color: "from-blue-500 to-cyan-500", bgLight: "bg-blue-50 dark:bg-blue-950/20" },
  aposentadoria: { icon: Calculator, color: "from-emerald-500 to-teal-500", bgLight: "bg-emerald-50 dark:bg-emerald-950/20" },
  "pensao-morte": { icon: Heart, color: "from-emerald-500 to-teal-500", bgLight: "bg-emerald-50 dark:bg-emerald-950/20" },
  "auxilio-doenca": { icon: Stethoscope, color: "from-emerald-500 to-teal-500", bgLight: "bg-emerald-50 dark:bg-emerald-950/20" },
  "bpc-loas": { icon: HandHeart, color: "from-emerald-500 to-teal-500", bgLight: "bg-emerald-50 dark:bg-emerald-950/20" },
  "atualizacao-divida": { icon: TrendingUp, color: "from-red-500 to-orange-500", bgLight: "bg-red-50 dark:bg-red-950/20" },
  aluguel: { icon: Building2, color: "from-yellow-500 to-amber-500", bgLight: "bg-yellow-50 dark:bg-yellow-950/20" },
  "devolucao-dobro": { icon: Receipt, color: "from-orange-500 to-amber-500", bgLight: "bg-orange-50 dark:bg-orange-950/20" },
};
const VISUAL_PADRAO = { icon: Calculator, color: "from-emerald-500 to-teal-500", bgLight: "bg-muted/40" };
const calculadoras = CALCULADORAS_INDICE.map((c) => ({ ...c, ...(VISUAL[c.id] ?? VISUAL_PADRAO) }));

const Calculadoras = () => {
  const scrollToChat = () => {
    falarPeloWhatsapp("geral", "calculadoras_rodape", "Olá! Fiz uma simulação na calculadora do site e quero conversar sobre o meu caso.");
  };

  const itemListSchema = listaDeCalculadorasLd();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Início",
        "item": "https://riccioadvocacia.online"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Calculadoras",
        "item": "https://riccioadvocacia.online/calculadoras"
      }
    ]
  };

  return (
    <PageTransition variant="fade">
      <Helmet>
        <title>{CALCULADORAS_TITULO}</title>
        <meta name="description" content={CALCULADORAS_DESCRICAO} />
        <meta name="keywords" content="calculadora trabalhista, calculadora pensão alimentícia, calcular rescisão, verbas rescisórias, direitos trabalhistas" />
        <link rel="canonical" href="https://riccioadvocacia.online/calculadoras" />
        <script type="application/ld+json">{JSON.stringify(itemListSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <Navbar onCtaClick={scrollToChat} />

      <main className="min-h-screen bg-background pt-20">
        {/* Hero Section */}
        <section className="py-12 md:py-20 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4">
            <BreadcrumbNav 
              items={[
                { label: "Início", href: "/" },
                { label: "Calculadoras" }
              ]}
              className="mb-6"
            />
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Calculator className="w-4 h-4" />
                Ferramentas de cálculo
              </div>
              <h1 className="text-3xl md:text-5xl font-bold mb-4">
                Calculadoras de <span className="text-primary">Direitos</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                {CALCULADORAS_INTRO}
              </p>
            </div>
          </div>
        </section>

        {/* Calculadoras Grid */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
              {calculadoras.map((calc) => (
                <Card 
                  key={calc.id} 
                  className={`p-6 md:p-8 ${calc.bgLight} border-2 hover:shadow-lg transition-all group`}
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${calc.color} flex items-center justify-center mb-6`}>
                    <calc.icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h2 className="text-2xl font-bold mb-3">{calc.title}</h2>
                  <p className="text-muted-foreground mb-6">{calc.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {calc.features.map((feature) => (
                      <span 
                        key={feature}
                        className="text-xs bg-background/80 px-3 py-1 rounded-full border"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <Link to={calc.href}>
                    <Button className="w-full gap-2 group-hover:gap-3 transition-all">
                      Calcular Agora
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <Card className="max-w-3xl mx-auto p-8 text-center bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                {CALCULADORAS_CONTATO.titulo}
              </h2>
              <p className="text-muted-foreground mb-6">
                {CALCULADORAS_CONTATO.texto}
              </p>
              <Button onClick={scrollToChat} size="lg" className="gap-2 bg-[#1faa59] hover:bg-[#1b9750] text-white">
                <MessageCircle className="w-5 h-5" />
                Conversar pelo WhatsApp
              </Button>
            </Card>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold text-center mb-8">Perguntas Frequentes</h2>
              
              <div className="space-y-6">
                {PERGUNTAS_CALCULADORAS.map((p) => (
                  <div key={p.pergunta} className="bg-card rounded-lg p-6 border">
                    <h3 className="font-semibold mb-2">{p.pergunta}</h3>
                    <p className="text-sm text-muted-foreground">{p.resposta}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default Calculadoras;
