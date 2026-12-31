import AvisoFaltaPreencher from "./AvisoFaltaPreencher";
import { useState } from "react";
import { PISO_INSS, ANO_SALARIO_MINIMO, TETO_INSS, ANO_TETO_INSS, brl } from "@/data/valores-vigentes";
import { valorDaAposentadoria, regraGeral } from "@/lib/calculo-aposentadoria";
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
  totalLabel?: string;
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

    // Conta em src/lib/calculo-aposentadoria.ts, conferida no Planalto (item 148 do SEO-LOOP): Emenda
    // Constitucional 103/2019, arts. 18 e 19 (idade e tempo) e art. 26 (média de todos os salários desde julho de
    // 1994, limitada ao teto; 60% + 2 pontos por ano acima de 20 anos, homem, ou 15, mulher); Lei 8.213/1991,
    // art. 33 (piso e teto: o percentual pode passar de 100%, o teto é que limita).
    const sexoConta = sexo === "feminino" ? "F" : "M";
    const { idadeMinima, tempoMinimo, elegivel } = regraGeral(idadeNum, tempoNum, sexoConta, filiadoAntes !== "nao");
    const aposentadoria = valorDaAposentadoria(salarioNum, tempoNum, sexoConta, false, PISO_INSS, TETO_INSS);
    const percentual = aposentadoria.percentual;
    // Até 29/12/2026 quem ainda não cumpria a regra geral via "R$ 0,00" em destaque, como se não fosse receber
    // nada (item 162 do SEO-LOOP). Agora vê quanto falta e a estimativa pela regra geral com o tempo e a média de hoje.
    const valorFinal = aposentadoria.valor;
    const anos = (n: number) => `${n} ${n === 1 ? "ano" : "anos"}`;
    const falta = [
      idadeNum < idadeMinima ? `${anos(idadeMinima - idadeNum)} de idade` : "",
      tempoNum < tempoMinimo ? `${anos(tempoMinimo - tempoNum)} de contribuição` : "",
    ].filter(Boolean).join(" e ");
    const situacao = elegivel
      ? "Pelos dados informados, idade e tempo da regra geral estão preenchidos"
      : (falta
          ? `Pelos dados informados, faltam ${falta} para a regra geral.`
          : "Pelos dados informados, a regra geral ainda não está preenchida.") +
        (filiadoAntes !== "nao"
          ? " Há regras de transição, para quem já contribuía antes de 13/11/2019, que esta calculadora não confere: vale conferir o seu caso com o escritório."
          : "");
    const notaAjuste =
      aposentadoria.ajuste === "piso"
        ? `elevada ao salário mínimo (${brl(PISO_INSS)} em ${ANO_SALARIO_MINIMO}): nenhuma aposentadoria fica abaixo dele`
        : aposentadoria.ajuste === "teto"
          ? `limitada ao teto do INSS (${brl(TETO_INSS)} em ${ANO_TETO_INSS})`
          : "";

    setTimeout(() => {
      setResult({
        total: valorFinal,
        totalLabel: elegivel ? undefined : "Estimativa pela regra geral, quando você cumprir idade e tempo:",
        items: [
          {
            label: "Situação",
            value: 0, format: "text" as const,
            description: situacao,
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
            label: "Média Salarial Informada",
            value: aposentadoria.media,
            description: aposentadoria.mediaLimitada
              ? `Limitada ao teto do INSS (${brl(TETO_INSS)} em ${ANO_TETO_INSS}) antes do percentual (Emenda Constitucional 103/2019, art. 26, § 1º)`
              : "Média de todos os salários de contribuição desde julho de 1994",
          },
          {
            label: "Percentual do Benefício",
            value: percentual,
            description: `60% da média + 2 pontos por ano acima de ${sexoConta === "F" ? 15 : 20} anos de contribuição (Emenda Constitucional 103/2019, art. 26)`,
            format: "percent" as const,
          },
          {
            label: "Estimativa Mensal",
            value: valorFinal,
            description: !elegivel
              ? `Pela regra geral, com o tempo e a média informados hoje${notaAjuste ? `; ${notaAjuste}` : ""}`
              : notaAjuste
                ? notaAjuste.charAt(0).toUpperCase() + notaAjuste.slice(1)
                : "Valor aproximado do benefício",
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
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-teal-500 flex items-center justify-center">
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
            label="Média Salarial desde 07/1994"
            value={salarioMedio}
            onChange={setSalarioMedio}
            placeholder="R$ 0,00"
            tooltip="Média de todos os seus salários de contribuição desde julho de 1994, corrigidos, e não só os maiores. Os salários aparecem no extrato do CNIS, no Meu INSS"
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
          <AvisoFaltaPreencher mostrar={!isValid} />
        </div>

        {result && (
          <div className="mt-6">
            <CalculatorResult
              total={result.total}
              totalLabel={result.totalLabel}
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
            <li>• Benefício: 60% da média de todos os salários desde julho de 1994, mais 2 pontos por ano acima de 20 anos de contribuição (homem) ou 15 (mulher); pode passar de 100% da média, mas não do teto do INSS ({brl(TETO_INSS)} em {ANO_TETO_INSS}), e nunca fica abaixo do salário mínimo ({brl(PISO_INSS)} em {ANO_SALARIO_MINIMO})</li>
          </ul>
        </Card>
      </Card>
    </TooltipProvider>
  );
};

export default RetirementCalculator;
