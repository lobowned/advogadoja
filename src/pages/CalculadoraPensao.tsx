import { Helmet } from "react-helmet-async";
import { falarPeloWhatsapp } from "@/lib/falar-whatsapp";
import { Users, MessageCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import AlimonyCalculator from "@/components/calculators/AlimonyCalculator";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { calculatorSchemas, getWebApplicationSchema, getFAQPageSchema, getBreadcrumbSchema, tituloDaCalculadora } from "@/data/calculator-schemas";
import RelatedContent from "@/components/RelatedContent";
import CalculatorFaq from "@/components/CalculatorFaq";

const CalculadoraPensao = () => {
  const scrollToChat = () => {
    falarPeloWhatsapp("geral", "calculadora_pensao_rodape", "Olá! Fiz uma simulação na calculadora do site e quero conversar sobre o meu caso.");
  };

  const webAppSchema = getWebApplicationSchema("pensao");
  const faqSchema = getFAQPageSchema("pensao");
  const breadcrumbSchema = getBreadcrumbSchema("pensao");

  return (
    <>
      <Helmet>
        <title>{tituloDaCalculadora(calculatorSchemas["pensao"])}</title>
        <meta name="description" content={calculatorSchemas["pensao"].description} />
        <meta name="keywords" content="calculadora pensão alimentícia, calcular pensão filhos, valor pensão, direito família, alimentos" />
        <link rel="canonical" href="https://riccioadvocacia.online/calculadora-pensao" />
        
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
        {/* Hero Section */}
        <section className="painel-topo py-8 md:py-12 bg-gradient-to-b from-amber-500/10 to-background">
          <div className="container mx-auto px-4">
            <BreadcrumbNav 
              items={[
                { label: "Início", href: "/" },
                { label: "Calculadoras", href: "/calculadoras" },
                { label: "Pensão Alimentícia" }
              ]}
              className="mb-6"
            />

            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-1">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-500 hidden md:flex items-center justify-center mb-6">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                  Calculadora de <span className="text-amber-600">Pensão Alimentícia</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-6">
                  Descubra o valor estimado da pensão alimentícia baseado na renda 
                  e nas necessidades dos dependentes.
                </p>

                <div className="hidden md:flex flex-wrap gap-3 mb-6">
                  {["% sobre Renda", "Múltiplos Filhos", "Custos Especiais", "13ª Pensão", "Valor Anual"].map((item) => (
                    <span 
                      key={item}
                      className="inline-flex items-center gap-1 text-sm bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 px-3 py-1 rounded-full"
                    >
                      <CheckCircle className="w-3 h-3" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <Card className="hidden md:block p-4 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 md:max-w-xs">
                <h3 className="font-semibold text-amber-800 dark:text-amber-200 mb-2">
                  Você Sabia?
                </h3>
                <p className="text-sm text-amber-700 dark:text-amber-300">
                  A pensão alimentícia é um direito constitucional. Mesmo desempregado, 
                  o alimentante deve contribuir com base no salário mínimo.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Calculator Section */}
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <AlimonyCalculator />
              {/* No celular a dica vem depois da conta, para o primeiro campo aparecer logo */}
              <Card className="md:hidden mt-6 p-4 bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800">
                <h3 className="font-semibold text-amber-800 dark:text-amber-200 mb-2">
                  Você Sabia?
                </h3>
                <p className="text-sm text-amber-700 dark:text-amber-300">
                  A pensão alimentícia é um direito constitucional. Mesmo desempregado, 
                  o alimentante deve contribuir com base no salário mínimo.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Info Section */}
        <section className="py-8 md:py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold mb-6">Seus Direitos sobre Pensão Alimentícia</h2>
              
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="p-5">
                  <h3 className="font-semibold mb-2">Como é definida?</h3>
                  <p className="text-sm text-muted-foreground">
                    A pensão é fixada conforme a necessidade de quem recebe e a possibilidade de quem 
                    paga. A situação de filhos maiores é analisada caso a caso.
                  </p>
                </Card>
                
                <Card className="p-5">
                  <h3 className="font-semibold mb-2">Como é Calculado?</h3>
                  <p className="text-sm text-muted-foreground">
                    O juiz considera as necessidades do alimentando e as possibilidades 
                    do alimentante. Não há percentual fixo na lei; o valor é definido caso a caso.
                  </p>
                </Card>
                
                <Card className="p-5">
                  <h3 className="font-semibold mb-2">Pode ser Alterado?</h3>
                  <p className="text-sm text-muted-foreground">
                    Sim! Se houver mudança na situação financeira de qualquer das partes, 
                    pode-se entrar com ação de revisão de alimentos.
                  </p>
                </Card>
                
                <Card className="p-5">
                  <h3 className="font-semibold mb-2">E se Não Pagar?</h3>
                  <p className="text-sm text-muted-foreground">
                    A lei prevê meios de cobrança da dívida alimentar, como penhora de bens e, em certos 
                    casos, prisão civil. O caminho depende do caso.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <Card className="max-w-3xl mx-auto p-8 text-center bg-gradient-to-br from-amber-500/10 to-amber-500/10 border-amber-200 dark:border-amber-800">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Precisa de ajuda com pensão alimentícia?
              </h2>
              <p className="text-muted-foreground mb-6">
                O Dr. Gilberto Riccio (OAB/BA 46.638) pode analisar o seu caso
                e orientar sobre o pedido de pensão para você ou seus filhos.
              </p>
              <Button onClick={scrollToChat} size="lg" className="gap-2 bg-[#1faa59] hover:bg-[#1b9750] text-white">
                <MessageCircle className="w-5 h-5" />
                Falar com Advogado de Família
              </Button>
            </Card>
          </div>
        </section>

        <CalculatorFaq id="pensao" />

        {/* Related Content */}
        <RelatedContent currentType="calculator" nicheId="familia" />
      </main>
    </>
  );
};

export default CalculadoraPensao;
