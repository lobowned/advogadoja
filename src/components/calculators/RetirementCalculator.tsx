import { useState } from "react";
import { TETO_INSS } from "@/data/valores-vigentes";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Calculator, Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import CalculatorInput from "./CalculatorInput";
import CalculatorResult from "./CalculatorResult";
import CalculatorDisclaimer from "./CalculatorDisclaimer";

interface CalculationResult {
  total: number;
  items: { label: string; value: number; description?: string; format?: "currency" | "count" | "percent" | "text" }[];
}

const RetirementCalculator = () => {
  const [sexo, setSexo] = useState<string>("");
  const [idade, setIdade] = useState<string>("");
  const [filiadoAntes, setFiliadoAntes] = useState<string>("sim");
  const [tempoContribuicao, setTempoContribuicao] = useState<string>("");
  const [salarioMedio, setSalarioMedio] = useState<string>("");
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<CalculationResult | null>(null);

  const parseNumber = (value: string) => parseInt(value.replace(/\D/g, "")) || 0;
  const parseValue = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    return parseFloat(numbers) / 100 || 0;
  };

  const handleCalculate = () => {
    setIsCalculating(true);
    
    const idadeNum = parseNumber(idade);
    const tempoNum = parseNumber(tempoContribuicao);
    const salarioNum = parseValue(salarioMedio);

    // Regras simplificadas pós-reforma 2019
    const idadeMinima = sexo === "masculino" ? 65 : 62;
    // EC 103/2019: art. 18 (já filiado até 13/11/2019) pede 15 anos para ambos os sexos;
    // art. 19 (filiado depois) pede 15 da mulher e 20 do homem.
    const tempoMinimo = sexo === "masculino" && filiadoAntes === "nao" ? 20 : 15;
    // Art. 26, § 2º e § 5º: os 2% contam acima de 20 anos (homem) ou 15 (mulher), nas duas regras.
    const tempoDoAcrescimo = sexo === "masculino" ? 20 : 15;

    let elegivel = idadeNum >= idadeMinima && tempoNum >= tempoMinimo;
    
    // Cálculo simplificado do benefício
    const anosExcedentes = Math.max(0, tempoNum - tempoDoAcrescimo);
    const percentual = Math.min(100, 60 + (anosExcedentes * 2));
    
    const valorEstimado = elegivel ? (salarioNum * percentual) / 100 : 0;
    const tetoINSS = TETO_INSS;
    const valorFinal = Math.min(valorEstimado, tetoINSS);

    setTimeout(() => {
      setResult({
        total: valorFinal,
        items: [
          { 
            label: "Situação", 
            value: 0, format: "text" as const,
            description: elegivel ? "Pelos dados informados, idade e tempo da regra geral estão preenchidos" : "Pelos dados informados, a regra geral ainda não está preenchida; há regras de transição que esta calculadora não confere" 
          },
          { 
            label: "Idade Mínima Necessária", 
            value: idadeMinima, 
            description: `${idadeNum} anos (necessário: ${idadeMinima})`, format: "count" as const 
          },
          { 
            label: "Tempo Mínimo", 
            value: tempoMinimo, 
            description: `${tempoNum} anos (necessário: ${tempoMinimo})`, format: "count" as const 
          },
          { 
            label: "Percentual do Benefício", 
            value: percentual, 
            description: `${percentual}% da média salarial`, format: "percent" as const 
          },
          { 
            label: "Estimativa Mensal", 
            value: valorFinal, 
            description: elegivel ? "Valor aproximado do benefício" : "Procure um advogado para análise completa" 
          },
        ],
      });
      setIsCalculating(false);
    }, 800);
  };

  const isValid = sexo && parseNumber(idade) > 0 && parseNumber(tempoContribuicao) > 0 && parseValue(salarioMedio) > 0;

  return (
    <TooltipProvider>
      <Card className="p-6 md:p-8 bg-card">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
            <Calculator className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Calculadora de Aposentadoria</h2>
            <p className="text-sm text-muted-foreground">Verifique sua elegibilidade</p>
          </div>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label>Sexo</Label>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="w-4 h-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="max-w-xs">As regras de aposentadoria variam conforme o sexo</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <Select value={sexo} onValueChange={setSexo}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="masculino">Masculino</SelectItem>
                <SelectItem value="feminino">Feminino</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {sexo === "masculino" && (
            <div className="space-y-2">
              <Label>Já contribuía para o INSS antes de 13/11/2019 (reforma)?</Label>
              <Select value={filiadoAntes} onValueChange={setFiliadoAntes}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sim">Sim, já contribuía</SelectItem>
                  <SelectItem value="nao">Não, comecei depois</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <CalculatorInput
            id="idade"
            label="Sua Idade"
            value={idade}
            onChange={setIdade}
            placeholder="Ex: 55"
            tooltip="Sua idade atual em anos"
            type="number"
            min={18}
            max={100}
          />

          <CalculatorInput
            id="tempo"
            label="Tempo de Contribuição (anos)"
            value={tempoContribuicao}
            onChange={setTempoContribuicao}
            placeholder="Ex: 25"
            tooltip="Total de anos que você contribuiu para o INSS"
            type="number"
            min={0}
            max={50}
          />

          <CalculatorInput
            id="salario"
            label="Média Salarial (últimos anos)"
            value={salarioMedio}
            onChange={setSalarioMedio}
            placeholder="R$ 0,00"
            tooltip="Média dos seus maiores salários de contribuição"
            type="currency"
          />

          <Button
            onClick={handleCalculate}
            disabled={!isValid || isCalculating}
            className="w-full"
            size="lg"
          >
            {isCalculating ? "Calculando..." : "Verificar Aposentadoria"}
          </Button>
        </div>

        {result && (
          <div className="mt-6">
            <CalculatorResult
              total={result.total}
              items={result.items}
              specialty="previdenciario"
              calculatorType="aposentadoria"
            />
          </div>
        )}

        <CalculatorDisclaimer />

        <Card className="mt-6 p-4 bg-muted/30 border-dashed">
          <h3 className="font-semibold mb-2 text-sm">💡 Regras após Reforma (2019)</h3>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Homens: 65 anos de idade + 15 anos de contribuição (20 anos para quem começou a contribuir depois de 13/11/2019)</li>
            <li>• Mulheres: 62 anos de idade + 15 anos de contribuição</li>
            <li>• Benefício: 60% da média + 2% por ano acima de 20 anos (homem) ou 15 anos (mulher)</li>
          </ul>
        </Card>
      </Card>
    </TooltipProvider>
  );
};

export default RetirementCalculator;
