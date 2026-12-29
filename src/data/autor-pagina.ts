import { AUTHOR_OAB, OFFICE_CNPJ } from "@/data/author";

/**
 * Textos da página do advogado (/advogado-gilberto-riccio), lidos pela página (src/pages/AdvogadoGilbertoRiccio.tsx)
 * e pelo HTML pronto (scripts/vite-plugin-static-seo.ts), para os dois mostrarem o mesmo (item 157 do SEO-LOOP).
 * Até 29/12/2026 o HTML pronto tinha só a introdução e as perguntas (190 palavras), sem o atendimento, as áreas
 * e os links que a página mostra. O título e a descrição continuam no Helmet da página.
 * Só fatos verificáveis: inscrição na OAB, CNPJ, forma de atendimento. Nada de número, resultado, depoimento ou
 * valor (Provimento OAB 205/2021).
 */
export const AUTOR_LINHA = `Advogado, ${AUTHOR_OAB} · Riccio Advocacia · escritório digital na Bahia`;

export const AUTOR_APRESENTACAO =
  "Gilberto Riccio é advogado inscrito na Ordem dos Advogados do Brasil, seccional da Bahia, sob o nº 46.638. " +
  `É o responsável pela Riccio Advocacia (CNPJ ${OFFICE_CNPJ}) e conduz pessoalmente os casos do escritório, do primeiro contato até o fim.`;

export const AUTOR_CNA = { href: "https://cna.oab.org.br/", label: "Conferir inscrição na OAB" };

export const AUTOR_ATENDIMENTO =
  "A Riccio Advocacia não tem endereço para atendimento presencial: é um escritório digital. Tudo é feito online, para pessoas de toda a Bahia.";

export const AUTOR_PASSOS = [
  "Você conta o caso pelo WhatsApp (71) 99633-5109.",
  "Envia os documentos por foto ou PDF, pelo próprio WhatsApp.",
  "Recebe a explicação do caminho possível, dos prazos e do que ainda falta reunir.",
  "Se decidir seguir, os honorários e a forma de pagamento são combinados por escrito, em contrato, antes de qualquer trabalho.",
  "O processo corre nos sistemas eletrônicos dos tribunais, e as novidades importantes chegam a você pelo WhatsApp.",
];

export const AUTOR_AREAS = [
  { href: "/advogado-trabalhista", nome: "Trabalhista", texto: "Rescisão, horas extras, FGTS, vínculo sem carteira e acidente de trabalho." },
  { href: "/advogado-previdenciario", nome: "Previdenciário (INSS)", texto: "Aposentadoria, auxílio por incapacidade, BPC/LOAS, pensão por morte e revisão." },
];

export const AUTOR_SOBRE_TEXTOS =
  "Os guias, artigos e respostas publicados aqui são de responsabilidade do Dr. Gilberto Riccio. Explicam direitos em linguagem simples, " +
  "com base na lei e em fontes oficiais, trazem a data da última atualização e não substituem a análise de um caso concreto.";

export const AUTOR_LINKS_DO_SITE = [
  { href: "/artigos", label: "Artigos" },
  { href: "/perguntas", label: "Perguntas e respostas" },
  { href: "/calculadoras", label: "Calculadoras" },
  { href: "/advogado-bahia", label: "Atendimento na Bahia" },
];

export const AUTOR_PERGUNTAS = [
  { question: "Como confirmo que o Dr. Gilberto Riccio é advogado?", answer: "Pelo Cadastro Nacional dos Advogados (CNA), mantido pelo Conselho Federal da OAB, em cna.oab.org.br. Basta pesquisar pelo nome Gilberto Riccio ou pela inscrição 46.638 da seccional da Bahia." },
  { question: "O escritório atende presencialmente?", answer: "Não. A Riccio Advocacia é um escritório digital: o atendimento é feito pelo WhatsApp, para pessoas de toda a Bahia." },
  { question: "Quem cuida do meu caso?", answer: "O próprio Dr. Gilberto Riccio, que conduz pessoalmente os casos do escritório, do primeiro contato até o fim." },
  { question: "Como são combinados os honorários?", answer: "Antes de qualquer trabalho, o valor e a forma de pagamento são apresentados por escrito, em contrato. O site não divulga valores." },
  { question: "Os textos do site substituem uma consulta?", answer: "Não. Os guias e as respostas explicam direitos em linguagem simples, com base na lei e em fontes oficiais, mas cada caso depende dos documentos e dos fatos." },
];
