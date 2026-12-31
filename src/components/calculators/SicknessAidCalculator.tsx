import AvisoFaltaPreencher from "./AvisoFaltaPreencher";
import { useState } from "react";
import { PISO_INSS, TETO_INSS, ANO_SALARIO_MINIMO, ANO_TETO_INSS, brl } from "@/data/valores-vigentes";
import { calcularAuxilioDoenca } from "@/lib/calculo-auxilio-doenca";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import CalculatorInput from "./CalculatorInput";
import CalculatorResult from "./CalculatorResult";
import CalculatorDisclaimer from "./CalculatorDisclaimer";

interface CalculationResult {
  total: number;
  items: { label: string; value: number; description?: string; format?: "currency" | "count" | "percent" | "text" }[];
}

const SicknessAidCalculator = () => {
  const [mediaSalarial, setMediaSalarial] = useState("");
  const [mediaUltimos12, setMediaUltimos12] = useState("");
  const [tempoContribuicao, setTempoContribuicao] = useState("");
  const [tipoAuxilio, setTipoAuxilio] = useState("");
  const [semCarencia, setSemCarencia] = useState("nao");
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
      const meses = parseNumber(tempoContribuicao);
      const acidentario = tipoAuxilio === "acidentario";
      const dispensa = acidentario || semCarencia === "sim";
      const media12 = parseValue(mediaUltimos12);

      // Conta em src/lib/calculo-auxilio-doenca.ts, conferida no Planalto (itens 146 e 146b do SEO-LOOP):
      // 91% da média desde julho de 1994 limitada ao teto (Lei 8.213/1991, art. 61; Emenda Constitucional 103/2019,
      // art. 26, § 1º), sem passar da média dos últimos 12 salários (art. 29, § 10), entre o piso e o teto (art. 33);
      // carência de 12 contribuições (art. 25, I), dispensada nos casos do art. 26, II, e do art. 151.
      const r = calcularAuxilioDoenca(parseValue(mediaSalarial), media12 > 0 ? media12 : null, meses, dispensa, PISO_INSS, TETO_INSS);

      const items: CalculationResult["items"] = [
        {
          label: "Média Salarial Informada",
          value: r.media,
          description: r.mediaLimitada
            ? `Limitada ao teto do INSS (${brl(TETO_INSS)} em ${ANO_TETO_INSS}) antes dos 91% (Emenda Constitucional 103/2019, art. 26, § 1º)`
            : "Média de todos os salários de contribuição desde julho de 1994",
        },
        {
          label: "91% da Média",
          value: r.valor91,
          description: "O auxílio-doença é 91% do salário de benefício (Lei 8.213/1991, art. 61)",
        },
      ];
      if (r.limite12 !== null) {
        items.push({
          label: "Média dos Últimos 12 Salários",
          value: r.limite12,
          description: r.limitadoPelos12
            ? "O auxílio não passa dessa média, por isso o valor baixou (Lei 8.213/1991, art. 29, § 10)"
            : "Fica acima dos 91%, então não muda o valor (Lei 8.213/1991, art. 29, § 10)",
        });
      }
      if (r.ajuste === "piso") {
        items.push({
          label: "Piso do INSS",
          value: PISO_INSS,
          description: `Nenhum benefício fica abaixo do salário mínimo (${brl(PISO_INSS)} em ${ANO_SALARIO_MINIMO})`,
        });
      }
      items.push({
        label: "Carência",
        value: 0,
        format: "text" as const,
        description: acidentario
          ? "Sem carência: acidente do trabalho ou doença profissional ou do trabalho (Lei 8.213/1991, art. 26, II)"
          : dispensa
            ? "Sem carência: acidente de qualquer natureza ou doença grave da lista (Lei 8.213/1991, art. 26, II, e art. 151)"
            : r.carenciaOk
              ? "12 contribuições cumpridas (Lei 8.213/1991, art. 25, I)"
              : `Faltam ${12 - meses} contribuição(ões) para as 12 exigidas (Lei 8.213/1991, art. 25, I)`,
      });

      setResult({
        total: r.valorFinal,
        items
      });
      setIsCalculating(false);
    }, 800);
  };

  const isValid = parseValue(mediaSalarial) > 0 && tempoContribuicao !== "" && tipoAuxilio;

  return (
    <div className="space-y-8">
      <Card className="p-6 md:p-8">
        <h2 className="text-xl font-semibold mb-6">Dados para Cálculo</h2>

        <div className="grid gap-6 md:grid-cols-2">
          <CalculatorInput
            id="mediaSalarial"
            label="Média Salarial desde 07/1994"
            value={mediaSalarial}
            onChange={setMediaSalarial}
            placeholder="R$ 0,00"
            tooltip="Média de todos os salários de contribuição desde julho de 1994, corrigidos. Os salários aparecem no extrato do CNIS, no Meu INSS"
            type="currency"
          />

          <CalculatorInput
            id="mediaUltimos12"
            label="Média dos Últimos 12 Salários"
            value={mediaUltimos12}
            onChange={setMediaUltimos12}
            placeholder="Opcional"
            tooltip="Opcional. O auxílio não pode passar da média dos 12 últimos salários de contribuição, ou de todos, se forem menos de 12 (Lei 8.213/1991, art. 29, § 10). Em branco, esse limite não entra na conta"
            type="currency"
          />

          <CalculatorInput
            id="tempoContribuicao"
            label="Tempo de Contribuição (meses)"
            value={tempoContribuicao}
            onChange={setTempoContribuicao}
            placeholder="Ex: 24"
            tooltip="Total de meses contribuídos ao INSS"
            type="number"
            min={0}
            max={600}
          />

          <div className="space-y-2">
            <Label htmlFor="tipoAuxilio">Tipo de Auxílio-Doença</Label>
            <Select value={tipoAuxilio} onValueChange={setTipoAuxilio}>
              <SelectTrigger id="tipoAuxilio">
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="comum">Comum (doença não relacionada ao trabalho)</SelectItem>
                <SelectItem value="acidentario">Acidentário (doença/acidente de trabalho)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {tipoAuxilio === "comum" && (
            <div className="space-y-2">
              <Label htmlFor="semCarencia">Acidente ou doença grave da lista?</Label>
              <Select value={semCarencia} onValueChange={setSemCarencia}>
                <SelectTrigger id="semCarencia">
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nao">Não</SelectItem>
                  <SelectItem value="sim">Sim (não precisa de carência)</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                Acidente de qualquer natureza, mesmo fora do trabalho, ou doença grave da lista oficial que começou depois de se filiar ao INSS, como câncer, tuberculose ativa, cardiopatia grave, doença de Parkinson, esclerose múltipla ou aids (Lei 8.213/1991, art. 26, II, e art. 151).
              </p>
            </div>
          )}
        </div>

        <Button
          onClick={handleCalculate}
          disabled={!isValid || isCalculating}
          className="w-full mt-8"
          size="lg"
        >
          {isCalculating ? "Calculando..." : "Calcular Auxílio-Doença"}
        </Button>
        <AvisoFaltaPreencher mostrar={!isValid} />
      </Card>

      {result && (
        <CalculatorResult
          total={result.total}
          items={result.items}
          specialty="previdenciario"
          calculatorType="auxilio-doenca"
        />
      )}

      <CalculatorDisclaimer />

      <Card className="p-6 bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
        <h3 className="font-semibold mb-3">Regras do Auxílio-Doença</h3>
        <ul className="text-sm text-muted-foreground space-y-2">
          <li>• <strong>Valor:</strong> 91% da média de todos os salários de contribuição desde julho de 1994 (média limitada ao teto), sem passar da média dos últimos 12 salários</li>
          <li>• <strong>Carência (comum):</strong> 12 contribuições; não se exige em acidente de qualquer natureza nem nas doenças graves da lista (câncer, tuberculose ativa, cardiopatia grave, doença de Parkinson, esclerose múltipla, aids e outras)</li>
          <li>• <strong>Carência (acidentário):</strong> sem carência</li>
          <li>• <strong>Piso:</strong> 1 salário mínimo ({brl(PISO_INSS)} em {ANO_SALARIO_MINIMO})</li>
          <li>• <strong>Máximo:</strong> 91% do teto do INSS ({brl(Math.round(TETO_INSS * 91) / 100)} em {ANO_TETO_INSS}), porque a média é limitada ao teto</li>
          <li>• <strong>Primeiros 15 dias:</strong> o empregado recebe o salário da empresa, e o INSS paga a partir do 16º dia; os demais segurados recebem do INSS desde o início da incapacidade (Lei 8.213/1991, art. 60, caput e § 3º)</li>
          <li>• <strong>Duração:</strong> enquanto persistir a incapacidade (perícia médica)</li>
        </ul>
      </Card>
    </div>
  );
};

export default SicknessAidCalculator;
