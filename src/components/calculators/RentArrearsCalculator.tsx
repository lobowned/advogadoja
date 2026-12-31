import AvisoFaltaPreencher from "./AvisoFaltaPreencher";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2 } from "lucide-react";
import { TooltipProvider } from "@/components/ui/tooltip";
import CalculatorInput from "./CalculatorInput";
import CalculatorResult from "./CalculatorResult";
import CalculatorDisclaimer from "./CalculatorDisclaimer";

interface CalculationResult {
  total: number;
  items: { label: string; value: number; description?: string }[];
}

const RentArrearsCalculator = () => {
  const [valorAluguel, setValorAluguel] = useState<string>("");
  const [mesesAtraso, setMesesAtraso] = useState<string>("");
  const [multaContratual, setMultaContratual] = useState<string>("");
  const [extras, setExtras] = useState<string>("");
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<CalculationResult | null>(null);

  const parseValue = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    return parseFloat(numbers) / 100 || 0;
  };

  const parseNumber = (value: string) => parseInt(value.replace(/\D/g, "")) || 0;

  const handleCalculate = () => {
    setIsCalculating(true);

    const aluguel = parseValue(valorAluguel);
    const meses = parseNumber(mesesAtraso);
    const multaInformada = parseValue(multaContratual);
    // Em branco: 10% de cada aluguel atrasado (antes, 10% de um aluguel só; item 134 do SEO-LOOP, 29/12/2026).
    const multa = multaInformada || aluguel * 0.1 * meses;
    const extrasValor = parseValue(extras);

    // Cálculos
    const totalAlugueis = aluguel * meses;
    // Cada aluguel atrasa um número diferente de meses: o mais antigo, `meses`; o mais recente, 1. Antes a conta
    // aplicava todos os meses sobre a soma de todos os aluguéis (item 133 do SEO-LOOP, 29/12/2026).
    const mesesDeAtrasoSomados = (meses * (meses + 1)) / 2;
    const jurosMora = aluguel * 0.01 * mesesDeAtrasoSomados; // 1% ao mês, juros simples, por aluguel
    const correcaoMonetaria = aluguel * 0.004 * mesesDeAtrasoSomados; // ~0,4% ao mês por aluguel (aproximação)
    const totalExtras = extrasValor * meses; // IPTU, condomínio por mês

    const total = totalAlugueis + multa + jurosMora + correcaoMonetaria + totalExtras;

    setTimeout(() => {
      setResult({
        total: total,
        items: [
          { label: "Aluguéis em Atraso", value: totalAlugueis, description: `${meses} meses × R$ ${aluguel.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}` },
          { label: "Multa Contratual", value: multa, description: multaInformada ? "Multa informada, prevista no contrato" : "Suposição: 10% de cada aluguel atrasado; vale a multa do contrato" },
          { label: "Juros de Mora (1% a.m.)", value: jurosMora, description: `Suposição: 1% ao mês sobre cada aluguel, pelo atraso de cada um (${mesesDeAtrasoSomados} meses de atraso somados); vale a taxa do contrato e, sem ela, a taxa legal do Código Civil (Selic menos IPCA)` },
          { label: "Correção Monetária", value: correcaoMonetaria, description: "Suposição: 0,4% ao mês sobre cada aluguel, pelo atraso de cada um; vale o índice do contrato" },
          { label: "Encargos (IPTU, Cond.)", value: totalExtras, description: "Despesas acessórias em atraso" },
        ],
      });
      setIsCalculating(false);
    }, 800);
  };

  const isValid = parseValue(valorAluguel) > 0 && parseNumber(mesesAtraso) > 0;

  return (
    <TooltipProvider>
      <Card className="p-6 md:p-8 bg-card">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-amber-500 flex items-center justify-center">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Calculadora de Aluguel Atrasado</h2>
            <p className="text-sm text-muted-foreground">Calcule o débito total</p>
          </div>
        </div>

        <div className="space-y-5">
          <CalculatorInput
            id="aluguel"
            label="Valor do Aluguel Mensal"
            value={valorAluguel}
            onChange={setValorAluguel}
            placeholder="R$ 0,00"
            tooltip="Valor mensal do aluguel conforme contrato"
            type="currency"
          />

          <CalculatorInput
            id="meses"
            label="Meses em Atraso"
            value={mesesAtraso}
            onChange={setMesesAtraso}
            placeholder="Ex: 3"
            tooltip="Quantidade de meses de aluguel não pagos"
            type="number"
            min={1}
            max={60}
          />

          <CalculatorInput
            id="multa"
            label="Multa por Atraso (opcional)"
            value={multaContratual}
            onChange={setMultaContratual}
            placeholder="R$ 0,00"
            tooltip="Valor total da multa do contrato; em branco, a conta usa 10% de cada aluguel atrasado"
            type="currency"
          />

          <CalculatorInput
            id="extras"
            label="IPTU + Condomínio Mensal (opcional)"
            value={extras}
            onChange={setExtras}
            placeholder="R$ 0,00"
            tooltip="Soma de IPTU e condomínio mensais, se aplicável"
            type="currency"
          />

          <Button
            onClick={handleCalculate}
            disabled={!isValid || isCalculating}
            className="w-full"
            size="lg"
          >
            {isCalculating ? "Calculando..." : "Calcular Débito Total"}
          </Button>
          <AvisoFaltaPreencher mostrar={!isValid} />
        </div>

        {result && (
          <div className="mt-6">
            <CalculatorResult
              total={result.total}
              items={result.items}
              specialty="civil"
              calculatorType="aluguel-atrasado"
            />
          </div>
        )}

        <CalculatorDisclaimer />

        <Card className="mt-6 p-4 bg-muted/30 border-dashed">
          <h3 className="font-semibold mb-2 text-sm">🏠 O que conferir no contrato</h3>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• O atraso no aluguel pode levar a ação de despejo, conforme a Lei do Inquilinato</li>
            <li>• A multa por atraso é a que estiver escrita no contrato</li>
            <li>• Os juros são os do contrato; sem taxa no contrato, vale a taxa legal do Código Civil (Selic menos IPCA). Esta calculadora supõe 1% ao mês</li>
            <li>• A garantia (fiador, caução ou seguro) é a prevista no contrato</li>
          </ul>
        </Card>
      </Card>
    </TooltipProvider>
  );
};

export default RentArrearsCalculator;
