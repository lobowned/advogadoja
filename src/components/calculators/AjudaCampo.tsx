import type { ReactNode } from "react";
import { HelpCircle } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

/** "?" ao lado do campo. Abre no toque: a dica de passar o mouse não existe no celular. */
const AjudaCampo = ({ campo, children }: { campo?: string; children: ReactNode }) => (
  <Popover>
    <PopoverTrigger asChild>
      <button
        type="button"
        aria-label={campo ? `Ajuda: ${campo}` : "Ajuda sobre este campo"}
        className="-m-2 rounded-full p-2 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <HelpCircle className="h-4 w-4" aria-hidden="true" />
      </button>
    </PopoverTrigger>
    <PopoverContent side="top" collisionPadding={16} className="w-auto max-w-[280px] p-3 text-sm">
      {children}
    </PopoverContent>
  </Popover>
);

export default AjudaCampo;
