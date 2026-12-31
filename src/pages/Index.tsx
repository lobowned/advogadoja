import { Helmet } from "react-helmet-async";
import PageTransition from "@/components/motion/PageTransition";
import HomeNova from "@/components/home-nova/HomeNova";
import { HOME_FAQ, HOME_OBJECOES } from "@/data/home-content";

// Mesmas perguntas da seção de dúvidas (ObjecionsFAQ) e do HTML pronto da home.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [...HOME_OBJECOES, ...HOME_FAQ].map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const Index = () => {
  // Schema.org Organization - Enhanced for Knowledge Panel
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Riccio Advocacia",
    "alternateName": "Riccio Advocacia Brasil",
    "url": "https://riccioadvocacia.online",
    "logo": {
      "@type": "ImageObject",
      "url": "https://riccioadvocacia.online/favicon.svg",
      "width": 512,
      "height": 512
    },
    "image": "https://riccioadvocacia.online/og-image.png",
    "description": "Escritório de advocacia online que atua em direito do trabalho e em benefícios do INSS. Atendimento pelo WhatsApp.",
    "telephone": "+55-71-99633-5109",
    "legalName": "Riccio Advocacia",
    "taxID": "50.947.818/0001-94",
    "founder": {
      "@type": "Person",
      "name": "Gilberto Riccio",
      "jobTitle": "Advogado",
      "identifier": "OAB/BA 46.638"
    },
    "slogan": "Seu direito, nossa missão",
    "knowsAbout": [
      "Direito do Trabalho",
      "Direito Previdenciário",
      "Benefícios do INSS"
    ],
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+55-71-99633-5109",
        "contactType": "customer service",
        "availableLanguage": "Portuguese",
        "areaServed": "BR"
      },
      {
        "@type": "ContactPoint",
        "contactType": "customer support",
        "availableLanguage": "Portuguese"
      }
    ],
    "sameAs": [
      "https://wa.me/5571996335109"
    ]
  };

  // Schema.org LocalBusiness - For local SEO and Google Maps
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://riccioadvocacia.online/#localbusiness",
    "name": "Riccio Advocacia",
    "image": "https://riccioadvocacia.online/og-image.png",
    "description": "Escritório de advocacia online: direito do trabalho e benefícios do INSS. Atendimento pelo WhatsApp na Bahia.",
    "url": "https://riccioadvocacia.online",
    "telephone": "+55-71-99633-5109",
    "currenciesAccepted": "BRL",
    "paymentAccepted": "Pix, Cartão de Crédito, Boleto",
    "areaServed": {
      "@type": "Country",
      "name": "Brasil"
    }
  };

  // Schema.org LegalService - Specific for legal services
  const legalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": "https://riccioadvocacia.online/#legalservice",
    "name": "Riccio Advocacia - Escritório de Advocacia Online",
    "description": "Escritório que atua em direito do trabalho e em benefícios do INSS. Atendimento pelo WhatsApp na Bahia.",
    "url": "https://riccioadvocacia.online",
    "telephone": "+55-71-99633-5109",
    "areaServed": {
      "@type": "Country",
      "name": "Brasil"
    },
    "serviceType": [
      "Reclamação Trabalhista",
      "Verbas Rescisórias",
      "Reconhecimento de Vínculo de Emprego",
      "Aposentadoria INSS",
      "Auxílio-Doença",
      "BPC/LOAS",
      "Pensão por Morte"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Serviços Jurídicos",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Direito Trabalhista",
            "description": "Demissão, verbas rescisórias, horas extras, assédio moral"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Direito Previdenciário",
            "description": "Aposentadoria, auxílio-doença, BPC/LOAS, pensão por morte"
          }
        }
      ]
    }
  };

  // Schema.org WebSite - For sitelinks search box
  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Riccio Advocacia",
    "alternateName": "Riccio Advocacia Brasil",
    "url": "https://riccioadvocacia.online",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://riccioadvocacia.online/perguntas?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  // Schema.org WebPage for homepage
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Advogado Trabalhista e do INSS na Bahia | Riccio Advocacia",
    "description": "Riccio Advocacia (OAB/BA 46.638): direito do trabalho e benefícios do INSS. Atendimento online pelo WhatsApp em Salvador, Camaçari e em toda a Bahia.",
    "url": "https://riccioadvocacia.online",
    "isPartOf": {
      "@type": "WebSite",
      "@id": "https://riccioadvocacia.online/#website"
    },
    "about": {
      "@type": "Thing",
      "name": "Serviços Jurídicos Online"
    },
    "mainEntity": {
      "@type": "LegalService",
      "@id": "https://riccioadvocacia.online/#legalservice"
    },
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", ".hero-text"]
    }
  };

  return (
    <PageTransition variant="slideUp">
      <Helmet>
        <title>Advogado Trabalhista e do INSS na Bahia | Riccio Advocacia</title>
        <meta name="description" content="Riccio Advocacia (OAB/BA 46.638): direito do trabalho e benefícios do INSS. Atendimento online pelo WhatsApp em Salvador, Camaçari e em toda a Bahia." />
        <meta name="keywords" content="advogado trabalhista, advogado previdenciário, advogado INSS, verbas rescisórias, trabalho sem carteira assinada, auxílio-doença negado, BPC LOAS, aposentadoria, advogado online Bahia, advogado Salvador, advogado Camaçari" />
        <link rel="canonical" href="https://riccioadvocacia.online" />
        
        <meta property="og:title" content="Advogado Trabalhista e do INSS na Bahia | Riccio Advocacia" />
        <meta property="og:description" content="Riccio Advocacia (OAB/BA 46.638): direito do trabalho e benefícios do INSS. Atendimento online pelo WhatsApp em Salvador, Camaçari e em toda a Bahia." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://riccioadvocacia.online" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Advogado Trabalhista e do INSS na Bahia | Riccio Advocacia" />
        <meta name="twitter:description" content="Riccio Advocacia (OAB/BA 46.638): direito do trabalho e benefícios do INSS. Atendimento online pelo WhatsApp em Salvador, Camaçari e em toda a Bahia." />

        
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(localBusinessSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(legalServiceSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(webSiteSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(webPageSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>
      
      <HomeNova />
    </PageTransition>
  );
};

export default Index;
