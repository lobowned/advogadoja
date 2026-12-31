import AvisoFaltaPreencher from "./AvisoFaltaPreencher";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import CalculatorInput from "./CalculatorInput";
import CalculatorResult from "./CalculatorResult";
import CalculatorDisclaimer from "./CalculatorDisclaimer";
import { calcularSaidaFGTS, type SaidaFGTS } from "@/lib/calculo-fgts";

interface CalculationResult {
  total: number;
  items: { label: string; value: number; description?: string; format?: "currency" | "count" | "percent" | "text" }[];
}

const FGTSCalculator = () => {
  const [salario, setSalario] = useState("");
  const [mesesTrabalhados, setMesesTrabalhados] = useState("");
  const [tipoDemissao, setTipoDemissao] = useState("");
  const [saqueAniversario, setSaqueAniversario] = useState("");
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
      // Conta em src/lib/calculo-fgts.ts, conferida na Lei 8.036/1990 (item 151 do SEO-LOOP).
      const meses = parseNumber(mesesTrabalhados);
      const aniversario = saqueAniversario === "sim";
      const r = calcularSaidaFGTS(parseValue(salario), meses, tipoDemissao as SaidaFGTS, aniversario);

      const multaDescricao = tipoDemissao === "sem_justa_causa"
        ? "Multa de 40% (demissão sem justa causa)"
        : tipoDemissao === "acordo" ? "Multa de 20% (acordo, CLT, art. 484-A)" : "Sem multa rescisória";
      const descricaoSaque = {
        "saldo-e-multa": "Saque do saldo todo + multa de 40% (Lei 8.036/1990, art. 18, § 1º)",
        "80-e-multa": "No acordo: até 80% do saldo + multa de 20% (CLT, art. 484-A)",
        "so-multa": tipoDemissao === "acordo"
          ? "No saque-aniversário, o acordo libera só a multa de 20%; o saldo fica na conta (Lei 8.036/1990, art. 20-A, § 2º, II, e orientação oficial do FGTS para o acordo)"
          : "No saque-aniversário, a demissão sem justa causa libera só a multa de 40%; o saldo fica na conta (Lei 8.036/1990, art. 20-A, § 2º, II, e art. 20-D, § 7º)",
        nada: "Nesse tipo de saída o saldo não é liberado na rescisão; fica na conta do FGTS",
      }[r.liberado];

      const items: CalculationResult["items"] = [
        {
          label: "Saldo FGTS Estimado",
          value: r.saldo,
          description: `Suposição: 8% do último salário × ${meses} meses, sem juros e correção; confira no extrato do FGTS`
        },
        {
          label: "Multa Rescisória",
          value: r.multa,
          description: multaDescricao
        },
        {
          label: "Valor Disponível para Saque",
          value: r.saque,
          description: descricaoSaque,
          ...(r.saque === 0 ? { format: "text" as const } : {})
        },
        ...(aniversario ? [{
          label: "Parcela Anual do Saque-Aniversário",
          value: r.parcelaAnual,
          description: "Não sai na rescisão: é liberada uma vez por ano, no mês do aniversário, pela tabela da Lei 8.036/1990 (art. 20, XX, e Anexo), calculada sobre o saldo estimado"
        }] : []),
      ];

      setResult({
        total: r.saque,
        items
      });
      setIsCalculating(false);
    }, 800);
  };

  const isValid = salario && mesesTrabalhados && tipoDemissao && saqueAniversario;

  return (
    <div className="space-y-8">
      <Card className="p-6 md:p-8">
        <h2 className="text-xl font-semibold mb-6">Dados para Cálculo</h2>
        
        <div className="grid gap-6 md:grid-cols-2">
          <CalculatorInput
            id="salario"
            label="Salário Atual"
            value={salario}
            onChange={setSalario}
            placeholder="R$ 0,00"
            tooltip="Salário bruto mensal"
            type="currency"
          />

          <CalculatorInput
            id="mesesTrabalhados"
            label="Tempo de Trabalho (meses)"
            value={mesesTrabalhados}
            onChange={setMesesTrabalhados}
            placeholder="Ex: 36"
            tooltip="Total de meses trabalhados nesse emprego"
            type="number"
            min={1}
            max={600}
          />

          <div className="space-y-2">
            <Label htmlFor="tipoDemissao">Tipo de Demissão</Label>
            <Select value={tipoDemissao} onValueChange={setTipoDemissao}>
              <SelectTrigger id="tipoDemissao">
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sem_justa_causa">Demissão sem justa causa</SelectItem>
                <SelectItem value="acordo">Acordo (rescisão consensual)</SelectItem>
                <SelectItem value="pedido">Pedido de demissão</SelectItem>
                <SelectItem value="justa_causa">Justa causa</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="saqueAniversario">Optou pelo Saque-Aniversário?</Label>
            <Select value={saqueAniversario} onValueChange={setSaqueAniversario}>
              <SelectTrigger id="saqueAniversario">
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nao">Não (Saque-Rescisão)</SelectItem>
                <SelectItem value="sim">Sim (Saque-Aniversário)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button
          onClick={handleCalculate}
          disabled={!isValid || isCalculating}
          className="w-full mt-8"
          size="lg"
        >
          {isCalculating ? "Calculando..." : "Calcular FGTS"}
        </Button>
        <AvisoFaltaPreencher mostrar={!isValid} />
      </Card>

      {result && (
        <CalculatorResult
          total={result.total}
          items={result.items}
          specialty="trabalhista"
          calculatorType="fgts"
        />
      )}

      <CalculatorDisclaimer />

      <Card className="p-6 bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
        <h3 className="font-semibold mb-3">Entenda o FGTS</h3>
        <ul className="text-sm text-muted-foreground space-y-2">
          <li>• <strong>Depósito:</strong> 8% do salário mensal depositado pelo empregador</li>
          <li>• <strong>Demissão sem justa causa:</strong> saque integral + multa de 40%</li>
          <li>• <strong>Acordo (art. 484-A CLT):</strong> saque de 80% + multa de 20%</li>
          <li>• <strong>Pedido de demissão/Justa causa:</strong> não pode sacar (fica rendendo)</li>
          <li>• <strong>Saque-Aniversário:</strong> parcela anual no mês do aniversário; na demissão sem justa causa ou no acordo, saca só a multa, e o saldo fica na conta</li>
        </ul>
      </Card>
    </div>
  );
};

export default FGTSCalculator;
