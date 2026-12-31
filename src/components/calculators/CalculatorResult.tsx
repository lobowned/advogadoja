import { useEffect, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MessageCircle, Share2, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { whatsappLink } from "@/lib/prev-config";
import { trackWhatsappClick } from "@/lib/whatsapp-track";

interface ResultItem {
  label: string;
  value: number;
  description?: string;
  /** "count" para quantidades (parcelas, anos, horas), "percent" para %, "text" para linha só de aviso
   *  (aparece sempre, sem número); padrão é moeda */
  format?: "currency" | "count" | "percent" | "text";
}

interface CalculatorResultProps {
  total: number;
  items: ResultItem[];
  specialty: "trabalhista" | "familia" | "consumidor" | "previdenciario" | "civil";
  calculatorType: string;
  /** Rótulo do valor em destaque (padrão "Estimativa do cálculo:"). */
  totalLabel?: string;
}

const CalculatorResult = ({ total, items, specialty, calculatorType, totalLabel = "Estimativa do cálculo:" }: CalculatorResultProps) => {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [displayTotal, setDisplayTotal] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    setIsAnimating(true);
    const duration = 1500;
    const steps = 60;
    const increment = total / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= total) {
        setDisplayTotal(total);
        setIsAnimating(false);
        clearInterval(timer);
      } else {
        setDisplayTotal(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [total]);

  const handleContactLawyer = () => {
    // Trabalhista e previdenciário vão direto ao WhatsApp do escritório, contando conversão.
    if (specialty === "trabalhista" || specialty === "previdenciario") {
      const assunto = specialty === "trabalhista" ? "trabalhista" : "do INSS";
      trackWhatsappClick(
        specialty === "trabalhista" ? "whatsapp_click_trab" : "whatsapp_click_prev",
        `calculadora_${calculatorType}`,
      );
      window.open(
        whatsappLink(`Olá! Fiz uma simulação na calculadora ${assunto} do site e quero conversar sobre o meu caso.`),
        "_blank",
        "noopener",
      );
      return;
    }
    window.open(whatsappLink("Olá! Fiz uma simulação na calculadora do site e quero conversar sobre o meu caso."), "_blank", "noopener");
  };

  const handleShare = async () => {
    const text = `Fiz uma simulação nesta calculadora. Faça a sua também:`;
    const url = window.location.href;
    
    if (navigator.share) {
      try {
        await navigator.share({ title: "Calculadora de Direitos", text, url });
      } catch (err) {
        console.log("Share cancelled");
      }
    } else {
      navigator.clipboard.writeText(`${text} ${url}`);
    }
  };

  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  };

  const bgGradient = specialty === "trabalhista" 
    ? "from-amber-500/20 to-orange-500/10" 
    : "from-amber-500/20 to-amber-500/10";

  const accentColor = specialty === "trabalhista" 
    ? "text-amber-600" 
    : "text-amber-600";

  return (
    <m.div
      initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: "spring" }}
    >
      <Card className={`p-6 bg-gradient-to-br ${bgGradient} border-2`}>
        <m.div 
          className="text-center mb-6"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <p className="text-sm text-muted-foreground mb-2">{totalLabel}</p>
          <m.p 
            className={`text-4xl md:text-5xl font-bold ${accentColor}`}
            animate={isAnimating && !shouldReduceMotion ? { scale: [1, 1.02, 1] } : {}}
            transition={{ duration: 0.3, repeat: isAnimating ? Infinity : 0 }}
          >
            {formatCurrency(displayTotal)}
          </m.p>
        </m.div>

        <m.div 
          className="space-y-3 mb-6"
          initial={shouldReduceMotion ? false : "hidden"}
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.1, delayChildren: 0.4 }
            }
          }}
        >
          <p className="text-sm font-medium text-foreground">Detalhamento:</p>
          {items.filter(item => item.value > 0 || item.format === "text").map((item, index) => (
            <m.div 
              key={index} 
              className="flex justify-between items-center py-2 border-b border-border/50"
              variants={shouldReduceMotion ? {} : {
                hidden: { opacity: 0, x: -20 },
                visible: { 
                  opacity: 1, 
                  x: 0,
                  transition: { duration: 0.4 }
                }
              }}
            >
              <div>
                <p className="text-sm font-medium">{item.label}</p>
                {item.description && (
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                )}
              </div>
              <p className="text-sm font-semibold">
                {item.format === "text"
                  ? ""
                  : item.format === "count"
                  ? item.value.toLocaleString("pt-BR")
                  : item.format === "percent"
                    ? `${item.value.toLocaleString("pt-BR")}%`
                    : formatCurrency(item.value)}
              </p>
            </m.div>
          ))}
        </m.div>

        <m.div 
          className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-lg p-3 mb-6"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-amber-800 dark:text-amber-200">
              <strong>Atenção:</strong> Este é um cálculo estimativo baseado nas informações fornecidas. 
              O valor final pode variar conforme análise detalhada do seu caso por um advogado.
              {specialty === "trabalhista" && (
                <> Os valores são brutos, sem os descontos de INSS e imposto de renda, e não incluem horas extras,
                comissões ou adicionais que não foram informados.</>
              )}
            </p>
          </div>
        </m.div>

        <m.div 
          className="flex flex-col sm:flex-row gap-3"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <m.div 
            className="flex-1"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
          >
            <Button 
              onClick={handleContactLawyer}
              className="w-full gap-2 bg-[#1faa59] hover:bg-[#1b9750] text-white"
              size="lg"
            >
              <MessageCircle className="w-4 h-4" />
              Conversar pelo WhatsApp
            </Button>
          </m.div>
          <m.div
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
          >
            <Button 
              onClick={handleShare}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto gap-2"
            >
              <Share2 className="w-4 h-4" />
              Compartilhar
            </Button>
          </m.div>
        </m.div>
      </Card>
    </m.div>
  );
};

export default CalculatorResult;
