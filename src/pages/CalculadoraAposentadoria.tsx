import { Helmet } from "react-helmet-async";
import { falarPeloWhatsapp } from "@/lib/falar-whatsapp";
import { MessageCircle, Clock, Calculator, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import RetirementCalculator from "@/components/calculators/RetirementCalculator";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { calculatorSchemas, getWebApplicationSchema, getFAQPageSchema, getBreadcrumbSchema, tituloDaCalculadora } from "@/data/calculator-schemas";
import RelatedContent from "@/components/RelatedContent";
import CalculatorFaq from "@/components/CalculatorFaq";

const CalculadoraAposentadoria = () => {
  const scrollToChat = () => {
    falarPeloWhatsapp("prev", "calculadora_aposentadoria_rodape", "Olá! Fiz uma simulação na calculadora do INSS do site e quero conversar sobre o meu caso.");
  };

  const webAppSchema = getWebApplicationSchema("aposentadoria");
  const faqSchema = getFAQPageSchema("aposentadoria");
  const breadcrumbSchema = getBreadcrumbSchema("aposentadoria");

  return (
    <>
      <Helmet>
        <title>{tituloDaCalculadora(calculatorSchemas.aposentadoria)}</title>
        <meta 
          name="description" 
          content={calculatorSchemas.aposentadoria.description}
        />
        <meta name="keywords" content="calculadora aposentadoria, INSS, reforma previdência, tempo contribuição, idade mínima, benefício INSS" />
        <link rel="canonical" href="https://riccioadvocacia.online/calculadora-aposentadoria" />
        {webAppSchema && (
          <script type="application/ld+json">
            {JSON.stringify(webAppSchema)}
          </script>
        )}
        {faqSchema && (
          <script type="application/ld+json">
            {JSON.stringify(faqSchema)}
          </script>
        )}
        {breadcrumbSchema && (
          <script type="application/ld+json">
            {JSON.stringify(breadcrumbSchema)}
          </script>
        )}
      </Helmet>

      <Navbar onCtaClick={scrollToChat} />

      <main className="min-h-screen bg-background pt-20">
        <section className="painel-topo py-12 md:py-20 bg-gradient-to-b from-amber-500/10 to-background">
          <div className="container mx-auto px-4">
            <BreadcrumbNav 
              items={[
                { label: "Início", href: "/" },
                { label: "Calculadoras", href: "/calculadoras" },
                { label: "Aposentadoria" }
              ]}
              className="mb-8"
            />
            <div className="text-center max-w-3xl mx-auto mb-4 md:mb-12">
              <div className="hidden md:inline-flex items-center gap-2 bg-amber-500/10 text-amber-600 dark:text-amber-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Calculator className="w-4 h-4" />
                Previdenciário
              </div>
              <h1 className="text-3xl md:text-5xl font-bold mb-4">
                Calculadora de <span className="text-amber-500">Aposentadoria</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Verifique se você já pode se aposentar e estime o valor do seu benefício 
                com base nas regras atuais do INSS.
              </p>
            </div>

            <div className="hidden md:grid md:grid-cols-3 gap-4 max-w-3xl mx-auto mb-12">
              {[
                { icon: CheckCircle, text: "Regras pós-reforma 2019" },
                { icon: Clock, text: "Resultado instantâneo" },
                { icon: Calculator, text: "Sem cadastro" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <item.icon className="w-4 h-4 text-amber-500" />
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-xl mx-auto">
              <RetirementCalculator />
            </div>
          </div>
        </section>

        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <Card className="max-w-3xl mx-auto p-8 text-center bg-gradient-to-br from-amber-500/10 to-teal-500/5 border-amber-500/20">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Dúvidas sobre sua aposentadoria?
              </h2>
              <p className="text-muted-foreground mb-6">
                Conte o seu caso à equipe da Riccio Advocacia (OAB/BA 46.638) pelo WhatsApp e saiba o caminho e os documentos.
              </p>
              <Button onClick={scrollToChat} size="lg" className="gap-2 bg-[#1faa59] hover:bg-[#1b9750] text-white">
                <MessageCircle className="w-5 h-5" />
                Falar com Advogado Previdenciário
              </Button>
            </Card>
          </div>
        </section>

        <CalculatorFaq id="aposentadoria" />

        {/* Related Content */}
        <RelatedContent currentType="calculator" nicheId="previdenciario" />
      </main>
    </>
  );
};

export default CalculadoraAposentadoria;
