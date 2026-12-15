import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import PageTransition from "@/components/motion/PageTransition";
import { guias } from "@/data/guias";
import GuiaFooter from "./GuiaFooter";

const SITE = "https://riccioadvocacia.online";

const GuiasIndex = () => {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Guias jurídicos — Riccio Advocacia",
    itemListElement: guias.map((g, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE}/guia/${g.slug}`,
      name: g.h1,
    })),
  };

  return (
    <PageTransition>
      <Helmet>
        <title>Guias Jurídicos por Área | Riccio Advocacia</title>
        <meta
          name="description"
          content="Guias completos sobre direitos trabalhistas, INSS, família, consumidor e defesa criminal, com base legal e perguntas frequentes. OAB/BA 46.638."
        />
        <link rel="canonical" href={`${SITE}/guias`} />
        <script type="application/ld+json">{JSON.stringify(itemList)}</script>
      </Helmet>

      <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        <Navbar />

        <header className="bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 py-14 sm:py-20 max-w-4xl">
            <p className="font-roman tracking-[0.25em] uppercase text-xs text-accent mb-4">Biblioteca</p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-tight">Guias jurídicos por área</h1>
            <div className="h-px w-24 bg-accent my-6" />
            <p className="font-sans text-base sm:text-lg text-primary-foreground/85 leading-relaxed">
              Explicações completas, em linguagem direta, sobre os temas que mais chegam ao escritório. Cada guia traz a base legal, os prazos e as perguntas que as pessoas mais fazem.
            </p>
          </div>
        </header>

        <main className="container mx-auto px-4 py-12 max-w-5xl">
          <ul className="grid sm:grid-cols-2 gap-6">
            {[...guias].sort((a, b) => Number(!/trabalhista|previdenciario/.test(a.slug)) - Number(!/trabalhista|previdenciario/.test(b.slug))).map((g) => (
              <li key={g.slug}>
                <Link
                  to={`/guia/${g.slug}`}
                  className="block h-full border border-border rounded p-6 bg-card hover:shadow-elegant transition-shadow"
                >
                  <p className="font-roman text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">{g.area}</p>
                  <h2 className="font-display text-2xl leading-snug mb-3">{g.h1}</h2>
                  <p className="font-sans text-sm text-muted-foreground leading-relaxed">{g.metaDescription}</p>
                  <span className="inline-block mt-4 text-sm font-semibold underline underline-offset-4">Ler o guia</span>
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/como-conferir-precatorio-de-familiar-falecido"
                className="block h-full border border-border rounded p-6 bg-card hover:shadow-elegant transition-shadow"
              >
                <p className="font-roman text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">Família e sucessões</p>
                <h2 className="font-display text-2xl leading-snug mb-3">Como conferir se um familiar falecido deixou precatório ou RPV</h2>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  Guia para a família conferir, nos canais públicos dos tribunais, se um parente falecido deixou precatório ou RPV, e entender a habilitação de herdeiros.
                </p>
                <span className="inline-block mt-4 text-sm font-semibold underline underline-offset-4">Ler o guia</span>
              </Link>
            </li>
            <li>
              <Link
                to="/vender-precatorio-o-que-saber-antes"
                className="block h-full border border-border rounded p-6 bg-card hover:shadow-elegant transition-shadow"
              >
                <p className="font-roman text-xs tracking-[0.2em] uppercase text-muted-foreground mb-2">Precatórios</p>
                <h2 className="font-display text-2xl leading-snug mb-3">Vender precatório: o que saber antes de assinar</h2>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  Guia para quem pensa em vender um precatório: como funciona a cessão, o que é o deságio, que alternativas existem e que cuidados tomar antes de assinar.
                </p>
                <span className="inline-block mt-4 text-sm font-semibold underline underline-offset-4">Ler o guia</span>
              </Link>
            </li>
          </ul>
        </main>

        <GuiaFooter />
      </div>
    </PageTransition>
  );
};

export default GuiasIndex;
