import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import PageTransition from "@/components/motion/PageTransition";
import { Briefcase, Users, Scale, Shield, Gavel, Newspaper, ArrowRight } from "lucide-react";
import { BackButton } from "@/components/BackButton";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import BlogCard from "@/components/BlogCard";
import { NewsCard } from "@/components/NewsCard";
import ArticleSearch from "@/components/blog/ArticleSearch";
import FloatingCTA from "@/components/blog/FloatingCTA";
import NewsletterSignup from "@/components/blog/NewsletterSignup";
// Índice leve dos artigos (sem o texto): a página não baixa o texto de todos os artigos.
import { liveArticlesMeta } from "@/data/blog-articles-meta";
import { niches, getNicheInfo } from "@/data/article-niches";
import { useRecentNews } from "@/hooks/useNews";
import { decodeHtmlEntities } from "@/utils/reading-time";

const nicheIcons: Record<string, React.ReactNode> = {
  trabalhista: <Briefcase className="w-5 h-5" />,
  familia: <Users className="w-5 h-5" />,
  civil: <Scale className="w-5 h-5" />,
  previdenciario: <Shield className="w-5 h-5" />,
  penal: <Gavel className="w-5 h-5" />,
};

const nicheColors: Record<string, string> = {
  trabalhista: "bg-[#8a6a1f]/10 text-[#6b4f17] hover:bg-[#8a6a1f]/20 border-[#8a6a1f]/30",
  familia: "bg-[#8a6a1f]/10 text-[#6b4f17] hover:bg-[#8a6a1f]/20 border-[#8a6a1f]/30",
  civil: "bg-[#8a6a1f]/10 text-[#6b4f17] hover:bg-[#8a6a1f]/20 border-[#8a6a1f]/30",
  previdenciario: "bg-[#8a6a1f]/10 text-[#6b4f17] hover:bg-[#8a6a1f]/20 border-[#8a6a1f]/30",
  penal: "bg-[#8a6a1f]/10 text-[#6b4f17] hover:bg-[#8a6a1f]/20 border-[#8a6a1f]/30",
};

const Blog = () => {
  const { nicheId } = useParams();
  const selectedNiche = nicheId ? getNicheInfo(nicheId) : null;
  // Sem filtro, a página lista só trabalhista e INSS, as áreas do escritório.
  // As outras áreas continuam nas próprias páginas, pelos filtros do topo.
  // Sem os endereços redirecionados (levavam a outro artigo).
  const articles = nicheId
    ? liveArticlesMeta.filter((a) => a.nicheId === nicheId)
    : liveArticlesMeta.filter((a) => /trabalhista|previdenciario/.test(a.nicheId));
  
  const { data: recentNews, isLoading: isLoadingNews } = useRecentNews(6);
  
  const featuredArticles = articles.slice(0, 3);
  const remainingArticles = articles.slice(3);

  const pageTitle = selectedNiche 
    ? `Artigos sobre ${selectedNiche.name} | Riccio Advocacia`
    : "Artigos Jurídicos | Riccio Advocacia";
  
  const pageDescription = selectedNiche
    ? `Leia artigos completos sobre ${selectedNiche.name}. ${selectedNiche.description}`
    : "Artigos sobre direito do trabalho e benefícios do INSS: direitos, prazos e documentos explicados em linguagem simples.";

  // Decode HTML entities in news titles
  const processedNews = recentNews?.map(article => ({
    ...article,
    title: decodeHtmlEntities(article.title),
    excerpt: article.excerpt ? decodeHtmlEntities(article.excerpt) : null,
  }));

  // Schema.org WebSite with SearchAction
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Riccio Advocacia",
    "url": "https://riccioadvocacia.online",
    "description": "Central de conhecimento jurídico com artigos sobre direitos trabalhistas, família, civil, previdenciário e criminal.",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://riccioadvocacia.online/artigos?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  // Schema.org ItemList for article listings
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": selectedNiche ? `Artigos sobre ${selectedNiche.name}` : "Artigos Jurídicos",
    "description": pageDescription,
    "numberOfItems": articles.length,
    "itemListElement": articles.slice(0, 10).map((article, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "url": `https://riccioadvocacia.online/artigos/${article.nicheId}/${article.slug}`,
      "name": article.title
    }))
  };

  // Schema.org CollectionPage
  const collectionPageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": pageTitle,
    "description": pageDescription,
    "url": `https://riccioadvocacia.online/artigos${nicheId ? `/${nicheId}` : ""}`,
    "mainEntity": {
      "@type": "ItemList",
      "numberOfItems": articles.length
    }
  };

  return (
    <PageTransition variant="fade">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={`https://riccioadvocacia.online/artigos${nicheId ? `/${nicheId}` : ""}`} />
        <script type="application/ld+json">
          {JSON.stringify(websiteSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(itemListSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(collectionPageSchema)}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Header */}
        <Navbar />
        <header className="border-b bg-gradient-to-b from-primary/5 to-background pt-16 md:pt-24">
          <div className="container mx-auto px-4 py-6">
            <BackButton 
              to={nicheId ? "/artigos" : "/"} 
              label={nicheId ? "Todos os artigos" : "Voltar ao início"} 
              className="mb-4"
            />
            
            <div className="max-w-3xl">
              <h1 className="text-3xl md:text-4xl font-bold mb-3">
                {selectedNiche ? (
                  <span className="flex items-center gap-3">
                    {nicheIcons[nicheId!]}
                    {selectedNiche.name}
                  </span>
                ) : (
                  "Artigos sobre trabalho e INSS"
                )}
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                {selectedNiche 
                  ? selectedNiche.description
                  : "Direitos, prazos e documentos explicados em linguagem simples pela equipe da Riccio Advocacia (OAB/BA 46.638)."}
              </p>
              
              {/* Search */}
              <ArticleSearch />
            </div>
          </div>
        </header>

        {/* Niche Filters */}
        {!nicheId && (
          <div className="border-b bg-muted/30">
            <div className="container mx-auto px-4 py-4">
              <div className="flex flex-wrap gap-2">
                {[...niches].sort((a, b) => Number(!/trabalhista|previdenciario/.test(a.id)) - Number(!/trabalhista|previdenciario/.test(b.id))).map((niche) => (
                  <Link key={niche.id} to={`/artigos/${niche.slug}`}>
                    <Badge 
                      variant="outline" 
                      className={`cursor-pointer transition-all text-sm py-1.5 px-3 ${nicheColors[niche.id]}`}
                    >
                      <span className="mr-1.5">{nicheIcons[niche.id]}</span>
                      {niche.name}
                    </Badge>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Content */}
        <main className="container mx-auto px-4 py-8 md:py-12">
          

          {/* Featured Articles */}
          {featuredArticles.length > 0 && (
            <section className="mb-12">
              <h2 className="text-xl font-semibold mb-6">
                {selectedNiche ? "Artigos em Destaque" : "Mais Lidos"}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredArticles.map((article) => (
                  <BlogCard key={article.id} article={article} variant="featured" />
                ))}
              </div>
            </section>
          )}

          {/* All Articles */}
          {remainingArticles.length > 0 && (
            <section className="mb-12">
              <h2 className="text-xl font-semibold mb-6">{selectedNiche ? "Todos os Artigos" : "Mais artigos de trabalho e INSS"}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {remainingArticles.map((article) => (
                  <BlogCard key={article.id} article={article} />
                ))}
              </div>
            </section>
          )}

          {/* Newsletter Signup */}
          <section className="mb-12 max-w-xl mx-auto">
            <NewsletterSignup nicheId={nicheId} />
          </section>

          {/* Empty State */}
          {articles.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">
                Nenhum artigo encontrado nesta categoria.
              </p>
              <Button asChild>
                <Link to="/artigos">Ver todos os artigos</Link>
              </Button>
            </div>
          )}
        </main>

        {/* CTA Section */}
        <section className="border-t bg-gradient-to-b from-primary/5 to-background py-12">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold mb-3">Tem dúvidas sobre seu caso?</h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Conte o seu caso à equipe pelo WhatsApp, de segunda a sexta, das 8h às 18h.
            </p>
            <Button asChild size="lg">
              <Link to="/">Falar com o escritório</Link>
            </Button>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t py-6">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            <p>© 2025 Riccio Advocacia | OAB/BA 46.638</p>
            <div className="flex justify-center gap-4 mt-2">
              <Link to="/termos-de-uso" className="hover:text-foreground transition-colors">
                Termos de Uso
              </Link>
              <Link to="/privacidade" className="hover:text-foreground transition-colors">
                Política de Privacidade
              </Link>
            </div>
          </div>
        </footer>

        {/* Floating CTA */}
        <FloatingCTA />
      </div>
    </PageTransition>
  );
};

export default Blog;
