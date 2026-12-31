/** Diz por que o botão de calcular está apagado. Some quando os campos obrigatórios estão completos. */
const AvisoFaltaPreencher = ({ mostrar }: { mostrar: boolean }) =>
  mostrar ? (
    <p role="status" className="mt-3 text-center text-sm text-muted-foreground">
      Preencha os campos acima para liberar o cálculo.
    </p>
  ) : null;

export default AvisoFaltaPreencher;
