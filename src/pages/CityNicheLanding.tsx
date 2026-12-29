import { useParams, Link, Navigate } from "react-router-dom";
import { authorSchema } from "@/data/author";
import { Helmet } from "react-helmet-async";
import { MessageCircle, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/Navbar";
import PageTransition from "@/components/motion/PageTransition";
import {
  getLocalPage, type LocalPageContent, LOCAL_PAGE_ROUTES, LOCAL_CITY_NAMES, LOCAL_NICHE_NAMES} from "@/data/local-pages";

import { trackWhatsappClick } from "@/lib/whatsapp-track";
import { isNoindexPath } from "@/data/noindex-paths";
// Índice leve das perguntas (sem as respostas) e as perguntas de cada cidade
import { faqsMeta } from "@/data/faqs-meta";
import { PERGUNTAS_DA_CIDADE } from "@/data/perguntas-da-cidade";

const WHATSAPP_NUMBER = "5571997036269";

// Áreas com página de triagem própria (quiz de 3 perguntas antes do WhatsApp).
const TRIAGEM: Record<string, { evento: "whatsapp_click_prev" | "whatsapp_click_trab"; links: { href: string; label: string }[] }> = {
  trabalhista: {
    evento: "whatsapp_click_trab",
    links: [
      { href: "/trabalhista/demissao-verbas-rescisorias", label: "Fui demitido e a rescisão veio errada ou não veio" },
      { href: "/trabalhista/sem-carteira-assinada", label: "Trabalhei sem carteira assinada" },
      { href: "/calculadora-trabalhista", label: "Simular as verbas da rescisão" },
    ],
  },
  previdenciario: {
    evento: "whatsapp_click_prev",
    links: [
      { href: "/prev/auxilio-doenca", label: "O INSS negou ou cortou o auxílio-doença" },
      { href: "/prev/bpc-loas", label: "O INSS negou o BPC/LOAS" },
      { href: "/prev/aposentadorias", label: "Quero me aposentar" },
    ],
  },
};

interface CityNicheLandingProps {
  nicheSlug?: string;
  citySlug?: string;
}

/**
 * Página "advogado <área> em <cidade>". Só existe para as combinações com texto próprio em
 * local-pages.ts (as 43 rotas de LOCAL_PAGE_ROUTES). Sem texto próprio, leva à página da cidade:
 * o modelo genérico antigo prometia consulta gratuita e falava em equipe de especialistas.
 */
const CityNicheLanding = (props: CityNicheLandingProps = {}) => {
  const params = useParams<{ nicheSlug: string; citySlug: string }>();
  const nicheSlug = props.nicheSlug ?? params.nicheSlug;
  const citySlug = props.citySlug ?? params.citySlug;
  const local = nicheSlug && citySlug ? getLocalPage(nicheSlug, citySlug) : undefined;

  if (!nicheSlug || !citySlug || !local) {
    return <Navigate to={citySlug ? `/advogado/${citySlug}` : "/"} replace />;
  }

  return (
    <LocalNichePage
      local={local}
      areaName={LOCAL_NICHE_NAMES[nicheSlug] ?? nicheSlug}
      areaSlug={nicheSlug}
      cityName={LOCAL_CITY_NAMES[citySlug] ?? citySlug}
      citySlug={citySlug}
    />
  );
};

function LocalNichePage({
  local, areaName, areaSlug, cityName, citySlug}: { local: LocalPageContent; areaName: string; areaSlug: string; cityName: string; citySlug: string }) {
  const base = "https://riccioadvocacia.online";
  const canonicalUrl = `${base}/advogado-${areaSlug}-${citySlug}`;
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(local.whatsappText)}`;
  const triagem = TRIAGEM[areaSlug];
  const contarClique = () => { if (triagem) trackWhatsappClick(triagem.evento, `cidade_${areaSlug}_${citySlug}`); };
  // Perguntas sobre esta cidade na mesma área (também no HTML pronto, vite-plugin-static-seo)
  const perguntasDaCidade = (PERGUNTAS_DA_CIDADE[citySlug]?.[areaSlug] ?? [])
    .map((slug) => faqsMeta.find((f) => f.slug === slug && !f.noindex))
    .filter((f): f is (typeof faqsMeta)[number] => Boolean(f));

  const legalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "name": "Riccio Advocacia",
    "description": local.metaDescription,
    "url": canonicalUrl,
    "telephone": "+55-71-99703-6269",
    "serviceType": `Direito ${areaName}`,
    "areaServed": {
      "@type": "City",
      "name": cityName,
      "containedInPlace": { "@type": "State", "name": "Bahia" }},
    "employee": authorSchema};
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": local.faq.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a }}))};
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Início", "item": base },
      { "@type": "ListItem", "position": 2, "name": local.areaLink.label, "item": `${base}${local.areaLink.href}` },
      { "@type": "ListItem", "position": 3, "name": local.h1, "item": canonicalUrl }]};

  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
        <Helmet>
          <title>{local.title}</title>
          <meta name="description" content={local.metaDescription} />
          <link rel="canonical" href={canonicalUrl} />
          {isNoindexPath(`/advogado-${areaSlug}-${citySlug}`) && <meta name="robots" content="noindex, follow" />}
          <meta property="og:title" content={local.title} />
          <meta property="og:description" content={local.metaDescription} />
          <meta property="og:url" content={canonicalUrl} />
          <script type="application/ld+json">{JSON.stringify(legalServiceSchema)}</script>
          <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
          <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        </Helmet>

        <Navbar onCtaClick={() => { contarClique(); window.location.href = waUrl; }} />

        <header className="bg-[#0f0d0c] text-[#f5efe0] pt-24 md:pt-32 pb-10 md:pb-14">
          <div className="container mx-auto px-4 max-w-3xl">
            <nav className="flex flex-wrap items-center gap-2 text-sm text-[#cfc6b3] mb-6">
              <Link to="/" className="hover:text-[#e3bd55]">Início</Link>
              <ChevronRight className="h-4 w-4" />
              <Link to={local.areaLink.href} className="hover:text-[#e3bd55]">{areaName}</Link>
              <ChevronRight className="h-4 w-4" />
              <Link to={`/advogado/${citySlug}`} className="hover:text-[#e3bd55]">{cityName}</Link>
            </nav>
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#e3bd55] mb-4">
              <span className="h-px w-8 bg-[#e3bd55]" aria-hidden="true" />
              Riccio Advocacia · OAB/BA 46.638
            </p>
            <h1 className="font-display text-4xl md:text-5xl mb-5 leading-tight">{local.h1}</h1>
            <p className="text-lg text-[#e9e1cf] leading-relaxed mb-7">{local.intro}</p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={contarClique}
              className="inline-flex items-center justify-center gap-2 min-h-[60px] px-7 rounded-md bg-[#1faa59] hover:bg-[#1b9750] text-white font-semibold w-full sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" />
              Conversar pelo WhatsApp
            </a>
            <p className="text-sm text-[#cfc6b3] mt-3">Segunda a sexta, das 8h às 18h. Atendimento online.</p>
          </div>
        </header>

        <main className="container mx-auto px-4 py-10 md:py-14 max-w-3xl">
          {triagem && (
            <section className="mb-10 rounded-xl border p-5">
              <h2 className="text-base font-semibold mb-3">Qual é a sua situação?</h2>
              <ul className="space-y-2">
                {triagem.links.map((l) => (
                  <li key={l.href}>
                    <Link to={l.href} className="flex items-center gap-2 text-primary hover:underline">
                      <ChevronRight className="h-4 w-4 flex-shrink-0" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-muted-foreground mt-3">
                Três perguntas rápidas e a conversa segue pelo WhatsApp. Não precisa mandar documento agora.
              </p>
            </section>
          )}

          {local.sections.map((sec) => (
            <section key={sec.h2} className="mb-8">
              <h2 className="text-xl md:text-2xl font-semibold mb-3">{sec.h2}</h2>
              <p className="text-foreground/90 leading-relaxed">{sec.body}</p>
            </section>
          ))}

          <section className="my-10 rounded-xl border bg-muted/40 p-6 text-center">
            <p className="font-medium mb-4">Conte o seu caso à equipe da Riccio Advocacia, OAB/BA 46.638.</p>
            <Button size="lg" asChild className="bg-[#1faa59] hover:bg-[#1b9750] text-white min-h-[56px]">
              <a href={waUrl} target="_blank" rel="noopener noreferrer" onClick={contarClique}>
                <MessageCircle className="h-5 w-5 mr-2" />
                Conversar pelo WhatsApp
              </a>
            </Button>
          </section>

          <section className="mb-10">
            <h2 className="text-xl md:text-2xl font-semibold mb-4">Perguntas frequentes</h2>
            <Accordion type="single" collapsible className="w-full">
              {local.faq.map((item, idx) => (
                <AccordionItem key={idx} value={`faq-${idx}`}>
                  <AccordionTrigger className="text-left font-medium">{item.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {perguntasDaCidade.length > 0 && (
            <section className="mb-10">
              <h2 className="text-lg font-semibold mb-3">Perguntas sobre {cityName}</h2>
              <ul className="space-y-2">
                {perguntasDaCidade.map((p) => (
                  <li key={p.slug}>
                    <Link to={`/perguntas/${p.slug}`} className="flex items-center gap-2 text-primary hover:underline">
                      <ChevronRight className="h-4 w-4 flex-shrink-0" />
                      {p.question}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h2 className="text-lg font-semibold mb-3">Saiba mais</h2>
            <ul className="space-y-2">
              <li>
                <Link to={local.areaLink.href} className="flex items-center gap-2 text-primary hover:underline">
                  <ChevronRight className="h-4 w-4" />
                  {local.areaLink.label}
                </Link>
              </li>
              <li>
                <Link to={`/guia/${areaSlug}`} className="flex items-center gap-2 text-primary hover:underline">
                  <ChevronRight className="h-4 w-4" />
                  Guia completo: direito {areaName.toLowerCase()}
                </Link>
              </li>
              <li>
                <Link to={`/advogado/${citySlug}`} className="flex items-center gap-2 text-primary hover:underline">
                  <ChevronRight className="h-4 w-4" />
                  Advogado em {cityName}: trabalhista e INSS
                </Link>
              </li>
              {LOCAL_PAGE_ROUTES.filter((r) => r.nicheSlug === areaSlug && r.citySlug !== citySlug).map((r) => (
                <li key={r.key}>
                  <Link to={`/advogado-${r.key}`} className="flex items-center gap-2 text-primary hover:underline">
                    <ChevronRight className="h-4 w-4" />
                    Advogado {areaName.toLowerCase()} em {LOCAL_CITY_NAMES[r.citySlug] ?? r.citySlug}
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="text-base font-semibold mt-6 mb-2">Outras áreas em {cityName}</h3>
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {LOCAL_PAGE_ROUTES.filter((r) => r.citySlug === citySlug && r.nicheSlug !== areaSlug).map((r) => (
                <li key={r.key}>
                  <Link to={`/advogado-${r.key}`} className="text-primary hover:underline">
                    {LOCAL_NICHE_NAMES[r.nicheSlug] ?? r.nicheSlug}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </main>

        <footer className="bg-[#131110] py-8">
          <div className="container mx-auto px-4 text-center text-sm text-[#cfc6b3]">
            <p>Riccio Advocacia · Advogado responsável: Gilberto Riccio, OAB/BA 46.638 · Trabalhista e INSS · Atendimento online em toda a Bahia</p>
          </div>
        </footer>
      </div>
    </PageTransition>
  );
}

export default CityNicheLanding;
