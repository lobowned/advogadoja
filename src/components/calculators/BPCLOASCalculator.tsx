import AvisoFaltaPreencher from "./AvisoFaltaPreencher";
import { useState } from "react";
import { Link } from "react-router-dom";
import { SALARIO_MINIMO, ANO_SALARIO_MINIMO, brl } from "@/data/valores-vigentes";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { CheckCircle, XCircle, AlertCircle } from "lucide-react";
import CalculatorInput from "./CalculatorInput";
import CalculatorDisclaimer from "./CalculatorDisclaimer";

const BPCLOASCalculator = () => {
  const [idadeBeneficiario, setIdadeBeneficiario] = useState("");
  const [possuiDeficiencia, setPossuiDeficiencia] = useState("");
  const [rendaFamiliar, setRendaFamiliar] = useState("");
  const [numPessoas, setNumPessoas] = useState("");
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<{
    elegivel: boolean;
    motivo: string;
    rendaPerCapita: number;
    valorBeneficio: number;
    documentos: string[];
    rendaAcima: boolean;
    criterioPessoal: boolean;
  } | null>(null);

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
      const idade = parseNumber(idadeBeneficiario);
      const renda = parseValue(rendaFamiliar);
      const pessoas = parseNumber(numPessoas);
      
      const salarioMinimo = SALARIO_MINIMO;
      const limiteRendaPerCapita = salarioMinimo / 4; // 1/4 do salário mínimo
      const rendaPerCapita = renda / pessoas;
      
      let elegivel = false;
      let motivo = "";
      
      // Verificar elegibilidade
      const atendeCriterioRenda = rendaPerCapita <= limiteRendaPerCapita;
      const atendeCriterioIdade = idade >= 65;
      const atendeCriterioDeficiencia = possuiDeficiencia === "sim";
      
      if (!atendeCriterioRenda) {
        elegivel = false;
        motivo = `Renda por pessoa (${brl(rendaPerCapita)}) acima do limite de ${brl(limiteRendaPerCapita)} (1/4 do salário mínimo)`;
      } else if (atendeCriterioIdade || atendeCriterioDeficiencia) {
        elegivel = true;
        if (atendeCriterioIdade) {
          motivo = "Idoso com 65+ anos e renda dentro do limite";
        } else {
          motivo = "Pessoa com deficiência e renda dentro do limite";
        }
      } else {
        elegivel = false;
        motivo = "Não atende ao critério de idade (65+) nem possui deficiência de longo prazo";
      }
      
      const documentos = [
        "CPF e RG de todos os membros da família",
        "Comprovante de residência atualizado",
        "Comprovantes de renda de todos (ou declaração de ausência)",
        "Certidão de nascimento/casamento",
        possuiDeficiencia === "sim" ? "Laudos médicos (deficiência de longo prazo)" : "",
        "Cadastro Único (CadÚnico) atualizado"
      ].filter(Boolean);

      setResult({
        elegivel,
        motivo,
        rendaPerCapita,
        valorBeneficio: elegivel ? salarioMinimo : 0,
        documentos,
        rendaAcima: !atendeCriterioRenda,
        criterioPessoal: atendeCriterioIdade || atendeCriterioDeficiencia
      });
      setIsCalculating(false);
    }, 800);
  };

  const isValid = idadeBeneficiario && possuiDeficiencia && rendaFamiliar && numPessoas;

  return (
    <div className="space-y-8">
      <Card className="p-6 md:p-8">
        <h2 className="text-xl font-semibold mb-6">Verifique sua Elegibilidade</h2>
        
        <div className="grid gap-6 md:grid-cols-2">
          <CalculatorInput
            id="idadeBeneficiario"
            label="Idade do Beneficiário"
            value={idadeBeneficiario}
            onChange={setIdadeBeneficiario}
            placeholder="Ex: 67"
            tooltip="Idade da pessoa que solicita o benefício"
            type="number"
            min={0}
            max={120}
          />

          <div className="space-y-2">
            <Label htmlFor="possuiDeficiencia">Possui deficiência de longo prazo?</Label>
            <Select value={possuiDeficiencia} onValueChange={setPossuiDeficiencia}>
              <SelectTrigger id="possuiDeficiencia">
                <SelectValue placeholder="Selecione" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sim">Sim</SelectItem>
                <SelectItem value="nao">Não</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">Impedimento físico, mental, intelectual ou sensorial que dura ou deve durar 2 anos ou mais (Lei 8.742/1993, art. 20, §§ 2º e 10).</p>
          </div>

          <CalculatorInput
            id="rendaFamiliar"
            label="Renda da Família (por mês)"
            value={rendaFamiliar}
            onChange={setRendaFamiliar}
            placeholder="R$ 0,00"
            tooltip="Soma da renda mensal das pessoas da família que moram juntas; logo abaixo, quem conta e o que não entra"
            type="currency"
          />

          <CalculatorInput
            id="numPessoas"
            label="Pessoas da Família"
            value={numPessoas}
            onChange={setNumPessoas}
            placeholder="Ex: 3"
            tooltip="Quem pede o benefício e os parentes da lista abaixo que moram junto"
            type="number"
            min={1}
            max={20}
          />
        </div>

        <div className="mt-6 rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground space-y-2">
          <p><strong className="text-foreground">Quem conta na família:</strong> quem pede o benefício, o cônjuge ou companheiro, os pais (ou o padrasto e a madrasta), os irmãos solteiros, os filhos e enteados solteiros e os menores tutelados, desde que morem juntos (Lei 8.742/1993, art. 20, § 1º). Pela lei, tios, primos, avós, netos e filhos casados ficam fora dessa conta.</p>
          <p><strong className="text-foreground">O que não entra na renda:</strong> o BPC ou outro benefício do INSS de até 1 salário mínimo, como aposentadoria ou pensão, recebido por outro idoso com mais de 65 anos ou outra pessoa com deficiência da família (§ 14); bolsa de estágio e salário de aprendiz (§ 9º).</p>
        </div>

        <Button
          onClick={handleCalculate}
          disabled={!isValid || isCalculating}
          className="w-full mt-8"
          size="lg"
        >
          {isCalculating ? "Verificando..." : "Verificar Elegibilidade BPC/LOAS"}
        </Button>
        <AvisoFaltaPreencher mostrar={!isValid} />
      </Card>

      {result && (
        <Card className={`p-6 md:p-8 ${result.elegivel ? 'bg-amber-50 dark:bg-amber-950/20 border-amber-300' : 'bg-red-50 dark:bg-red-950/20 border-red-300'}`}>
          <div className="flex items-start gap-4 mb-6">
            {result.elegivel ? (
              <CheckCircle className="w-8 h-8 text-amber-500 flex-shrink-0" />
            ) : (
              <XCircle className="w-8 h-8 text-red-500 flex-shrink-0" />
            )}
            <div>
              <h3 className="text-xl font-bold mb-2">
                {result.elegivel ? "Pelos dados informados, os critérios de idade ou deficiência e de renda estão preenchidos" : "Pelos dados informados, algum critério não está preenchido"}
              </h3>
              <p className="text-muted-foreground">{result.motivo}</p>
              {result.rendaAcima && result.criterioPessoal && (
                <p className="text-muted-foreground mt-2">Mesmo com a renda acima desse limite, a lei permite provar a necessidade por outros meios, como os gastos com remédios, fraldas, alimentação especial e tratamento que o SUS não fornece (Lei 8.742/1993, art. 20, § 11, e art. 20-B). Esses casos pedem a análise dos documentos da família.</p>
              )}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 mb-6">
            <div className="bg-background/50 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">Renda Per Capita</p>
              <p className="text-xl font-bold">{brl(result.rendaPerCapita)}</p>
              <p className="text-xs text-muted-foreground">Limite: {brl(SALARIO_MINIMO / 4)} (1/4 do salário mínimo de {ANO_SALARIO_MINIMO})</p>
            </div>
            <div className="bg-background/50 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">Valor do Benefício</p>
              <p className="text-xl font-bold text-primary">
                {result.elegivel ? brl(result.valorBeneficio) : "---"}
              </p>
              <p className="text-xs text-muted-foreground">1 salário mínimo mensal</p>
            </div>
          </div>

          {result.elegivel && (
            <div className="bg-background/50 p-4 rounded-lg">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                Documentos Necessários
              </h4>
              <ul className="text-sm space-y-1">
                {result.documentos.map((doc, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="text-sm text-muted-foreground mt-6">
            Este resultado é uma simulação e olha só a idade e a renda informadas. A análise do caso
            considera também os documentos e a situação da família.
          </p>
          <Button asChild size="lg" className="w-full mt-4">
            <Link to="/prev/bpc-loas">Contar o meu caso ao escritório</Link>
          </Button>
        </Card>
      )}

      <CalculatorDisclaimer />

      <Card className="p-6 bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800">
        <h3 className="font-semibold mb-3">O que é o BPC/LOAS?</h3>
        <ul className="text-sm text-muted-foreground space-y-2">
          <li>• <strong>BPC:</strong> Benefício de Prestação Continuada (1 salário mínimo/mês)</li>
          <li>• <strong>LOAS:</strong> Lei Orgânica de Assistência Social</li>
          <li>• <strong>Quem tem direito:</strong> Idosos 65+ OU pessoas com deficiência de longo prazo</li>
          <li>• <strong>Requisito de renda:</strong> renda por pessoa da família de até 1/4 do salário mínimo; acima disso, a necessidade pode ser provada por outros meios (art. 20, § 11)</li>
          <li>• <strong>Mais de uma pessoa na família:</strong> o BPC pode ser pago a mais de um membro da mesma família (art. 20, § 15)</li>
          <li>• <strong>Não é aposentadoria:</strong> é benefício assistencial, não exige contribuição ao INSS</li>
          <li>• <strong>CadÚnico:</strong> é obrigatório estar inscrito</li>
        </ul>
      </Card>
    </div>
  );
};

export default BPCLOASCalculator;
