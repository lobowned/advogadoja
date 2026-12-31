import { Helmet } from "react-helmet-async";
import { falarPeloWhatsapp } from "@/lib/falar-whatsapp";
import { Link } from "react-router-dom";
import PageTransition from "@/components/motion/PageTransition";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Receipt, ShieldCheck, FileCheck, Scale, MessageCircle, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import DevolucaoEmDobroCalculator from "@/components/calculators/DevolucaoEmDobroCalculator";
import { BackButton } from "@/components/BackButton";
import RelatedContent from "@/components/RelatedContent";

const CalculadoraDevolucaoEmDobro = () => {
  const scrollToChat = () => {
    falarPeloWhatsapp("geral", "calculadora_devolucao_em_dobro_rodape", "Olá! Fiz uma simulação na calculadora do site e quero conversar sobre o meu caso.");
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Calculadora de Devolução em Dobro",
    "description": "Estime online a devolução em dobro por cobrança indevida, prevista no art. 42 do CDC.",
    "url": "https://riccioadvocacia.online/calculadora-devolucao-dobro",
    "applicationCategory": "FinanceApplication",
    "operatingSystem": "Web",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "BRL"
    }
  };

  // Perguntas da tela, do FAQPage e do HTML pronto (o plugin static-seo lê "question"/"answer" daqui).
  // Conferido no Planalto em 29/12/2026: CDC, arts. 27, 42 e 42-A (item 177 do SEO-LOOP). Até então a página
  // dizia que o prazo era de cinco anos contados do pagamento, o que a lei não diz: os cinco anos do art. 27
  // são os da reparação de danos por fato do produto ou do serviço.
  const perguntas = [
    { question: "O que é a devolução em dobro?", answer: "É o direito de quem pagou uma cobrança indevida de receber de volta o dobro do que pagou a mais, com correção monetária e juros, salvo engano justificável da empresa (Código de Defesa do Consumidor, art. 42, parágrafo único)." },
    { question: "Preciso ter pago para ter direito?", answer: "Sim. A lei fala no dobro do que o consumidor pagou em excesso (CDC, art. 42, parágrafo único). Se você só recebeu a cobrança e ainda não pagou, não há valor a devolver: o caminho é contestar a cobrança com a empresa e, se ela não resolver, na Justiça." },
    { question: "Qual o prazo para pedir?", answer: "Não há um prazo único para todos os casos: ele depende do tipo de cobrança e do contrato. Os cinco anos do art. 27 do CDC, que muita gente cita, são para os danos causados por defeito do produto ou do serviço, que é outra situação. Por isso, não deixe para depois e guarde faturas, boletos e comprovantes de pagamento." },
    { question: "Posso também pedir danos morais?", answer: "Depende do caso. A devolução em dobro cobre o dinheiro pago a mais. Quando a cobrança indevida vem junto com corte do serviço, nome negativado ou outro constrangimento, pode caber também indenização por danos morais, que é analisada caso a caso e não tem valor de tabela." },
    { question: "A empresa pode me constranger para cobrar?", answer: "Não. Na cobrança de dívidas, o consumidor, mesmo em atraso, não pode ser exposto a ridículo nem sofrer constrangimento ou ameaça (CDC, art. 42)." },
    { question: "O que precisa constar no boleto ou na fatura de cobrança?", answer: "Todo documento de cobrança entregue ao consumidor deve trazer o nome, o endereço e o CPF ou CNPJ de quem fornece o produto ou o serviço (CDC, art. 42-A). Se faltar algum desses dados, peça esclarecimento antes de pagar." },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": perguntas.map((p) => ({
      "@type": "Question",
      "name": p.question,
      "acceptedAnswer": { "@type": "Answer", "text": p.answer },
    })),
  };

  return (
    <PageTransition variant="fade">
      <Helmet>
        <title>Calculadora de Devolução em Dobro | Cobrança Indevida (CDC)</title>
        <meta name="description" content="Pagou cobrança indevida? Calcule quanto pode voltar: o art. 42 do CDC prevê a devolução em dobro do valor pago, salvo engano justificável." />
        <meta name="keywords" content="devolução em dobro, cobrança indevida, art 42 cdc, restituição em dobro, direito do consumidor, calculadora" />
        <link rel="canonical" href="https://riccioadvocacia.online/calculadora-devolucao-dobro" />
        <meta property="og:title" content="Calculadora de Devolução em Dobro | Cobrança Indevida" />
        <meta property="og:description" content="Estime a devolução em dobro por cobrança indevida, prevista no art. 42 do CDC." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://riccioadvocacia.online/calculadora-devolucao-dobro" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <Navbar onCtaClick={scrollToChat} />

      <main className="min-h-screen bg-background pt-20">
        {/* Hero */}
        <section className="painel-topo py-8 md:py-12 bg-gradient-to-b from-orange-500/10 to-background">
          <div className="container mx-auto px-4">
            <BackButton to="/calculadoras" label="Voltar às calculadoras" className="mb-6" />
            <div className="max-w-3xl mx-auto text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-orange-500/10 text-orange-600 dark:text-orange-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Receipt className="w-4 h-4" />
                Art. 42 do CDC
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Calculadora de <span className="text-orange-500">Devolução em Dobro</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                Pagou algo que não devia? Faça uma estimativa da devolução. O Código de Defesa do Consumidor
                prevê a <strong>devolução em dobro</strong> do valor pago indevidamente, salvo engano justificável da empresa.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Sem cadastro</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Resultado Instantâneo</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Baseado no CDC</span>
              </div>
            </div>
          </div>
        </section>

        {/* Calculator */}
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <DevolucaoEmDobroCalculator />
            </div>
          </div>
        </section>

        {/* Info Cards */}
        <section className="py-8 md:py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-center mb-8">Quando você tem direito?</h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <Card className="p-6">
                <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-4">
                  <Receipt className="w-6 h-6 text-orange-500" />
                </div>
                <h3 className="font-semibold mb-2">Cobrança de Serviço Não Contratado</h3>
                <p className="text-sm text-muted-foreground">
                  Apareceu na fatura um serviço que você nunca pediu? Você pode pedir a devolução em dobro
                  do que pagou e, conforme o caso, danos morais.
                </p>
              </Card>

              <Card className="p-6">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-4">
                  <Scale className="w-6 h-6 text-amber-500" />
                </div>
                <h3 className="font-semibold mb-2">Valor Cobrado a Maior</h3>
                <p className="text-sm text-muted-foreground">
                  Pagou mais do que deveria? O que foi pago a mais pode voltar em dobro, salvo engano
                  justificável da empresa. Acontece em contas de luz, telefone e cartão.
                </p>
              </Card>

              <Card className="p-6">
                <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-4">
                  <FileCheck className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="font-semibold mb-2">Cobrança Após Cancelamento</h3>
                <p className="text-sm text-muted-foreground">
                  Cancelou o serviço e a cobrança continuou? O que foi pago depois do cancelamento pode
                  voltar em dobro e, conforme o caso, cabe pedir danos morais.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-8 md:py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-center mb-8">Perguntas Frequentes</h2>
            <div className="max-w-3xl mx-auto space-y-4">
              {perguntas.map((p) => (
                <Card key={p.question} className="p-6">
                  <h3 className="font-semibold mb-2">{p.question}</h3>
                  <p className="text-sm text-muted-foreground">{p.answer}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 md:py-16 bg-gradient-to-b from-background to-orange-500/10">
          <div className="container mx-auto px-4">
            <Card className="max-w-2xl mx-auto p-8 text-center bg-gradient-to-br from-orange-500/10 to-amber-500/10 border-orange-500/20">
              <ShieldCheck className="w-12 h-12 text-orange-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-4">Quer recuperar seu dinheiro?</h2>
              <p className="text-muted-foreground mb-6">
                O Dr. Gilberto Riccio (OAB/BA 46.638) pode analisar o seu caso e
                indicar como pedir a devolução em dobro e indenização, conforme o caso.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button onClick={scrollToChat} size="lg" className="gap-2 bg-[#1faa59] hover:bg-[#1b9750] text-white">
                  <MessageCircle className="w-5 h-5" />
                  Falar com Advogado
                </Button>
                <Link to="/advogado-consumidor">
                  <Button variant="outline" size="lg" className="gap-2 w-full">
                    Conhecer Nossos Serviços
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </Card>
          </div>
        </section>

        {/* Related Content */}
        <RelatedContent currentType="calculator" nicheId="consumidor" />
      </main>
    </PageTransition>
  );
};

export default CalculadoraDevolucaoEmDobro;
