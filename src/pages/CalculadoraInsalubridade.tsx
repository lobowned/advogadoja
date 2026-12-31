import { Helmet } from "react-helmet-async";
import { falarPeloWhatsapp } from "@/lib/falar-whatsapp";
import { ShieldAlert } from "lucide-react";
import Navbar from "@/components/Navbar";
import HazardPayCalculator from "@/components/calculators/HazardPayCalculator";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { calculatorSchemas, getWebApplicationSchema, getFAQPageSchema, getBreadcrumbSchema, tituloDaCalculadora } from "@/data/calculator-schemas";
import RelatedContent from "@/components/RelatedContent";
import CalculatorFaq from "@/components/CalculatorFaq";

const CalculadoraInsalubridade = () => {
  const scrollToChat = () => {
    falarPeloWhatsapp("trab", "calculadora_insalubridade_rodape", "Olá! Fiz uma simulação na calculadora trabalhista do site e quero conversar sobre o meu caso.");
  };

  const webAppSchema = getWebApplicationSchema("insalubridade");
  const faqSchema = getFAQPageSchema("insalubridade");
  const breadcrumbSchema = getBreadcrumbSchema("insalubridade");

  return (
    <>
      <Helmet>
        <title>{tituloDaCalculadora(calculatorSchemas.insalubridade)}</title>
        <meta name="description" content={calculatorSchemas.insalubridade.description} />
        <meta name="keywords" content="calculadora insalubridade, calculadora periculosidade, adicional insalubridade, adicional periculosidade, graus insalubridade" />
        <link rel="canonical" href="https://riccioadvocacia.online/calculadora-insalubridade" />
        {webAppSchema && <script type="application/ld+json">{JSON.stringify(webAppSchema)}</script>}
        {faqSchema && <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>}
        {breadcrumbSchema && <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>}
      </Helmet>

      <Navbar onCtaClick={scrollToChat} />

      <main className="min-h-screen bg-background pt-20">
        <section className="painel-topo py-8 md:py-12 bg-gradient-to-b from-amber-500/10 to-background">
          <div className="container mx-auto px-4">
            <BreadcrumbNav 
              items={[
                { label: "Início", href: "/" },
                { label: "Calculadoras", href: "/calculadoras" },
                { label: "Insalubridade/Periculosidade" }
              ]}
              className="mb-4"
            />
            
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                <ShieldAlert className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl md:text-4xl font-bold">
                  Calculadora de Insalubridade/Periculosidade
                </h1>
                <p className="text-muted-foreground">
                  Calcule o adicional para trabalho em condições de risco
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4 max-w-3xl">
            <HazardPayCalculator />
          </div>
        </section>

        <CalculatorFaq id="insalubridade" />

        {/* Related Content */}
        <RelatedContent currentType="calculator" nicheId="trabalhista" />
      </main>
    </>
  );
};

export default CalculadoraInsalubridade;
