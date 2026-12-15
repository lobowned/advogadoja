import { MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

interface NewsletterSignupProps {
  nicheId?: string;
}

// Este cartão pedia o e-mail do visitante para um boletim semanal que o escritório não envia.
// Enquanto não houver envio de verdade, ele não coleta nada: leva ao WhatsApp do escritório.
const WHATSAPP = "5571997036269";
const TEXTO = "Olá, li um artigo no site riccioadvocacia.online e fiquei com uma dúvida.";

// Nas duas áreas anunciadas o botão leva à página da área, que faz a triagem e conta a conversão.
const PAGINA_DA_AREA: Record<string, string> = {
  trabalhista: "/advogado-trabalhista-online",
  previdenciario: "/prev",
};
const CLASSE =
  "inline-flex min-h-[44px] items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90";

export const NewsletterSignup = ({ nicheId }: NewsletterSignupProps) => {
  const pagina = nicheId ? PAGINA_DA_AREA[nicheId] : undefined;
  if (pagina) {
    return (
      <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-primary" />
            Ficou com dúvida sobre o assunto?
          </CardTitle>
          <CardDescription>
            Veja como o escritório atende esse tipo de caso e conte o que aconteceu.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link to={pagina} data-testid="blog-whatsapp" className={CLASSE}>
            Contar o meu caso
          </Link>
        </CardContent>
      </Card>
    );
  }
  return (
    <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-primary" />
          Ficou com dúvida sobre o assunto?
        </CardTitle>
        <CardDescription>
          Escreva para a equipe do escritório pelo WhatsApp. Respondemos de segunda a sexta, das 8h às 18h.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <a
          href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(TEXTO)}`}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="blog-whatsapp"
          className={CLASSE}
        >
          <MessageCircle className="w-4 h-4" />
          Falar pelo WhatsApp
        </a>
      </CardContent>
    </Card>
  );
};

export default NewsletterSignup;
