import AvisoFaltaPreencher from "./AvisoFaltaPreencher";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calculator } from "lucide-react";
import CalculatorInput from "./CalculatorInput";
import CalculatorResult from "./CalculatorResult";
import CalculatorDisclaimer from "./CalculatorDisclaimer";
import { brl } from "@/data/valores-vigentes";
import { calcularRescisao, type FeriasVencidas, type TipoRescisao } from "@/lib/calculo-rescisao";

const MESES = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

interface CalculationResult {
  total: number;
  items: { label: string; value: number; description?: string; format?: "currency" | "count" | "percent" | "text" }[];
}

const LaborCalculator = () => {
  const [salario, setSalario] = useState("");
  const [mesesTrabalhados, setMesesTrabalhados] = useState("");
  const [tipoRescisao, setTipoRescisao] = useState("");
  const [feriasVencidas, setFeriasVencidas] = useState("nao");
  const [mesSaida, setMesSaida] = useState("");
  const [decimoTerceiro, setDecimoTerceiro] = useState(true);
  const [fgtsNaoDepositado, setFgtsNaoDepositado] = useState(false);
  const [avisoPrevio, setAvisoPrevio] = useState("");
  const [horasExtras, setHorasExtras] = useState("");
  
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const parseValue = (val: string) => parseInt(val || "0", 10) / 100;
  const parseNumber = (val: string) => parseInt(val || "0", 10);

  const handleCalculate = () => {
    setIsCalculating(true);
    
    setTimeout(() => {
      const tipo = tipoRescisao as TipoRescisao;
      const horas = parseNumber(horasExtras);
      // Conta em src/lib/calculo-rescisao.ts, conferida no Planalto (item 149 do SEO-LOOP). Itens com valor 0
      // não aparecem no resultado.
      const r = calcularRescisao({
        salario: parseValue(salario),
        meses: parseNumber(mesesTrabalhados),
        tipo,
        avisoIndenizado: avisoPrevio === "indenizado",
        mesSaida: parseNumber(mesSaida),
        feriasVencidas: feriasVencidas as FeriasVencidas,
        decimoTerceiro,
        horasExtrasMes: horas,
      });

      const items: CalculationResult["items"] = [
        { label: "Saldo de Salário", value: r.saldoSalario, description: "Suposição: 15 dias trabalhados no mês da saída" },
        {
          label: "Aviso Prévio Indenizado",
          value: r.aviso,
          description: `${r.diasAviso} dias: 30, mais 3 por ano completo, até 90 (Lei 12.506/2011)${tipo === "acordo" ? "; pela metade no acordo (CLT, art. 484-A)" : ""}`,
        },
        { label: "13º Salário Proporcional", value: r.decimo, description: `${r.mesesDecimo}/12: meses trabalhados no ano da saída (Lei 4.090/1962)` },
        { label: "Férias Proporcionais + 1/3", value: r.feriasProporcionais, description: `${r.mesesFerias}/12: meses desde o último aniversário do contrato; devidas em toda saída, menos na justa causa (Súmulas 171 e 261 do TST)` },
        {
          label: feriasVencidas === "dobro" ? "Férias Vencidas + 1/3 (em dobro)" : "Férias Vencidas + 1/3",
          value: r.feriasVencidas,
          description: feriasVencidas === "dobro"
            ? "Em dobro porque passou o prazo de 12 meses para a empresa conceder (CLT, art. 137)"
            : "Um período completo sem tirar férias, pago na saída (CLT, art. 146)",
        },
        {
          label: "Aviso Indenizado no 13º e nas Férias",
          value: r.projecao,
          description: `${r.mesesProjecao} mês(es) a mais de ${decimoTerceiro ? "13º e de férias com 1/3" : "férias com 1/3"}: o aviso indenizado conta como tempo de serviço (CLT, art. 487, § 1º; Súmula 371 do TST). Suposição: saída no dia 15`,
        },
        {
          label: tipo === "acordo" ? "FGTS que pode sacar: 80% (estimativa)" : "FGTS do período (estimativa)",
          value: r.fgts,
          description: tipo === "acordo"
            ? "80% dos depósitos de 8% do salário por mês; no acordo, o resto fica na conta (CLT, art. 484-A, § 1º)"
            : "8% do salário por mês; é o que deveria estar na sua conta do FGTS",
        },
        {
          label: tipo === "acordo" ? "Multa de 20% do FGTS" : "Multa de 40% do FGTS",
          value: r.multaFgts,
          description: tipo === "acordo" ? "Metade da multa, no acordo (CLT, art. 484-A)" : "Demissão sem justa causa (Lei 8.036/1990, art. 18, § 1º)",
        },
        {
          label: "Horas Extras (50%)",
          value: r.horasExtras,
          description: `${horas} h/mês x ${r.mesesHorasExtras} meses (só os últimos 5 anos podem ser cobrados). Suposição: jornada de 44 h semanais (salário ÷ 220), o limite até 15/12/2026; para horas feitas desde 16/12/2026, o divisor é 210 (Decreto 13.173/2026)`,
        },
      ];
      if (fgtsNaoDepositado) {
        items.push({
          label: "FGTS não depositado",
          value: 0,
          format: "text",
          description: "Confira no extrato do FGTS (aplicativo FGTS) os meses sem depósito: a empresa deve depositar o que faltar, e a multa é calculada sobre o total que deveria estar na conta. O FGTS acima já conta todos os meses.",
        });
      }
      items.push({
        label: "Multa do art. 477 (só se a empresa atrasar)",
        value: 0,
        format: "text",
        description: `Se a rescisão não for paga em até 10 dias depois do fim do contrato, a empresa deve uma multa de um salário, ${brl(r.multa477)} (CLT, art. 477, §§ 6º e 8º). Não está somada ao total.`,
      });

      setResult({ total: r.total, items });
      setIsCalculating(false);
    }, 500);
  };

  const isFormValid = salario && mesesTrabalhados && tipoRescisao && mesSaida;

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="grid gap-6 md:grid-cols-2">
          <CalculatorInput
            id="salario"
            label="Último Salário Bruto"
            value={salario}
            onChange={setSalario}
            placeholder="R$ 0,00"
            tooltip="Salário bruto mensal antes dos descontos"
            type="currency"
          />

          <CalculatorInput
            id="meses"
            label="Tempo de Serviço (meses)"
            value={mesesTrabalhados}
            onChange={setMesesTrabalhados}
            placeholder="Ex: 24"
            tooltip="Total de meses trabalhados na empresa"
            type="number"
            max={600}
          />

          <div className="space-y-2">
            <Label htmlFor="mesSaida">Mês da Saída</Label>
            <Select value={mesSaida} onValueChange={setMesSaida}>
              <SelectTrigger id="mesSaida">
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent>
                {MESES.map((nome, i) => (
                  <SelectItem key={nome} value={String(i + 1)}>{nome}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">O 13º conta os meses trabalhados no ano da saída.</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="tipoRescisao">Tipo de Rescisão</Label>
            <Select value={tipoRescisao} onValueChange={setTipoRescisao}>
              <SelectTrigger id="tipoRescisao">
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sem-justa-causa">Demissão sem Justa Causa</SelectItem>
                <SelectItem value="pedido-demissao">Pedido de Demissão</SelectItem>
                <SelectItem value="acordo">Acordo (Art. 484-A)</SelectItem>
                <SelectItem value="justa-causa">Demissão por Justa Causa</SelectItem>
                <SelectItem value="termino-contrato">Término de Contrato</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="avisoPrevio">Aviso Prévio</Label>
            <Select value={avisoPrevio} onValueChange={setAvisoPrevio}>
              <SelectTrigger id="avisoPrevio">
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="indenizado">Indenizado</SelectItem>
                <SelectItem value="trabalhado">Trabalhado</SelectItem>
                <SelectItem value="nao-aplicavel">Não Aplicável</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <CalculatorInput
            id="horasExtras"
            label="Média de Horas Extras (por mês)"
            value={horasExtras}
            onChange={setHorasExtras}
            placeholder="Ex: 10"
            tooltip="Média mensal de horas extras não pagas"
            type="number"
            max={200}
          />

          <div className="space-y-2">
            <Label htmlFor="feriasVencidas">Férias Vencidas</Label>
            <Select value={feriasVencidas} onValueChange={setFeriasVencidas}>
              <SelectTrigger id="feriasVencidas">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nao">Não</SelectItem>
                <SelectItem value="simples">Sim, no prazo (simples)</SelectItem>
                <SelectItem value="dobro">Sim, fora do prazo (dobro)</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">Período de 12 meses completo sem tirar férias. A empresa tem os 12 meses seguintes para conceder; depois disso, paga em dobro (CLT, arts. 134 e 137).</p>
          </div>

          <div className="space-y-4">
            <Label>Situações Adicionais</Label>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Checkbox 
                  id="decimoTerceiro" 
                  checked={decimoTerceiro}
                  onCheckedChange={(checked) => setDecimoTerceiro(checked === true)}
                />
                <Label htmlFor="decimoTerceiro" className="text-sm font-normal cursor-pointer">
                  13º proporcional pendente
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox 
                  id="fgtsNaoDepositado" 
                  checked={fgtsNaoDepositado}
                  onCheckedChange={(checked) => setFgtsNaoDepositado(checked === true)}
                />
                <Label htmlFor="fgtsNaoDepositado" className="text-sm font-normal cursor-pointer">
                  FGTS não depositado corretamente
                </Label>
              </div>
            </div>
          </div>
        </div>

        <Button 
          onClick={handleCalculate}
          disabled={!isFormValid || isCalculating}
          className="w-full mt-6 gap-2"
          size="lg"
        >
          <Calculator className="w-4 h-4" />
          {isCalculating ? "Calculando..." : "Calcular"}
        </Button>
        <AvisoFaltaPreencher mostrar={!isFormValid} />

        <CalculatorDisclaimer />
      </Card>

      {result && (
        <CalculatorResult
          total={result.total}
          items={result.items}
          specialty="trabalhista"
          calculatorType="labor-calculator"
        />
      )}
    </div>
  );
};

export default LaborCalculator;
