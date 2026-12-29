import { calculatorSchemas } from "@/data/calculator-schemas";

/**
 * Perguntas frequentes da calculadora, na tela. São as mesmas do FAQPage (JSON-LD) e do HTML pronto
 * (vite-plugin-static-seo), todas em src/data/calculator-schemas.ts.
 *
 * Até 29/12/2026 nenhuma página de calculadora mostrava essas perguntas: elas existiam só nos dados
 * estruturados e no HTML pronto, que some quando o React monta a página. O Google pede que o conteúdo
 * marcado como FAQ esteja visível, e a página montada ficava com pouco texto (item 176 do SEO-LOOP).
 */
const CalculatorFaq = ({ id }: { id: string }) => {
  const faqs = calculatorSchemas[id]?.faqs;
  if (!faqs?.length) return null;

  return (
    <section className="py-8 md:py-12" aria-labelledby={`perguntas-${id}`}>
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 id={`perguntas-${id}`} className="text-xl md:text-2xl font-bold text-foreground mb-4">
          Perguntas frequentes
        </h2>
        <dl className="divide-y divide-border border-y border-border">
          {faqs.map((f) => (
            <div key={f.question} className="py-4">
              <dt className="font-semibold text-foreground">{f.question}</dt>
              <dd className="mt-2 text-foreground/80 leading-relaxed">{f.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default CalculatorFaq;
