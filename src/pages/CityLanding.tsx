import { useParams, Link, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { 
  MapPin, Scale, MessageCircle, CheckCircle, 
  Briefcase, HeartPulse,
  Clock, Shield, Award, ChevronRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import PageTransition from "@/components/motion/PageTransition";
import { getCityBySlug, brazilianCities, isCityIndexable } from "@/data/cities";
import { isNoindexPath } from "@/data/noindex-paths";
import { LOCAL_PAGE_ROUTES, LOCAL_NICHE_NAMES } from "@/data/local-page-keys";
import { cityFaq, cityPageMeta } from "@/data/city-page";
import { CityLocalGuide } from "@/components/CityLocalGuide";
import { trackWhatsappClick } from "@/lib/whatsapp-track";

const WHATSAPP = "5571996335109";
const BOTAO_VERDE = "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md bg-[#1faa59] hover:bg-[#1b9750] px-6 py-3 text-base font-semibold text-white transition-colors";

const CityLanding = () => {
  const { citySlug } = useParams<{ citySlug: string }>();
  const city = citySlug ? getCityBySlug(citySlug) : undefined;

  if (!city) {
    return <Navigate to="/" replace />;
  }

  const canonicalUrl = `https://riccioadvocacia.online/advogado/${city.slug}`;
  // Fora da Bahia, noindex; na Bahia também, desde 29/12/2026, enquanto o texto for de molde (src/data/noindex-paths.ts)
  const indexable = isCityIndexable(city.slug) && !isNoindexPath(`/advogado/${city.slug}`);

  const meta = cityPageMeta(city);
  const faqItems = cityFaq(city);

  const linkTrab = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Olá! Sou de ${city.name} e preciso de orientação sobre um problema trabalhista.`)}`;
  const linkInss = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Olá! Sou de ${city.name} e preciso de orientação sobre um benefício do INSS.`)}`;

  const practiceAreas = [
    {
      icon: <Briefcase className="h-6 w-6" />,
      name: "Direito do Trabalho",
      description: `Rescisão e verbas não pagas, trabalho sem carteira, horas extras, FGTS e justa causa, para quem trabalha em ${city.name}.`,
      href: "/advogado-trabalhista-online",
    },
    {
      icon: <HeartPulse className="h-6 w-6" />,
      name: "INSS",
      description: `Auxílio-doença, BPC/LOAS, aposentadorias e benefício negado ou cortado, para quem mora em ${city.name}.`,
      href: "/prev",
    },
  ];

  const benefits = [
    {
      icon: <MessageCircle className="h-5 w-5" />,
      title: "Atendimento Online",
      description: `Tudo pelo WhatsApp, de qualquer bairro de ${city.name}`
    },
    {
      icon: <Clock className="h-5 w-5" />,
      title: "Orientação clara",
      description: "Direitos, prazos e documentos explicados em linguagem simples"
    },
    {
      icon: <Shield className="h-5 w-5" />,
      title: "Sigilo profissional",
      description: "O que você conta fica protegido pelo sigilo da advocacia"
    },
    {
      icon: <Award className="h-5 w-5" />,
      title: "Inscrição na OAB",
      description: "Dr. Gilberto Riccio, OAB/BA 46.638"
    }
  ];

  // Schema.org LocalBusiness for city
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "name": "Riccio Advocacia",
    "description": `Atendimento online em direito do trabalho e INSS para quem mora em ${city.name}, ${city.state}. Riccio Advocacia, OAB/BA 46.638.`,
    "url": canonicalUrl,
    "telephone": "+55-71-99633-5109",
    "areaServed": {
      "@type": "City",
      "name": city.name,
      "containedInPlace": {
        "@type": "State",
        "name": city.state
      }
    },
    "serviceType": [
      "Direito do Trabalho",
      "Direito Previdenciário"
    ]};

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
      // A página da Bahia é o índice das cidades (não existe /advogado sozinho)
      ...(city.stateCode === "BA"
        ? [{ "@type": "ListItem", "position": 2, "name": "Bahia", "item": "https://riccioadvocacia.online/advogado-bahia" }]
        : []),
      {
        "@type": "ListItem",
        "position": city.stateCode === "BA" ? 3 : 2,
        "name": `Advogado em ${city.name}`,
        "item": canonicalUrl
      }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a }
    }))
  };


  // Get nearby cities for internal linking
  const cityAreaPages = LOCAL_PAGE_ROUTES.filter((r) => r.citySlug === city.slug && /trabalhista|previdenciario/.test(r.nicheSlug)).map((r) => ({
    href: `/advogado-${r.key}`,
    area: (LOCAL_NICHE_NAMES[r.nicheSlug] ?? r.nicheSlug).toLowerCase(),
  }));

  const nearbyCities = brazilianCities
    .filter(c => c.stateCode === city.stateCode && c.slug !== city.slug && isCityIndexable(c.slug))
    .slice(0, 8);

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Helmet>
          <title>{meta.title}</title>
          <meta name="description" content={meta.description} />
          <meta 
            name="keywords" 
            content={`advogado ${city.name}, advogado online ${city.name}, consulta jurídica ${city.name}, advogado trabalhista ${city.name}, advogado INSS ${city.name}, advogado ${city.stateCode}`} 
          />
          <link rel="canonical" href={canonicalUrl} />
          {!indexable && (
            <meta name="robots" content="noindex, follow" />
          )}
          
          <meta property="og:title" content={`Advogado em ${city.name} | Trabalhista e INSS`} />
          <meta property="og:description" content={`Atendimento online em direito do trabalho e INSS para quem mora em ${city.name}. Riccio Advocacia, OAB/BA 46.638.`} />
          <meta property="og:url" content={canonicalUrl} />
          <meta property="og:type" content="website" />

          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={`Advogado em ${city.name} | Trabalhista e INSS`} />

          <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
          <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
          <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        </Helmet>

        <Navbar />

        <main>
          {/* Hero Section */}
          <section className="painel-topo relative bg-gradient-to-b from-primary/5 to-background py-12 md:py-20">
            <div className="container mx-auto px-4">
              {/* Breadcrumb */}
              <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
                <Link to="/" className="hover:text-primary">Início</Link>
                <ChevronRight className="h-4 w-4" />
                {city.stateCode === "BA" && (
                  <>
                    <Link to="/advogado-bahia" className="hover:text-primary">Bahia</Link>
                    <ChevronRight className="h-4 w-4" />
                  </>
                )}
                <span className="text-foreground">Advogado em {city.name}</span>
              </nav>

              <div className="max-w-4xl">
                <Badge className="mb-4" variant="secondary">
                  <MapPin className="h-3 w-3 mr-1" />
                  {city.name}, {city.stateCode}
                </Badge>
                
                <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                  Advogado em {city.name}
                  <span className="text-primary block mt-2">Trabalhista e INSS, atendimento online</span>
                </h1>
                
                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">{meta.intro}</p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a href={linkTrab} target="_blank" rel="noopener noreferrer" className={BOTAO_VERDE} onClick={() => trackWhatsappClick('whatsapp_click_trab', 'cidade-geral')}>
                    <MessageCircle className="h-5 w-5" />
                    Problema no trabalho
                  </a>
                  <a href={linkInss} target="_blank" rel="noopener noreferrer" className={BOTAO_VERDE} onClick={() => trackWhatsappClick('whatsapp_click_prev', 'cidade-geral')}>
                    <MessageCircle className="h-5 w-5" />
                    Problema com o INSS
                  </a>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">Os dois botões abrem a conversa no WhatsApp do escritório. Segunda a sexta, das 8h às 18h.</p>

                {/* Trust badges */}
                <div className="flex flex-wrap gap-4 mt-8 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Atendimento online
                  </span>
                  <span className="flex items-center gap-1">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    OAB/BA 46.638
                  </span>
                  <span className="flex items-center gap-1">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Sigilo profissional
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* City Info */}
          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Advocacia em {city.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{city.localContext}</p>
                  
                  <div className="grid sm:grid-cols-2 gap-4 pt-4">
                    <div>
                      <h3 className="font-semibold mb-2">Tribunais Locais</h3>
                      <p className="text-sm text-muted-foreground">{city.courtInfo}</p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Destaques da Região</h3>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {city.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          <CityLocalGuide city={city} duasAreas />


          {/* Practice Areas */}
          <section className="py-12 md:py-16">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
                Duas áreas de atuação em {city.name}
              </h2>
              <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
                O escritório atende só direito do trabalho e INSS, online, para {city.name} e região.
              </p>

              <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {practiceAreas.map((area, idx) => (
                  <Link key={idx} to={area.href} className="block">
                    <Card className="h-full hover:shadow-lg transition-shadow">
                      <CardContent className="pt-6">
                        <div className="w-12 h-12 rounded-lg bg-marca/10 text-marca-escura flex items-center justify-center mb-4">
                          {area.icon}
                        </div>
                        <h3 className="font-semibold text-lg mb-2">{area.name}</h3>
                        <p className="text-sm text-muted-foreground">{area.description}</p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section className="py-12 bg-primary/5">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
                Como funciona o atendimento em {city.name}
              </h2>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="text-center">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
                      {benefit.icon}
                    </div>
                    <h3 className="font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-12 md:py-16">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
                Perguntas Frequentes - Advogado em {city.name}
              </h2>

              <div className="max-w-3xl mx-auto space-y-6">
                {faqItems.map((f) => (
                  <Card key={f.q}>
                    <CardContent className="pt-6">
                      <h3 className="font-semibold mb-2">{f.q}</h3>
                      <p className="text-muted-foreground">{f.a}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-12 md:py-16 bg-primary text-primary-foreground">
            <div className="container mx-auto px-4 text-center">
              <Scale className="h-12 w-12 mx-auto mb-6 opacity-80" />
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Problema no trabalho ou com o INSS em {city.name}?
              </h2>
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Conte o que aconteceu pelo WhatsApp. Atendimento online, de segunda a sexta,
                das 8h às 18h, para moradores de {city.name} e região.
              </p>
              <a href={linkTrab} target="_blank" rel="noopener noreferrer" className={BOTAO_VERDE} onClick={() => trackWhatsappClick('whatsapp_click_trab', 'cidade-geral-fim')}>
                <MessageCircle className="h-5 w-5" />
                Falar pelo WhatsApp
              </a>
            </div>
          </section>

          {/* Páginas por área desta cidade (as páginas locais com conteúdo próprio) */}
          {cityAreaPages.length > 0 && (
            <section className="py-12 border-b">
              <div className="container mx-auto px-4">
                <h2 className="text-xl font-bold mb-2">Atendimento por área em {city.name}</h2>
                <p className="text-muted-foreground mb-6">
                  Direitos, prazos e onde o caso tramita em {city.name}, área por área.
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {cityAreaPages.map((p) => (
                    <Link
                      key={p.href}
                      to={p.href}
                      className="flex items-center gap-2 p-4 rounded-lg border hover:bg-muted transition-colors"
                    >
                      <Scale className="h-4 w-4 text-primary" />
                      <span>Advogado {p.area} em {city.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Nearby Cities - Internal Linking */}
          {nearbyCities.length > 0 && (
            <section className="py-12">
              <div className="container mx-auto px-4">
                <h2 className="text-xl font-bold mb-6">
                  Atendimento em outras cidades {city.stateCode === "BA" ? "da Bahia" : `de ${city.state}`}
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {nearbyCities.map((nearbyCity) => (
                    <Link
                      key={nearbyCity.slug}
                      to={`/advogado/${nearbyCity.slug}`}
                      className="flex items-center gap-2 p-4 rounded-lg border hover:bg-muted transition-colors"
                    >
                      <MapPin className="h-4 w-4 text-primary" />
                      <span>Advogado em {nearbyCity.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t py-6">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Riccio Advocacia | OAB/BA 46.638 | Atendendo {city.name}, {city.stateCode}</p>
          </div>
        </footer>
      </div>
    </PageTransition>
  );
};

export default CityLanding;
