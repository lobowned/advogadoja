import AvisoFaltaPreencher from "./AvisoFaltaPreencher";
import { useState } from "react";
import { ANO_SALARIO_MINIMO, SALARIO_MINIMO, brl } from "@/data/valores-vigentes";
import { calcularAdicional, type GrauInsalubridade } from "@/lib/calculo-adicional";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import CalculatorInput from "./CalculatorInput";
import CalculatorResult from "./CalculatorResult";
import CalculatorDisclaimer from "./CalculatorDisclaimer";

interface CalculationResult {
  total: number;
  items: { label: string; value: number; description?: string }[];
}

const HazardPayCalculator = () => {
  const [salarioBase, setSalarioBase] = useState("");
  const [tipoAdicional, setTipoAdicional] = useState("");
  const [grauInsalubridade, setGrauInsalubridade] = useState("");
  const [mesesDevidos, setMesesDevidos] = useState("");
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<CalculationResult | null>(null);

  const parseValue = (value: string): number => {
    // CalculatorInput (currency) entrega centavos em dígitos: "300000" = R$ 3.000,00
    return parseInt(value.replace(/\D/g, "") || "0", 10) / 100;
  };

  const parseNumber = (value: string): number => {
    return parseInt(value.replace(/\D/g, "")) || 0;
  };

  const handleCalculate = () => {
    setIsCalculating(true);
    
    setTimeout(() => {
      // Conta em src/lib/calculo-adicional.ts, conferida na CLT e na Lei 8.036/1990 (item 152 do SEO-LOOP).
      const mesesInformados = parseNumber(mesesDevidos);
      const periculosidade = tipoAdicional === "periculosidade";
      const grau = grauInsalubridade as GrauInsalubridade;
      const r = calcularAdicional({
        tipo: periculosidade ? "periculosidade" : "insalubridade",
        grau,
        salario: parseValue(salarioBase),
        salarioMinimo: SALARIO_MINIMO,
        meses: mesesInformados,
      });
      const nomeGrau = { minimo: "mínimo", medio: "médio", maximo: "máximo" }[grau] ?? "";

      const items: CalculationResult["items"] = [
        {
          label: "Adicional Mensal",
          value: r.mensal,
          description: periculosidade
            ? "30% do salário, sem gratificações, prêmios e participação nos lucros (CLT, art. 193, § 1º)"
            : `${Math.round(r.percentual * 100)}% do salário mínimo de ${ANO_SALARIO_MINIMO} (${brl(SALARIO_MINIMO)}), grau ${nomeGrau} (CLT, art. 192). Convenção coletiva pode prever base maior`
        },
        {
          label: `Adicional Atrasado (${r.meses} ${r.meses === 1 ? "mês" : "meses"})`,
          value: r.atrasado,
          description: mesesInformados > 0
            ? "Adicional não pago no período"
            : "Suposição: 1 mês, porque o campo de meses ficou vazio"
        },
        {
          label: "Reflexo nas Férias + 1/3",
          value: r.reflexoFerias,
          description: "O adicional entra na remuneração das férias (CLT, art. 142, § 5º)"
        },
        {
          label: "Reflexo no 13º",
          value: r.reflexo13,
          description: "1/12 do adicional por mês trabalhado (Lei 4.090/1962)"
        },
        {
          label: "FGTS (8%)",
          value: r.fgts,
          description: "Sobre o adicional e o 13º (Lei 8.036/1990, art. 15)"
        }
      ];

      setResult({
        total: r.total,
        items
      });
      setIsCalculating(false);
    }, 800);
  };

  const isValid = salarioBase && tipoAdicional && (tipoAdicional === "periculosidade" || grauInsalubridade);

  return (
    <div className="space-y-8">
      <Card className="p-6 md:p-8">
        <h2 className="text-xl font-semibold mb-6">Dados para Cálculo</h2>
        
        <div className="grid gap-6 md:grid-cols-2">
          <CalculatorInput
            id="salarioBase"
            label="Salário Base"
            value={salarioBase}
            onChange={setSalarioBase}
            placeholder="R$ 0,00"
            tooltip="Seu salário mensal (sem adicionais)"
            type="currency"
          />

          <div className="space-y-2">
            <Label htmlFor="tipoAdicional">Tipo de Adicional</Label>
            <Select value={tipoAdicional} onValueChange={setTipoAdicional}>
              <SelectTrigger id="tipoAdicional">
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="insalubridade">Insalubridade (agentes nocivos)</SelectItem>
                <SelectItem value="periculosidade">Periculosidade (risco de vida)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {tipoAdicional === "insalubridade" && (
            <div className="space-y-2">
              <Label htmlFor="grauInsalubridade">Grau de Insalubridade</Label>
              <Select value={grauInsalubridade} onValueChange={setGrauInsalubridade}>
                <SelectTrigger id="grauInsalubridade">
                  <SelectValue placeholder="Selecione o grau" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="minimo">Mínimo (10%)</SelectItem>
                  <SelectItem value="medio">Médio (20%)</SelectItem>
                  <SelectItem value="maximo">Máximo (40%)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <CalculatorInput
            id="mesesDevidos"
            label="Meses Não Pagos (opcional)"
            value={mesesDevidos}
            onChange={setMesesDevidos}
            placeholder="Ex: 24"
            tooltip="Se não recebeu, informe quantos meses. Só os últimos 5 anos (60 meses) podem ser cobrados (Constituição, art. 7º, XXIX)"
            type="number"
            min={1}
            max={60}
          />
        </div>

        <Button
          onClick={handleCalculate}
          disabled={!isValid || isCalculating}
          className="w-full mt-8"
          size="lg"
        >
          {isCalculating ? "Calculando..." : "Calcular Adicional"}
        </Button>
        <AvisoFaltaPreencher mostrar={!isValid} />
      </Card>

      {result && (
        <CalculatorResult
          total={result.total}
          items={result.items}
          specialty="trabalhista"
          calculatorType="insalubridade-periculosidade"
        />
      )}

      <CalculatorDisclaimer />

      <Card className="p-6 bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
        <h3 className="font-semibold mb-3">Insalubridade vs Periculosidade</h3>
        <div className="grid gap-4 md:grid-cols-2 text-sm">
          <div>
            <h4 className="font-medium mb-2">Insalubridade</h4>
            <ul className="text-muted-foreground space-y-1">
              <li>• Exposição a agentes nocivos</li>
              <li>• Ruído, calor, produtos químicos</li>
              <li>• Base: salário mínimo</li>
              <li>• Mínimo 10% | Médio 20% | Máximo 40%</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-2">Periculosidade</h4>
            <ul className="text-muted-foreground space-y-1">
              <li>• Risco de vida iminente</li>
              <li>• Inflamáveis, explosivos, eletricidade</li>
              <li>• Base: salário do empregado</li>
              <li>• Adicional fixo de 30%</li>
            </ul>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-4">
          <strong>Atenção:</strong> Não é possível cumular insalubridade e periculosidade. 
          O trabalhador deve optar pelo mais vantajoso.
        </p>
      </Card>
    </div>
  );
};

export default HazardPayCalculator;
