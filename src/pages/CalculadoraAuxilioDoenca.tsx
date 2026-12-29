import { Helmet } from "react-helmet-async";
import { falarPeloWhatsapp } from "@/lib/falar-whatsapp";
import { Stethoscope } from "lucide-react";
import Navbar from "@/components/Navbar";
import SicknessAidCalculator from "@/components/calculators/SicknessAidCalculator";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { getWebApplicationSchema, getFAQPageSchema, getBreadcrumbSchema } from "@/data/calculator-schemas";
import RelatedContent from "@/components/RelatedContent";
import { ANO_SALARIO_MINIMO, ANO_TETO_INSS } from "@/data/valores-vigentes";

const CalculadoraAuxilioDoenca = () => {
  const scrollToChat = () => {
    falarPeloWhatsapp("prev", "calculadora_auxilio_doenca_rodape", "Olá! Fiz uma simulação na calculadora do INSS do site e quero conversar sobre o meu caso.");
  };

  const webAppSchema = getWebApplicationSchema("auxilio-doenca");
  const faqSchema = getFAQPageSchema("auxilio-doenca");
  const breadcrumbSchema = getBreadcrumbSchema("auxilio-doenca");

  return (
    <>
      <Helmet>
        <title>{`Calculadora de Auxílio-Doença ${ANO_SALARIO_MINIMO}: valor do benefício`}</title>
        <meta name="description" content={`Calcule o valor estimado do auxílio-doença (benefício por incapacidade temporária) do INSS, com o piso (salário mínimo de ${ANO_SALARIO_MINIMO}) e o teto de ${ANO_TETO_INSS}. Comum e acidentário.`} />
        <meta name="keywords" content="calculadora auxílio doença, auxílio doença inss, valor auxílio doença, benefício incapacidade inss" />
        <link rel="canonical" href="https://riccioadvocacia.online/calculadora-auxilio-doenca" />
        {webAppSchema && <script type="application/ld+json">{JSON.stringify(webAppSchema)}</script>}
        {faqSchema && <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>}
        {breadcrumbSchema && <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>}
      </Helmet>

      <Navbar onCtaClick={scrollToChat} />

      <main className="min-h-screen bg-background pt-20">
        <section className="py-8 md:py-12 bg-gradient-to-b from-emerald-500/10 to-background">
          <div className="container mx-auto px-4">
            <BreadcrumbNav 
              items={[
                { label: "Início", href: "/" },
                { label: "Calculadoras", href: "/calculadoras" },
                { label: "Auxílio-Doença" }
              ]}
              className="mb-4"
            />
            
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                <Stethoscope className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl md:text-4xl font-bold">
                  Calculadora de Auxílio-Doença
                </h1>
                <p className="text-muted-foreground">
                  Estime o valor do benefício por incapacidade
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4 max-w-3xl">
            <SicknessAidCalculator />
          </div>
        </section>

        {/* Related Content */}
        <RelatedContent currentType="calculator" nicheId="previdenciario" />
      </main>
    </>
  );
};

export default CalculadoraAuxilioDoenca;
