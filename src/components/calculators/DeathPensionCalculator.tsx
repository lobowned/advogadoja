import AvisoFaltaPreencher from "./AvisoFaltaPreencher";
import { useState } from "react";
import { PISO_INSS, ANO_SALARIO_MINIMO, TETO_INSS, ANO_TETO_INSS, brl } from "@/data/valores-vigentes";
import { calcularPensaoMorte, aposentadoriaPorIncapacidade } from "@/lib/calculo-pensao-morte";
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

const DeathPensionCalculator = () => {
  const [aposentado, setAposentado] = useState("");
  const [valorBeneficio, setValorBeneficio] = useState("");
  const [mediaSalarios, setMediaSalarios] = useState("");
  const [anosContribuicao, setAnosContribuicao] = useState("");
  const [sexoFalecido, setSexoFalecido] = useState("");
  const [acidenteTrabalho, setAcidenteTrabalho] = useState("nao");
  const [numDependentes, setNumDependentes] = useState("");
  const [tipoDependente, setTipoDependente] = useState("");
  const [idadeConjuge, setIdadeConjuge] = useState("");
  const [dependenteInvalido, setDependenteInvalido] = useState("nao");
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
      const dependentes = Math.max(1, parseNumber(numDependentes));
      const idade = parseNumber(idadeConjuge);
      const comInvalido = tipoDependente === "filho_invalido" || dependenteInvalido === "sim";
      const porAcidente = acidenteTrabalho === "sim";

      // Quem ainda não era aposentado: a base é a aposentadoria por incapacidade permanente a que teria direito
      // na data do óbito, não o salário (Emenda Constitucional 103/2019, arts. 23 e 26; item 145 do SEO-LOOP).
      const hipotetica =
        aposentado === "nao"
          ? aposentadoriaPorIncapacidade(
              parseValue(mediaSalarios),
              parseNumber(anosContribuicao),
              sexoFalecido === "F" ? "F" : "M",
              porAcidente,
              PISO_INSS,
              TETO_INSS,
            )
          : null;
      const beneficio = hipotetica ? hipotetica.valor : parseValue(valorBeneficio);

      // Emenda Constitucional 103/2019, art. 23 (50% + 10 pontos por dependente; 100% com dependente
      // inválido ou com deficiência intelectual, mental ou grave) e Lei 8.213/1991, art. 33 (piso e teto).
      const pensao = calcularPensaoMorte(beneficio, dependentes, comInvalido, PISO_INSS, TETO_INSS);

      // Duração para cônjuge: Lei 8.213/1991, art. 77, § 2º, V, com as idades da Portaria ME 424/2020
      // (óbitos desde 01/01/2021). Lido em gov.br/inss em 15/12/2026.
      let duracao = "";
      if (tipoDependente === "conjuge") {
        if (idade < 22) duracao = "3 anos";
        else if (idade < 28) duracao = "6 anos";
        else if (idade < 31) duracao = "10 anos";
        else if (idade < 42) duracao = "15 anos";
        else if (idade < 45) duracao = "20 anos";
        else duracao = "Vitalícia";
        duracao += ", se havia 18 contribuições e 2 anos de casamento ou união; sem isso, em regra, 4 meses";
      } else if (tipoDependente === "filho_menor") {
        duracao = "Até os 21 anos";
      } else if (tipoDependente === "filho_invalido") {
        duracao = "Enquanto durar a invalidez ou a deficiência";
      } else {
        duracao = "Conforme tipo de dependência";
      }

      const items: CalculationResult["items"] = [];
      if (hipotetica) {
        let comoChegou = porAcidente
          ? "100% da média, porque a morte veio de acidente do trabalho ou de doença profissional ou do trabalho (Emenda Constitucional 103/2019, art. 26, § 3º, II)"
          : `${hipotetica.percentual}% da média: 60% mais 2 pontos por ano de contribuição acima de ${sexoFalecido === "F" ? 15 : 20} anos (Emenda Constitucional 103/2019, art. 26)`;
        if (hipotetica.ajuste === "piso") comoChegou += `; o salário mínimo eleva o valor para ${brl(PISO_INSS)}`;
        if (hipotetica.ajuste === "teto") comoChegou += `; limitada ao teto do INSS (${brl(TETO_INSS)})`;
        items.push(
          {
            label: "Média Salarial Informada",
            value: hipotetica.media,
            description: hipotetica.mediaLimitada
              ? `Limitada ao teto do INSS (${brl(TETO_INSS)} em ${ANO_TETO_INSS})`
              : "Média dos salários de contribuição desde julho de 1994",
          },
          {
            label: "Aposentadoria por Incapacidade",
            value: hipotetica.valor,
            description: `A que teria direito na data do óbito, base da pensão: ${comoChegou}`,
          },
        );
      } else {
        items.push({
          label: "Aposentadoria do Falecido",
          value: pensao.base,
          description: pensao.limitadoAoTeto
            ? `Limitada ao teto do INSS (${brl(TETO_INSS)} em ${ANO_TETO_INSS}): nenhum benefício passa dele`
            : "Valor da aposentadoria que o falecido recebia",
        });
      }
      items.push({
        label: "Percentual da Pensão",
        value: pensao.percentual,
        description: comInvalido
          ? "100%, porque há dependente inválido ou com deficiência intelectual, mental ou grave (Emenda Constitucional 103/2019, art. 23, § 2º)"
          : `50% + 10% × ${dependentes} dependente(s), até 100% (Emenda Constitucional 103/2019, art. 23)`,
        format: "percent" as const,
      });
      if (pensao.pisoAplicado) {
        items.push({
          label: "Piso do INSS",
          value: PISO_INSS,
          description: `A pensão não fica abaixo do salário mínimo (${brl(PISO_INSS)} em ${ANO_SALARIO_MINIMO})`,
        });
      }
      items.push(
        {
          label: "Cota por Dependente",
          value: pensao.cotaPorDependente,
          description: `Valor final dividido entre ${dependentes} dependente(s)`,
        },
        {
          label: "Duração estimada",
          value: 0,
          description: duracao,
          format: "text" as const,
        },
      );

      setResult({
        total: pensao.valorFinal,
        items
      });
      setIsCalculating(false);
    }, 800);
  };

  const dadosDoFalecido =
    aposentado === "sim"
      ? parseValue(valorBeneficio) > 0
      : aposentado === "nao" && parseValue(mediaSalarios) > 0 && anosContribuicao !== "" && sexoFalecido !== "";
  const isValid = dadosDoFalecido && parseNumber(numDependentes) >= 1 && tipoDependente && (tipoDependente !== "conjuge" || parseNumber(idadeConjuge) > 0);

  return (
    <div className="space-y-8">
      <Card className="p-6 md:p-8">
        <h2 className="text-xl font-semibold mb-6">Dados para Cálculo</h2>

        <h3 className="text-base font-semibold mb-4">Sobre quem faleceu</h3>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="aposentado">O falecido já era aposentado?</Label>
            <Select value={aposentado} onValueChange={setAposentado}>
              <SelectTrigger id="aposentado">
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sim">Sim, recebia aposentadoria do INSS</SelectItem>
                <SelectItem value="nao">Não, ainda não era aposentado</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {aposentado === "sim" && (
            <CalculatorInput
              id="valorBeneficio"
              label="Valor da Aposentadoria"
              value={valorBeneficio}
              onChange={setValorBeneficio}
              placeholder="R$ 0,00"
              tooltip="Valor mensal bruto da aposentadoria que o falecido recebia do INSS"
              type="currency"
            />
          )}

          {aposentado === "nao" && (
            <>
              <CalculatorInput
                id="mediaSalarios"
                label="Média Salarial desde 07/1994"
                value={mediaSalarios}
                onChange={setMediaSalarios}
                placeholder="R$ 0,00"
                tooltip="Média de todos os salários de contribuição desde julho de 1994, corrigidos. Os salários aparecem no extrato do CNIS, no Meu INSS"
                type="currency"
              />

              <CalculatorInput
                id="anosContribuicao"
                label="Anos de Contribuição"
                value={anosContribuicao}
                onChange={setAnosContribuicao}
                placeholder="Ex: 20"
                tooltip="Tempo de contribuição até a data do óbito, em anos completos (está no CNIS)"
                type="number"
                min={0}
                max={50}
              />

              <div className="space-y-2">
                <Label htmlFor="sexoFalecido">Sexo de quem faleceu</Label>
                <Select value={sexoFalecido} onValueChange={setSexoFalecido}>
                  <SelectTrigger id="sexoFalecido">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="M">Masculino</SelectItem>
                    <SelectItem value="F">Feminino</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="acidenteTrabalho">Morte por acidente do trabalho?</Label>
                <Select value={acidenteTrabalho} onValueChange={setAcidenteTrabalho}>
                  <SelectTrigger id="acidenteTrabalho">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="nao">Não</SelectItem>
                    <SelectItem value="sim">Sim (100% da média)</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Inclui doença profissional ou do trabalho (Emenda Constitucional 103/2019, art. 26, § 3º, II).
                </p>
              </div>
            </>
          )}
        </div>

        <h3 className="text-base font-semibold mt-8 mb-4">Sobre os dependentes</h3>
        <div className="grid gap-6 md:grid-cols-2">
          <CalculatorInput
            id="numDependentes"
            label="Número de Dependentes"
            value={numDependentes}
            onChange={setNumDependentes}
            placeholder="Ex: 2"
            tooltip="Quantos dependentes irão receber a pensão"
            type="number"
            min={1}
            max={10}
          />

          <div className="space-y-2">
            <Label htmlFor="tipoDependente">Tipo de Dependente Principal</Label>
            <Select value={tipoDependente} onValueChange={setTipoDependente}>
              <SelectTrigger id="tipoDependente">
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="conjuge">Cônjuge/Companheiro(a)</SelectItem>
                <SelectItem value="filho_menor">Filho(a) menor de 21 anos</SelectItem>
                <SelectItem value="filho_invalido">Filho(a) inválido(a) ou com deficiência</SelectItem>
                <SelectItem value="pais">Pais (se dependentes)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {tipoDependente === "conjuge" && (
            <CalculatorInput
              id="idadeConjuge"
              label="Idade do Cônjuge na data do óbito"
              value={idadeConjuge}
              onChange={setIdadeConjuge}
              placeholder="Ex: 35"
              tooltip="A lei conta a idade do cônjuge ou companheiro(a) no dia do óbito"
              type="number"
              min={18}
              max={100}
            />
          )}

          {tipoDependente && tipoDependente !== "filho_invalido" && (
            <div className="space-y-2">
              <Label htmlFor="dependenteInvalido">Algum dependente inválido ou com deficiência?</Label>
              <Select value={dependenteInvalido} onValueChange={setDependenteInvalido}>
                <SelectTrigger id="dependenteInvalido">
                  <SelectValue placeholder="Selecione" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="nao">Não</SelectItem>
                  <SelectItem value="sim">Sim (pensão de 100%)</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                Vale para dependente inválido ou com deficiência intelectual, mental ou grave (Emenda Constitucional 103/2019, art. 23, § 2º).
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
          {isCalculating ? "Calculando..." : "Calcular Pensão por Morte"}
        </Button>
        <AvisoFaltaPreencher mostrar={!isValid} />
      </Card>

      {result && (
        <CalculatorResult
          total={result.total}
          items={result.items}
          specialty="previdenciario"
          calculatorType="pensao-morte"
        />
      )}

      <CalculatorDisclaimer />

      <Card className="p-6 bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
        <h3 className="font-semibold mb-3">Regras da Pensão por Morte (Pós-Reforma 2019)</h3>
        <ul className="text-sm text-muted-foreground space-y-2">
          <li>• <strong>Cálculo:</strong> 50% da aposentadoria do falecido + 10% por dependente (máximo 100%); 100% se houver dependente inválido ou com deficiência intelectual, mental ou grave</li>
          <li>• <strong>Falecido que não era aposentado:</strong> a conta parte da aposentadoria por incapacidade permanente a que ele teria direito na data do óbito: 60% da média dos salários desde julho de 1994, mais 2 pontos por ano de contribuição acima de 20 anos (homens) ou 15 (mulheres); 100% da média se a morte veio de acidente do trabalho ou de doença profissional ou do trabalho</li>
          <li>• <strong>Piso:</strong> 1 salário mínimo ({brl(PISO_INSS)} em {ANO_SALARIO_MINIMO})</li>
          <li>• <strong>Cônjuge:</strong> de 3 anos a vitalícia, conforme a idade na data do óbito (vitalícia a partir de 45 anos); em regra, 4 meses se não havia 18 contribuições ou 2 anos de casamento ou união</li>
          <li>• <strong>Filhos:</strong> até 21 anos, mesmo que esteja na faculdade</li>
          <li>• <strong>Filhos inválidos ou com deficiência intelectual, mental ou grave:</strong> enquanto durar a condição</li>
          <li>• <strong>Importante:</strong> cada dependente recebe uma cota-parte; quando um perde o direito, a cota dele não passa aos demais, e a pensão só continua em 100% se restarem cinco ou mais</li>
        </ul>
      </Card>
    </div>
  );
};

export default DeathPensionCalculator;
