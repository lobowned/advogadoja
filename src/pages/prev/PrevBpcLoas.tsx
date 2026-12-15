import PrevAreaPage from "@/components/prev/PrevAreaPage";
import { WHATSAPP_MESSAGES } from "@/lib/prev-config";

export default function PrevBpcLoas() {
  return (
    <PrevAreaPage
      metaTitle="BPC / LOAS — 1 salário pra idoso e pessoa com deficiência"
      metaDescription="BPC/LOAS é 1 salário mínimo todo mês pra idoso de 65+ ou pessoa com deficiência em família de baixa renda. Não precisa ter contribuído ao INSS. A gente te ajuda a pedir."
      canonicalPath="/prev/bpc-loas"
      breadcrumb="Em quais casos eu ajudo / BPC / LOAS"
      lawyerId="marcos-oliveira"
      quizKey="bpc-loas"
      stats={[
        { number: "1 salário", label: "Mínimo todo mês (revisto a cada 2 anos)" },
        { number: "65 anos", label: "Idade mínima (PCD não tem idade)" },
        { number: "1/4", label: "Salário mín. de renda per capita máxima" },
      ]}
      commonMistakes={[
        "Não atualizar o CadÚnico nos últimos 24 meses — INSS nega de cara.",
        "Esquecer pessoas que moram na casa (ou incluir quem não mora) — composição familiar errada zera o pedido.",
        "Não juntar comprovantes de gastos com saúde, fraldas, remédios — esses gastos diminuem a renda efetiva e podem viabilizar o benefício mesmo acima de 1/4 do salário.",
        "Ir na perícia/avaliação social sem preparo — explicar bem o impacto da deficiência no dia a dia é decisivo.",
        "Pedir BPC enquanto recebe outro benefício do INSS — não acumula com aposentadoria.",
      ]}
      heroTitle={
        <>
          1 salário do governo,{" "}
          <span className="italic text-prev-gold">todo mês</span>.
        </>
      }
      heroSubtitle="O BPC/LOAS é um direito de quem mais precisa: idoso de 65 anos ou mais, ou pessoa com deficiência, em família com renda baixa. Não precisa ter trabalhado nem ter pago INSS um dia sequer. Mas tem regra, tem prova, e o INSS nega bastante. Eu te ajudo do começo ao fim."
      whoSectionTitle="Quem pode receber"
      whoItems={[
        "Idoso a partir de 65 anos, brasileiro ou português morando no Brasil.",
        "Pessoa com deficiência de qualquer idade — com impedimento de pelo menos 2 anos que dificulta vida em sociedade.",
        "Renda da família dividida pelo número de pessoas tem que dar menos de 1/4 do salário mínimo (em alguns casos é possível chegar até 1/2).",
        "Não pode estar recebendo outro benefício do INSS ou aposentadoria. Bolsa Família pode acumular.",
        "Família tem que estar inscrita no CadÚnico (o CRAS do seu bairro faz isso, é grátis).",
      ]}
      docsSectionTitle="Documentos para começar"
      docsItems={[
        "RG e CPF de todo mundo que mora na mesma casa.",
        "Comprovante de endereço recente.",
        "Comprovantes de renda de TODOS da casa (carteira, holerite, extrato, declaração).",
        "Inscrição no CadÚnico atualizada nos últimos 24 meses (vai no CRAS).",
        "Pra pessoa com deficiência: laudos médicos com CID, exames, relatórios, receitas de remédio contínuo.",
        "Comprovantes de gastos com saúde, fraldas, remédios, cuidador (importante pra ampliar o critério de renda).",
      ]}
      strategyTitle="Como funciona com a gente"
      strategyText={`A primeira coisa que a gente confere é o CadÚnico atualizado e a composição familiar correta — sem isso o INSS nega de cara. Depois orientamos como dar entrada no pedido e qual documentação reunir.

No caso de pessoa com deficiência, o INSS faz 2 avaliações: uma com médico, outra com assistente social. Preparamos você e a família pra ambas — porque é nisso que a maioria das pessoas perde o benefício (avaliação superficial, sem mostrar o impacto real no dia a dia).

Se o INSS negar por renda, a gente prova judicialmente que mesmo com a renda formal acima do limite, os gastos com saúde, medicamentos e cuidado fazem a família ser considerada vulnerável (chamada "renda ampliada"). A Justiça reconhece esse argumento há anos.

Casos urgentes (idoso sem condições, PCD sem atendimento) podem ter tutela de urgência — pagamento durante o processo, quando o juiz vê que tem risco grave.`}
      faq={[
        {
          q: "Preciso ter contribuído pro INSS pra receber BPC?",
          a: "Não, não precisa. O BPC não é benefício do INSS no sentido de aposentadoria — é um direito constitucional pra quem mais precisa. Qualquer pessoa que se enquadre nos critérios (idade ou deficiência + renda baixa) pode pedir, mesmo que nunca tenha trabalhado de carteira assinada.",
        },
        {
          q: "Recebo Bolsa Família. Posso pedir BPC também?",
          a: "Pode sim. O valor do Bolsa Família não entra na conta da renda familiar para o BPC (Decreto 6.214/2007, art. 4º, § 2º). Já quando o BPC começa a ser pago, o Bolsa Família pode ser revisto. Vale analisar caso a caso.",
        },
        {
          q: "BPC dá 13º?",
          a: "Não, o BPC não tem 13º. São 12 parcelas iguais a 1 salário mínimo por ano. Também não acumula com aposentadoria e não passa pra filhos/cônjuge se a pessoa morre — é benefício pessoal e intransferível.",
        },
        {
          q: "Quanto demora pra sair o BPC pelo INSS?",
          a: "Pelo acordo homologado no STF (Tema 1.066), o INSS tem até 90 dias para analisar. Na prática varia, especialmente em pedido de pessoa com deficiência (são 2 avaliações). Quando passa muito do prazo ou nega injusto, a gente entra na Justiça com pedido de tutela de urgência — se o juiz conceder, o pagamento pode começar antes do fim do processo. Quem decide o prazo é o juiz.",
        },
        {
          q: "Pessoa com deficiência pode trabalhar e continuar com BPC?",
          a: "Existe regra específica. Como aprendiz, a pessoa com deficiência pode receber o salário e o BPC juntos por até 2 anos (Lei 8.742/1993, art. 21-A, § 2º). Em emprego comum, o BPC é suspenso e pode voltar a ser pago quando o trabalho acabar; quem começa a trabalhar pode ter direito ao auxílio-inclusão. É um ponto delicado: vale conversar antes.",
        },
      ]}
      whatsappMessage={WHATSAPP_MESSAGES.bpcLoas}
    />
  );
}
