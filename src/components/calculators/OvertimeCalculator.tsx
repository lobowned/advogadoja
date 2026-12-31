import AvisoFaltaPreencher from "./AvisoFaltaPreencher";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Clock, Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import CalculatorInput from "./CalculatorInput";
import CalculatorResult from "./CalculatorResult";
import CalculatorDisclaimer from "./CalculatorDisclaimer";
import { brl } from "@/data/valores-vigentes";
import { calcularHorasExtras } from "@/lib/calculo-horas-extras";

interface CalculationResult {
  total: number;
  items: { label: string; value: number; description?: string; format?: "currency" | "count" | "percent" | "text" }[];
}

const OvertimeCalculator = () => {
  const [salario, setSalario] = useState<string>("");
  const [jornada, setJornada] = useState<string>("44");
  const [horasSemana, setHorasSemana] = useState<string>("");
  const [meses, setMeses] = useState<string>("");
  const [horasFeriado, setHorasFeriado] = useState<string>("");
  const [adicionalNoturno, setAdicionalNoturno] = useState(false);
  const [bancodeHoras, setBancoDeHoras] = useState<string>("nao");
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<CalculationResult | null>(null);

  const parseValue = (value: string) => {
    const numbers = value.replace(/\D/g, "");
    return parseFloat(numbers) / 100 || 0;
  };

  const parseNumber = (value: string) => parseInt(value.replace(/\D/g, "")) || 0;

  const handleCalculate = () => {
    setIsCalculating(true);

    // Conta em src/lib/calculo-horas-extras.ts, conferida com a lei (item 150 do SEO-LOOP).
    const r = calcularHorasExtras({
      salario: parseValue(salario),
      jornadaSemanal: Number(jornada),
      horasPorSemana: parseNumber(horasSemana),
      meses: parseNumber(meses),
      horasFeriado: parseNumber(horasFeriado),
      noturno: adicionalNoturno,
    });
    const limitado = r.mesesInformados > r.mesesConsiderados;

    setTimeout(() => {
      setResult({
        total: r.total,
        items: [
          {
            label: "Horas Extras (50%)",
            value: r.horasExtras,
            description: `${r.horas.toFixed(0)} horas × ${brl(r.valorHoraExtra)} (salário ÷ ${r.divisor}, mais 50%)${limitado ? `. Só os últimos 60 meses dos ${r.mesesInformados} informados, porque só 5 anos podem ser cobrados (Constituição, art. 7º, XXIX)` : ""}`,
          },
          { label: "Domingos e Feriados (em dobro)", value: r.feriados, description: `${brl(r.valorHoraFeriado)} por hora, sem folga no lugar (Súmula 146 do TST)` },
          ...(adicionalNoturno ? [{ label: "Adicional Noturno (20%)", value: r.adicionalNoturno, description: "Suposição: todas as horas extras foram à noite (CLT, art. 73)" }] : []),
          { label: "Reflexo no Descanso Semanal", value: r.reflexoDSR, description: "Suposição: 1 dia de descanso para 6 de trabalho (Lei 605/1949, art. 7º)" },
          { label: "Reflexo nas Férias + 1/3", value: r.reflexoFerias, description: "1/12 por mês, com o terço (CLT, art. 142, § 5º)" },
          { label: "Reflexo no 13º", value: r.reflexo13, description: "1/12 por mês (Lei 4.090/1962, art. 1º, § 1º)" },
          { label: "FGTS (8%)", value: r.fgts, description: "Sobre horas extras, domingos e feriados, descanso semanal e 13º; é depositado na conta do FGTS (Lei 8.036/1990, art. 15)" },
          ...(bancodeHoras === "irregular" ? [{ label: "Banco de horas sem acordo", value: 0, format: "text" as const, description: "Não muda a soma acima. Se a jornada não passou do limite semanal, a lei prevê só o adicional, e não a hora inteira (CLT, art. 59-B): a conta pode ser menor" }] : []),
        ],
      });
      setIsCalculating(false);
    }, 800);
  };

  const isValid = parseValue(salario) > 0 && parseNumber(horasSemana) > 0 && parseNumber(meses) > 0;

  return (
    <TooltipProvider>
      <Card className="p-6 md:p-8 bg-card">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
            <Clock className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Calculadora de Horas Extras</h2>
            <p className="text-sm text-muted-foreground">Simule o valor das horas extras</p>
          </div>
        </div>

        <div className="space-y-5">
          <CalculatorInput
            id="salario"
            label="Salário Base Mensal"
            value={salario}
            onChange={setSalario}
            placeholder="R$ 0,00"
            tooltip="Seu salário bruto mensal"
            type="currency"
          />

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label>Jornada semanal na época das horas extras</Label>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="w-4 h-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="max-w-xs">Define o divisor do salário: 220 para 44 horas, 210 para 42 horas e 200 para 40 horas (Decreto 13.173/2026)</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <Select value={jornada} onValueChange={setJornada}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="44">44 horas por semana (até 15/12/2026)</SelectItem>
                <SelectItem value="42">42 horas por semana (desde 16/12/2026)</SelectItem>
                <SelectItem value="40">40 horas por semana</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <CalculatorInput
            id="horas"
            label="Horas Extras por Semana"
            value={horasSemana}
            onChange={setHorasSemana}
            placeholder="Ex: 10"
            tooltip="Média de horas extras trabalhadas por semana"
            type="number"
            min={1}
            max={40}
          />

          <CalculatorInput
            id="meses"
            label="Período (em meses)"
            value={meses}
            onChange={setMeses}
            placeholder="Ex: 24"
            tooltip="Quantos meses você fez horas extras. Só os últimos 5 anos podem ser cobrados: acima de 60 meses, a conta usa 60"
            type="number"
            min={1}
            max={600}
          />

          <CalculatorInput
            id="feriados"
            label="Horas em Domingos e Feriados (total)"
            value={horasFeriado}
            onChange={setHorasFeriado}
            placeholder="Ex: 16"
            tooltip="Horas trabalhadas em domingos ou feriados sem outro dia de folga no lugar, no período todo"
            type="number"
            min={0}
            max={3000}
          />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Label htmlFor="noturno">Trabalhou à noite (22h-5h)?</Label>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="w-4 h-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="max-w-xs">Adicional de 20% sobre as horas noturnas</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <Switch
              id="noturno"
              checked={adicionalNoturno}
              onCheckedChange={setAdicionalNoturno}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Label>Banco de Horas</Label>
              <Tooltip>
                <TooltipTrigger>
                  <Info className="w-4 h-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="max-w-xs">Banco de horas sem acordo válido pode mudar o cálculo das horas extras</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <Select value={bancodeHoras} onValueChange={setBancoDeHoras}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nao">Não tinha banco de horas</SelectItem>
                <SelectItem value="regular">Banco de horas com acordo</SelectItem>
                <SelectItem value="irregular">Banco de horas sem acordo formal</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={handleCalculate}
            disabled={!isValid || isCalculating}
            className="w-full"
            size="lg"
          >
            {isCalculating ? "Calculando..." : "Calcular Horas Extras"}
          </Button>
          <AvisoFaltaPreencher mostrar={!isValid} />
        </div>

        {result && (
          <div className="mt-6">
            <CalculatorResult
              total={result.total}
              items={result.items}
              specialty="trabalhista"
              calculatorType="horas-extras"
            />
          </div>
        )}

        <CalculatorDisclaimer />

        <Card className="mt-6 p-4 bg-muted/30 border-dashed">
          <h3 className="font-semibold mb-2 text-sm">⏰ Sobre Horas Extras</h3>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Valor da hora: salário dividido por 220 (44 horas semanais, limite até 15/12/2026), por 210 (42 horas, desde 16/12/2026) ou por 200 (40 horas), conforme o Decreto 13.173/2026</li>
            <li>• Desde 16/12/2026 o limite é de 42 horas semanais, sem redução de salário (Emenda Constitucional 141/2026). Se o período passa dessa data, faça uma conta para cada parte</li>
            <li>• Até 15/12/2027, sem acordo coletivo, os 24 minutos da jornada de 8h24 em 5 dias não têm adicional de hora extra (STF, 15/12/2026)</li>
            <li>• Hora extra normal: adicional de 50%</li>
            <li>• Domingo ou feriado trabalhado sem folga no lugar: pago em dobro (Súmula 146 do TST)</li>
            <li>• Máximo: 2 horas extras por dia (CLT)</li>
            <li>• Só os últimos 5 anos podem ser cobrados, e a ação deve ser proposta até 2 anos depois da saída (Constituição, art. 7º, XXIX)</li>
          </ul>
        </Card>
      </Card>
    </TooltipProvider>
  );
};

export default OvertimeCalculator;
