import { Suspense, lazy, useEffect, useState } from "react";

const Toaster = lazy(() => import("@/components/ui/toaster").then((m) => ({ default: m.Toaster })));
const Sonner = lazy(() => import("@/components/ui/sonner").then((m) => ({ default: m.Toaster })));

/** Avisos na tela ("copiado", "enviado"): baixados depois que a página abre, para não pesar na abertura. */
const AvisosNaTela = () => {
  const [pronto, setPronto] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setPronto(true), 1500);
    return () => window.clearTimeout(t);
  }, []);
  if (!pronto) return null;
  return (
    <Suspense fallback={null}>
      <Toaster />
      <Sonner />
    </Suspense>
  );
};

export default AvisosNaTela;
