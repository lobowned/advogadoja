import LinkWhatsapp from "@/components/LinkWhatsapp";
import { useEffect, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Scale, Clock, CheckCircle, FileText, AlertCircle, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import BlogCard from "@/components/BlogCard";
import ReadingProgressBar from "@/components/blog/ReadingProgressBar";
import TableOfContents from "@/components/blog/TableOfContents";
import SocialShare from "@/components/blog/SocialShare";
import NewsletterSignup from "@/components/blog/NewsletterSignup";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { OG_IMAGE } from "@/lib/seo/schema";
import PageTransition from "@/components/motion/PageTransition";
// Sem importar o acervo: o artigo vem do HTML pré-renderizado ou é carregado sob demanda (article-data.ts)
import { getNicheInfo } from "@/data/article-niches";
import { carregarDadosDoArtigo, dadosDoArtigoProntos } from "@/data/article-data";
import { getArticleReadingTime } from "@/utils/reading-time";
import AuthorBox, { authorSchema } from "@/components/blog/AuthorBox";

// Endereço interno escrito no texto ("riccioadvocacia.online/rota") vira link clicável.
const linkifyInterno = (texto: string) =>
  texto.split(/(riccioadvocacia\.online\/[a-z0-9\-/]+)/g).map((parte, i) =>
    i % 2 ? (
      <Link key={i} to={parte.replace("riccioadvocacia.online", "")} className="text-primary underline underline-offset-2">
        {parte}
      </Link>
    ) : (
      parte
    ),
  );

/** Área do guia pilar / páginas locais a partir do nicho do artigo. */
const AREA_BY_NICHE: Record<string, { slug: string; guide: string; lawyer: string }> = {
  trabalhista: { slug: "trabalhista", guide: "Direito Trabalhista", lawyer: "Advogado trabalhista" },
  previdenciario: { slug: "previdenciario", guide: "Direito Previdenciário", lawyer: "Advogado previdenciário" },
  familia: { slug: "familia", guide: "Direito de Família", lawyer: "Advogado de família" },
  consumidor: { slug: "consumidor", guide: "Direito do Consumidor", lawyer: "Advogado do consumidor" },
  civil: { slug: "consumidor", guide: "Direito do Consumidor", lawyer: "Advogado do consumidor" },
  penal: { slug: "criminal", guide: "Direito Criminal", lawyer: "Advogado criminal" },
  criminal: { slug: "criminal", guide: "Direito Criminal", lawyer: "Advogado criminal" },
};

const LOCAL_CITIES = [
  { slug: "salvador", name: "Salvador" },
  { slug: "camacari", name: "Camaçari" },
  { slug: "lauro-de-freitas", name: "Lauro de Freitas" },
];

interface BlogPostProps {
  /** Usado quando outra rota (ex.: /artigos/consumidor/:localSlug) delega para cá. */
  nicheIdOverride?: string;
  slugOverride?: string;
}

import { triagemDoArtigo } from "@/lib/triagem-por-artigo";
import { calculadoraDoArtigo } from "@/lib/calculadora-do-artigo";
import { mensagemDaPagina, linkDoWhatsapp } from "@/lib/mensagem-da-pagina";
import { trackWhatsappClick } from "@/lib/whatsapp-track";
import { perguntasDoArtigo } from "@/lib/perguntas-do-artigo";
// Índice leve das perguntas (sem as respostas), para o bloco "Perguntas relacionadas".
import { faqsMeta } from "@/data/faqs-meta";

const BlogPost = ({ nicheIdOverride, slugOverride }: BlogPostProps = {}) => {
  const params = useParams();
  const nicheId = nicheIdOverride ?? params.nicheId;
  const slug = slugOverride ?? params.slug;
  const dados = nicheId && slug ? dadosDoArtigoProntos(nicheId, slug) : null;
  const [, setCargas] = useState(0);
  useEffect(() => {
    if (!nicheId || !slug || dados !== undefined) return;
    let ativo = true;
    const atualizar = () => {
      if (ativo) setCargas((n) => n + 1);
    };
    carregarDadosDoArtigo(nicheId, slug).then(atualizar, atualizar);
    return () => {
      ativo = false;
    };
  }, [nicheId, slug, dados]);

  if (!nicheId || !slug) {
    return <Navigate to="/artigos" replace />;
  }

  // Só ao passar de um artigo para outro dentro do site (ou no modo de desenvolvimento)
  if (dados === undefined) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <p role="status" className="container mx-auto px-4 py-24 text-center text-muted-foreground">
          Carregando o artigo…
        </p>
      </div>
    );
  }

  const nicheInfo = getNicheInfo(nicheId);

  if (!dados || !nicheInfo) {
    return <Navigate to="/artigos" replace />;
  }

  const { article, related: relatedArticles } = dados;
  // As mesmas do HTML pronto (vite-plugin-static-seo): da área do artigo, as de assunto mais parecido primeiro.
  const perguntasRelacionadas = perguntasDoArtigo(article, faqsMeta);
  const area = AREA_BY_NICHE[nicheId] ?? AREA_BY_NICHE.consumidor;
  const extraSections = article.content.sections ?? [];
  const readingTime = getArticleReadingTime(article.content);
  const articleUrl = `https://riccioadvocacia.online/artigos/${nicheId}/${slug}`;
  const triagem = triagemDoArtigo(nicheId, slug);
  // Calculadora do mesmo assunto, quando houver (item 129 do SEO-LOOP); o HTML pronto mostra o mesmo link.
  const calculadora = calculadoraDoArtigo(nicheId, slug);
  // Títulos das três partes fixas: os padrões, ou os próprios do artigo (content.titulos), iguais no HTML pronto.
  const tituloQuando = article.content.titulos?.quando ?? "Quando esse direito existe";
  const tituloDocumentos = article.content.titulos?.documentos ?? "Documentos Necessários";
  const tituloPrazos = article.content.titulos?.prazos ?? "Prazos Importantes";
  // Artigo sem questionário do mesmo assunto: o botão abre o WhatsApp com a página na mensagem, como o botão verde.
  const whatsappDoArtigo = triagem?.whatsappDireto
    ? linkDoWhatsapp(
        mensagemDaPagina(
          article.metaTitle || article.title,
          triagem.whatsappDireto === "trab"
            ? "preciso de orientação sobre um problema trabalhista."
            : "preciso de orientação sobre um benefício do INSS.",
        ),
      )
    : "";

  const tocItems = [
    { id: "introducao", title: "Introdução" },
    { id: "o-que-e", title: "O que é?" },
    ...extraSections.map((s, i) => ({ id: `secao-${i + 1}`, title: s.title })),
    { id: "quando-tem-direito", title: tituloQuando },
    { id: "documentos", title: tituloDocumentos },
    { id: "prazos", title: tituloPrazos },
    { id: "faq", title: "Perguntas Frequentes" },
  ];

  const nicheColors: Record<string, string> = {
    trabalhista: "bg-marca/10 text-marca-escura border-marca/30",
    familia: "bg-marca/10 text-marca-escura border-marca/30",
    civil: "bg-marca/10 text-marca-escura border-marca/30",
    previdenciario: "bg-marca/10 text-marca-escura border-marca/30",
    penal: "bg-marca/10 text-marca-escura border-marca/30",
  };

  // Schema.org Article - Enhanced for rich snippets
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.metaDescription,
    "image": OG_IMAGE,
    "author": authorSchema,
    "publisher": {
      "@type": "Organization",
      "name": "Riccio Advocacia",
      "url": "https://riccioadvocacia.online",
      "logo": {
        "@type": "ImageObject",
        "url": "https://riccioadvocacia.online/favicon.svg",
        "width": 60,
        "height": 60
      }
    },
    "datePublished": article.updatedAt,
    "dateModified": article.updatedAt,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": articleUrl
    },
    "keywords": article.keywords.join(", "),
    "articleSection": nicheInfo.name,
    "inLanguage": "pt-BR",
    "wordCount": Math.round(
      (article.content.intro.length + 
       article.content.whatIs.length + 
       article.content.whenYouHaveRight.join(' ').length +
       article.content.documents.join(' ').length +
       article.content.deadlines.length +
       article.content.faq.map(f => f.question + f.answer).join(' ').length +
       extraSections.map(s => s.title + ' ' + s.paragraphs.join(' ')).join(' ').length) / 5
    )
  };

  // Schema.org FAQPage - Enhanced for FAQ rich snippets
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "datePublished": article.updatedAt,
    "dateModified": article.updatedAt,
    "author": authorSchema,
    "mainEntity": article.content.faq.map((item, index) => ({
      "@type": "Question",
      "name": item.question,
      "url": `${articleUrl}#faq-${index}`,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer,
        "dateCreated": article.updatedAt
      }
    }))
  };

  // Sem marcação HowTo: a lista "quando você tem direito" não é passo a passo, e marcar
  // condições como passos é dado estruturado enganoso (e o Google não exibe HowTo desde 2023).

  // Trilha (Início › Artigos › Área › título) — o componente também emite o JSON-LD BreadcrumbList
  const breadcrumbItems = [
    { name: "Início", href: "/" },
    { name: "Artigos", href: "/artigos" },
    { name: nicheInfo.name, href: `/artigos/${nicheId}` },
    { name: article.title },
  ];

  return (
    <PageTransition variant="slideUp">
      <Helmet>
        <title>{article.metaTitle}</title>
        <meta name="description" content={article.metaDescription} />
        <meta name="keywords" content={article.keywords.join(", ")} />
        <link rel="canonical" href={articleUrl} />
        
        <meta property="og:title" content={article.metaTitle} />
        <meta property="og:description" content={article.metaDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={articleUrl} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta name="twitter:image" content={OG_IMAGE} />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.metaTitle} />
        <meta name="twitter:description" content={article.metaDescription} />
        
        <script type="application/ld+json">
          {JSON.stringify(articleSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>

      {/* Reading Progress Bar */}
      <ReadingProgressBar />

      <div className="min-h-screen bg-background">
        <Navbar />

        {/* Breadcrumb (Início › Artigos › Área › título) */}
        <nav className="pt-20 md:pt-24">
          <div className="container mx-auto px-4 py-3">
            <Breadcrumbs items={breadcrumbItems} className="font-sans" />
          </div>
        </nav>

        {/* Article Content */}
        <article className="container mx-auto px-4 py-8 md:py-12">
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-8">
            {/* Índice do computador; o do celular vem depois do resumo, para a resposta aparecer primeiro */}
            <TableOfContents items={tocItems} formato="lateral" />

            {/* Main Content */}
            <div className="flex-1 max-w-3xl min-w-0 overflow-hidden">
              {/* Article Header */}
              <header className="mb-8">
                <Link 
                  to={`/artigos/${nicheId}`}
                  className="hidden lg:flex w-fit items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Voltar para {nicheInfo.name}
                </Link>
                
                <Badge 
                  variant="outline" 
                  className={`mb-4 hidden lg:inline-flex ${nicheColors[nicheId]}`}
                >
                  {nicheInfo.name}
                </Badge>
                
                <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                  {article.title}
                </h1>
                
                <p className="text-lg text-muted-foreground mb-4">
                  {article.excerpt}
                </p>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {readingTime} min de leitura
                  </span>
                  <span>Atualizado em {new Date(article.updatedAt.slice(0, 10) + "T12:00:00").toLocaleDateString('pt-BR')}</span>
                </div>

                {/* Compartilhar: no celular fica só no fim do artigo, para não se confundir com o botão de falar com o escritório */}
                <div className="hidden lg:block">
                  <SocialShare title={article.title} url={articleUrl} excerpt={article.excerpt} nicheId={nicheId} />
                </div>
              </header>

              {/* Introduction */}
              <section id="introducao" className="prose prose-lg max-w-none mb-8">
                <p className="text-lg leading-relaxed">{article.content.intro}</p>
              </section>

              <TableOfContents items={tocItems} formato="barra" />

              {/* What Is Section */}
              <section id="o-que-e" className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <FileText className="w-6 h-6 text-primary" />
                  O que é?
                </h2>
                <Card>
                  <CardContent className="pt-6">
                    <p className="text-muted-foreground leading-relaxed">
                      {article.content.whatIs}
                    </p>
                  </CardContent>
                </Card>
              </section>

              {/* Seções extras (artigos consolidados) */}
              {extraSections.map((section, i) => (
                <section key={section.title} id={`secao-${i + 1}`} className="mb-8">
                  <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    {section.paragraphs.map((p, j) => (
                      <p key={j}>{linkifyInterno(p)}</p>
                    ))}
                    {section.tabela && (
                      // Tabela larga rola para o lado no celular; a primeira coluna fica parada.
                      <div className="overflow-x-auto rounded-md border border-border">
                        <table className="w-full min-w-max border-collapse text-sm text-foreground">
                          <thead className="bg-muted">
                            <tr>
                              {section.tabela.colunas.map((coluna, m) => (
                                <th
                                  key={coluna}
                                  scope="col"
                                  className={`border-b border-border px-3 py-2 text-left font-semibold whitespace-nowrap${m === 0 ? " sticky left-0 bg-muted" : ""}`}
                                >
                                  {coluna}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {section.tabela.linhas.map((linha, k) => (
                              <tr key={k} className="border-b border-border last:border-b-0">
                                {linha.map((celula, m) =>
                                  m === 0 ? (
                                    <th key={m} scope="row" className="sticky left-0 bg-background px-3 py-2 text-left font-semibold whitespace-nowrap">
                                      {celula}
                                    </th>
                                  ) : (
                                    <td key={m} className="px-3 py-2 whitespace-nowrap">
                                      {celula}
                                    </td>
                                  ),
                                )}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </section>
              ))}

              {/* When You Have Right */}
              <section id="quando-tem-direito" className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  {tituloQuando}
                </h2>
                <Card>
                  <CardContent className="pt-6">
                    <ul className="space-y-3">
                      {article.content.whenYouHaveRight.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </section>

              {/* Documents */}
              <section id="documentos" className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <FileText className="w-6 h-6 text-blue-600" />
                  {tituloDocumentos}
                </h2>
                <Card>
                  <CardContent className="pt-6">
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {article.content.documents.map((doc, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 rounded-full bg-marca" />
                          {doc}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </section>

              {/* Deadlines */}
              <section id="prazos" className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <AlertCircle className="w-6 h-6 text-amber-600" />
                  {tituloPrazos}
                </h2>
                <Card className="border-amber-200 bg-amber-50/50 dark:bg-amber-900/10">
                  <CardContent className="pt-6">
                    <p className="text-muted-foreground leading-relaxed">
                      {article.content.deadlines}
                    </p>
                  </CardContent>
                </Card>
              </section>

              {/* FAQ */}
              <section id="faq" className="mb-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <MessageCircle className="w-6 h-6 text-primary" />
                  Perguntas Frequentes
                </h2>
                <Accordion type="single" collapsible className="w-full">
                  {article.content.faq.map((item, index) => (
                    <AccordionItem key={index} value={`faq-${index}`}>
                      <AccordionTrigger className="text-left font-medium">
                        {item.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>

              <AuthorBox />

              {/* Share Again */}
              <section className="mb-8 p-4 bg-muted/30 rounded-lg">
                <p className="text-sm text-muted-foreground mb-3">Gostou do artigo? Compartilhe!</p>
                <SocialShare title={article.title} url={articleUrl} excerpt={article.excerpt} nicheId={nicheId} />
              </section>

              {/* Newsletter Signup */}
              <section className="mb-12">
                <NewsletterSignup nicheId={nicheId} />
              </section>

              {calculadora && (
                <section className="mb-8" aria-label="Calculadora do assunto">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Faça a conta: {calculadora.titulo}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-muted-foreground">{calculadora.texto}</p>
                      <Link to={calculadora.href} className="font-medium text-primary underline-offset-4 hover:underline">
                        Abrir a calculadora →
                      </Link>
                    </CardContent>
                  </Card>
                </section>
              )}

              {/* CTA */}
              <section className="mb-12">
                <Card className="bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-xl">{triagem ? triagem.titulo : "Precisa de ajuda com seu caso?"}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                      {triagem
                        ? triagem.whatsappDireto
                          ? "A conversa segue pelo WhatsApp com a equipe do escritório do Dr. Gilberto Riccio, OAB/BA 46.638. Não precisa mandar documento agora."
                          : "Três perguntas rápidas e a conversa segue pelo WhatsApp com o escritório do Dr. Gilberto Riccio, OAB/BA 46.638. Não precisa mandar documento agora."
                        : `Fale com um advogado que atua em ${nicheInfo.name}. Atendimento online, com sigilo profissional.`}
                    </p>
                    <Button asChild size="lg" className="bg-[#1faa59] hover:bg-[#1b9750] text-white">
                      {triagem?.whatsappDireto && whatsappDoArtigo ? (
                        <a
                          href={whatsappDoArtigo}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackWhatsappClick(triagem.whatsappDireto === "trab" ? "whatsapp_click_trab" : "whatsapp_click_prev", "artigo")
                          }
                        >
                          {triagem.botao}
                        </a>
                      ) : triagem?.href ? (
                        <Link to={triagem.href}>{triagem.botao}</Link>
                      ) : (
                        <LinkWhatsapp>Falar com advogado</LinkWhatsapp>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </section>

              {/* Links internos: guia pilar + páginas locais da área */}
              <section
                aria-label="Continue lendo"
                className="mb-12 grid gap-px overflow-hidden rounded-sm border border-marca-media/30 bg-marca-media/20 sm:grid-cols-2"
              >
                <div className="bg-tinta p-6">
                  <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-marca-media">Guia completo da área</p>
                  <Link
                    to={`/guia/${area.slug}`}
                    className="mt-3 block font-display text-2xl leading-tight text-claro hover:text-marca-media transition-colors"
                  >
                    Guia de {area.guide} →
                  </Link>
                  <p className="mt-2 font-sans text-sm text-claro/70">
                    Visão geral dos direitos, prazos e caminhos da área, em um só lugar.
                  </p>
                </div>
                <div className="bg-tinta p-6">
                  <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-marca-media">Atendimento na sua cidade</p>
                  <ul className="mt-3 space-y-2">
                    {LOCAL_CITIES.map((c) => (
                      <li key={c.slug}>
                        <Link
                          to={`/advogado-${area.slug}-${c.slug}`}
                          className="font-sans text-sm text-claro/85 hover:text-marca-media transition-colors"
                        >
                          {area.lawyer} em {c.name} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Perguntas relacionadas: até 29/12/2026 os artigos não levavam a nenhuma página de perguntas */}
              {perguntasRelacionadas.length > 0 && (
                <section className="mb-12">
                  <h2 className="text-xl font-bold mb-4">Perguntas relacionadas</h2>
                  <ul className="divide-y rounded-lg border bg-card">
                    {perguntasRelacionadas.map((p) => (
                      <li key={p.slug}>
                        <Link
                          to={`/perguntas/${p.slug}`}
                          className="flex items-start justify-between gap-4 p-4 transition-colors hover:bg-muted/50"
                        >
                          <span className="text-foreground leading-snug">{p.question}</span>
                          <span aria-hidden="true" className="text-primary shrink-0">→</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Related Articles */}
              {relatedArticles.length > 0 && (
                <section>
                  <h2 className="text-xl font-bold mb-6">Artigos Relacionados</h2>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {relatedArticles.map((relatedArticle) => (
                      <BlogCard key={relatedArticle.id} article={relatedArticle} variant="compact" />
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </article>

        {/* Footer */}
        <footer className="border-t py-6 mt-12">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Riccio Advocacia | OAB/BA 46.638</p>
          </div>
        </footer>
      </div>
    </PageTransition>
  );
};

export default BlogPost;
