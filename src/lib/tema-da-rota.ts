/** Páginas de anúncio (e telas internas) ficam com o visual de antes: mudar a página de destino mexe nas campanhas. */
const VISUAL_ANTERIOR = /^\/(prev|criminal|riccioadvocacia|admin|selecionar-|questionario|concluido|conversao|plano-saude-negou|fraude-bancaria)(\/|$|[a-z])/;
const TRABALHISTA_ANUNCIO = /^\/trabalhista\//;

export const usaTemaNovo = (rota: string): boolean => !VISUAL_ANTERIOR.test(rota) && !TRABALHISTA_ANUNCIO.test(rota);
