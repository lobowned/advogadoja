import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
// Índice leve (sem o texto dos artigos e sem os redirecionados): a lista /artigos não baixa o texto de todos.
import { liveArticlesMeta } from "@/data/blog-articles-meta";
import { buscarArtigos } from "@/lib/busca-artigos";
import LinkWhatsapp from "@/components/LinkWhatsapp";
import { Link } from "react-router-dom";

interface ArticleSearchProps {
  onResultSelect?: () => void;
}

const ArticleSearch = ({ onResultSelect }: ArticleSearchProps) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const results = useMemo(() => {
    if (query.length < 2) return [];
    return buscarArtigos(liveArticlesMeta, query);
  }, [query]);

  const handleSelect = () => {
    setQuery("");
    setIsOpen(false);
    onResultSelect?.();
  };

  return (
    <div className="relative w-full max-w-lg">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          type="text"
          inputMode="search"
          aria-label="Buscar artigos"
          placeholder="Buscar artigos..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="pl-9 pr-9"
        />
        {query && (
          <Button
            variant="ghost"
            size="icon"
            aria-label="Limpar busca"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
            onClick={() => {
              setQuery("");
              setIsOpen(false);
            }}
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Resultados: abrem dentro do painel escuro, que corta o que passa da borda (por isso não flutuam),
          e com cores próprias, porque dentro do painel as cores do tema são as claras. */}
      {isOpen && query.length >= 2 && (
        <div className="relative z-50 mt-2 overflow-hidden rounded-2xl border border-neutral-200 bg-white text-left text-neutral-900 shadow-lg">
          {results.length > 0 ? (
            <ul className="divide-y divide-neutral-200">
              {results.map((article) => (
                <li key={article.id}>
                  <Link
                    to={`/artigos/${article.nicheId}/${article.slug}`}
                    onClick={handleSelect}
                    className="block p-3 hover:bg-neutral-100 transition-colors"
                  >
                    <span className="text-xs font-medium text-[#0b5d73]">
                      {({ trabalhista: "Trabalhista", previdenciario: "INSS", familia: "Família", civil: "Civil", penal: "Penal", consumidor: "Consumidor" } as Record<string, string>)[article.nicheId] ?? article.nicheId}
                    </span>
                    <p className="font-medium text-sm line-clamp-2">{article.title}</p>
                    <p className="text-xs text-neutral-600 line-clamp-1">{article.excerpt}</p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-4 text-center text-sm text-neutral-700">
              <p>Nenhum artigo encontrado para "{query}".</p>
              <LinkWhatsapp className="mt-2 inline-flex min-h-[44px] items-center font-medium text-[#0b5d73] underline underline-offset-4">
                Perguntar ao escritório pelo WhatsApp
              </LinkWhatsapp>
            </div>
          )}
        </div>
      )}

      {/* Backdrop to close dropdown */}
      {isOpen && query.length >= 2 && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default ArticleSearch;
