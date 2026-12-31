import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { HelpCircle } from "lucide-react";

interface CalculatorInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  tooltip?: string;
  type?: "currency" | "number" | "text";
  min?: number;
  max?: number;
  error?: string;
}

const CalculatorInput = ({
  id,
  label,
  value,
  onChange,
  placeholder,
  tooltip,
  type = "currency",
  min,
  max,
  error
}: CalculatorInputProps) => {
  // Passou do máximo: o campo fica no máximo e aparece o aviso. Antes o dígito era recusado calado e o número
  // ficava cortado: digitar 80 num campo de máximo 60 deixava 8 (item 150b do SEO-LOOP).
  const [noMaximo, setNoMaximo] = useState(false);

  const formatCurrency = (val: string) => {
    const numbers = val.replace(/\D/g, '');
    const amount = parseInt(numbers || '0', 10) / 100;
    return amount.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    
    if (type === "currency") {
      const numbers = rawValue.replace(/\D/g, '');
      onChange(numbers);
    } else if (type === "number") {
      const num = rawValue.replace(/\D/g, '');
      if (max !== undefined && parseInt(num) > max) {
        setNoMaximo(true);
        onChange(String(max));
        return;
      }
      setNoMaximo(false);
      // O mínimo só barra quando o número já tem os dígitos do mínimo. Antes barrava o primeiro dígito, e num
      // campo com mínimo 18 (idade) não dava para digitar "35": o "3" era recusado (item 145b do SEO-LOOP).
      if (min !== undefined && num.length >= String(min).length && parseInt(num) < min) return;
      onChange(num);
    } else {
      onChange(rawValue);
    }
  };

  const displayValue = type === "currency" && value 
    ? `R$ ${formatCurrency(value)}`
    : value;

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Label htmlFor={id} className="text-sm font-medium">
          {label}
        </Label>
        {tooltip && (
          <Tooltip>
            <TooltipTrigger asChild>
              <HelpCircle className="w-4 h-4 text-muted-foreground cursor-help" />
            </TooltipTrigger>
            <TooltipContent className="max-w-[250px]">
              <p className="text-sm">{tooltip}</p>
            </TooltipContent>
          </Tooltip>
        )}
      </div>
      <Input
        id={id}
        inputMode={type === "text" ? undefined : "numeric"} // valor e número: abre o teclado numérico no celular
        autoComplete="off"
        value={displayValue}
        onChange={handleChange}
        placeholder={placeholder}
        className={error ? "border-destructive" : ""}
      />
      {error && (
        <p className="text-xs text-destructive">{error}</p>
      )}
      {!error && noMaximo && max !== undefined && (
        <p className="text-xs text-muted-foreground" role="status">Máximo: {max.toLocaleString("pt-BR")}</p>
      )}
    </div>
  );
};

export default CalculatorInput;
