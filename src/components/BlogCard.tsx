import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Clock, FileText, Sparkles } from "lucide-react";
// Só tipos de blog-articles (somem no build): o cartão não puxa o texto de todos os artigos.
import type { BlogArticle } from "@/data/blog-articles";
import type { ArticleMeta } from "@/data/blog-articles-meta";
import { getNicheInfo } from "@/data/article-niches";
import { getArticleReadingTime } from "@/utils/reading-time";

interface BlogCardProps {
  article: ArticleMeta | BlogArticle;
  variant?: "default" | "compact" | "featured";
}

const BlogCard = ({ article, variant = "default" }: BlogCardProps) => {
  const nicheInfo = getNicheInfo(article.nicheId);
  const readingTime = "readingTime" in article ? article.readingTime : getArticleReadingTime(article.content);
  const documentsCount = "documentsCount" in article ? article.documentsCount : article.content.documents.length;
  
  // Check if article is "new" (updated within last 7 days)
  const isNew = new Date(article.updatedAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  
  const nicheColors: Record<string, string> = {
    trabalhista: "bg-marca/10 text-marca-escura border-marca/30",
    familia: "bg-marca/10 text-marca-escura border-marca/30",
    civil: "bg-marca/10 text-marca-escura border-marca/30",
    previdenciario: "bg-marca/10 text-marca-escura border-marca/30",
    penal: "bg-marca/10 text-marca-escura border-marca/30",
  };

  if (variant === "compact") {
    return (
      <Link 
        to={`/artigos/${article.nicheId}/${article.slug}`}
        className="group block"
      >
        <Card className="h-full hover:shadow-md transition-all duration-300 border-border/50 hover:border-primary/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <Badge 
                variant="outline" 
                className={`text-xs ${nicheColors[article.nicheId] || ""}`}
              >
                {nicheInfo?.name}
              </Badge>
              {isNew && (
                <Badge className="bg-marca text-white text-xs px-1.5 py-0">
                  <Sparkles className="w-3 h-3 mr-0.5" />
                  Atualizado
                </Badge>
              )}
            </div>
            <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
              {article.title}
            </h3>
          </CardContent>
        </Card>
      </Link>
    );
  }

  if (variant === "featured") {
    return (
      <Link 
        to={`/artigos/${article.nicheId}/${article.slug}`}
        className="group block"
      >
        <Card className="h-full hover:shadow-xl transition-all duration-300 border-border/50 hover:border-primary/30 overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-primary to-primary/60" />
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge 
                variant="outline" 
                className={`text-xs ${nicheColors[article.nicheId] || ""}`}
              >
                {nicheInfo?.name}
              </Badge>
              {isNew && (
                <Badge className="bg-marca text-white text-xs px-1.5 py-0">
                  <Sparkles className="w-3 h-3 mr-0.5" />
                  Atualizado
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <h3 className="font-bold text-xl line-clamp-2 group-hover:text-primary transition-colors">
              {article.title}
            </h3>
            <p className="text-muted-foreground text-sm line-clamp-3">
              {article.excerpt}
            </p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <FileText className="w-3.5 h-3.5" />
                {documentsCount} docs
              </span>
            </div>
          </CardContent>
          <CardFooter className="pt-0 flex items-center justify-between text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {readingTime} min de leitura
            </span>
            <span className="flex items-center gap-1 text-primary font-medium group-hover:gap-2 transition-all">
              Ler artigo
              <ArrowRight className="w-4 h-4" />
            </span>
          </CardFooter>
        </Card>
      </Link>
    );
  }

  return (
    <Link 
      to={`/artigos/${article.nicheId}/${article.slug}`}
      className="group block"
    >
      <Card className="h-full hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/30">
        <CardHeader className="p-4 pb-2 sm:p-6 sm:pb-2">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge 
              variant="outline" 
              className={`text-xs ${nicheColors[article.nicheId] || ""}`}
            >
              {nicheInfo?.name}
            </Badge>
            {isNew && (
              <Badge className="bg-marca text-white text-xs px-1.5 py-0">
                <Sparkles className="w-3 h-3 mr-0.5" />
                Atualizado
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-2 px-4 pb-4 sm:px-6 sm:pb-6">
          <h3 className="font-semibold text-base sm:text-lg line-clamp-3 sm:line-clamp-2 group-hover:text-primary transition-colors">
            {article.title}
          </h3>
          <p className="hidden sm:block text-muted-foreground text-sm line-clamp-2">
            {article.excerpt}
          </p>
          <div className="hidden sm:flex items-center gap-3 text-xs text-muted-foreground pt-1">
            <span className="flex items-center gap-1">
              <FileText className="w-3.5 h-3.5" />
              {documentsCount} docs
            </span>
          </div>
        </CardContent>
        <CardFooter className="pt-0 hidden sm:flex items-center justify-between text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {readingTime} min
          </span>
          <span className="flex items-center gap-1 text-primary font-medium group-hover:gap-2 transition-all">
            Ler
            <ArrowRight className="w-4 h-4" />
          </span>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default BlogCard;