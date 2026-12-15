import PrevAreaPage from "@/components/prev/PrevAreaPage";
import { WHATSAPP_MESSAGES } from "@/lib/prev-config";

export default function PrevAuxilioDoenca() {
  return (
    <PrevAreaPage
      metaTitle="Auxílio-Doença do INSS — INSS negou? Como recorrer"
      metaDescription="Auxílio-doença do INSS para trabalhador afastado por doença. INSS negou ou cortou? A gente te ajuda a recorrer e ir pra Justiça se precisar."
      canonicalPath="/prev/auxilio-doenca"
      breadcrumb="Previdenciário / Auxílio-Doença"
      quizKey="auxilio-doenca"
      stats={[
        { number: "WhatsApp", label: "Atendimento do começo ao fim pelo celular" },
        { number: "Seg a sex", label: "Das 8h às 18h, com resposta da equipe" },
        { number: "Bahia", label: "Atendimento online em todo o estado" },
      ]}
      commonMistakes={[
        "Ir na perícia sem laudos médicos completos e atualizados: sem documento, o perito não tem como confirmar a incapacidade.",
        "Deixar passar o prazo da prorrogação: o pedido é feito nos últimos 15 dias antes da data marcada para o fim do benefício, pelo Meu INSS ou pelo 135.",
        "Aceitar a alta médica do INSS sem questionar quando ainda não tem condição de trabalhar.",
        "Em acidente de trabalho, deixar a empresa não emitir a CAT: sem ela fica mais difícil mostrar que foi acidente de trabalho.",
        "Recorrer sem ler o motivo da negativa: o recurso precisa responder ao que o INSS escreveu na carta.",
      ]}
      heroTitle={
        <>
          O INSS <span className="italic text-prev-gold">negou ou cortou</span>{" "}
          o seu auxílio-doença?
        </>
      }
      heroSubtitle="Você ficou doente e ainda não pediu, já pediu e foi negado, ou o pedido ainda está em análise — conte sua situação: a equipe organiza as informações e o advogado analisa o seu caso. Sem juridiquês e sem promessa."
      whoSectionTitle="Quem tem direito ao auxílio-doença?"
      whoItems={[
        "Quem paga INSS (carteira assinada, MEI, autônomo, doméstica, contribuinte facultativo).",
        "Já contribuiu por pelo menos 12 meses — em casos de acidente ou algumas doenças graves, esse tempo é dispensado.",
        "Está afastado do trabalho por mais de 15 dias por causa de doença ou acidente, com comprovação médica.",
        "Em acidente de trabalho ou doença ocupacional não precisa de carência e você ainda tem 12 meses de estabilidade quando voltar.",
      ]}
      docsSectionTitle="O que você vai precisar"
      docsItems={[
        "RG, CPF e comprovante de endereço.",
        "Carteira de Trabalho ou comprovantes de quem paga INSS (carnês, declarações).",
        "Laudos médicos atualizados — quanto mais detalhe, melhor (diagnóstico, CID, tempo de afastamento).",
        "Exames (imagens, sangue, tudo que comprove o problema).",
        "Receitas dos remédios que você está tomando, atestados, comprovantes de tratamento.",
        "Em caso de acidente de trabalho: CAT (a empresa que tem que emitir).",
      ]}
      strategyTitle="Como o escritório conduz o seu caso"
      strategyText={`Primeiro a gente olha junto sua situação: tempo de INSS, qual a doença, se já fez perícia, se já foi negado. Se ainda não pediu, o escritório ajuda a montar o pedido e orienta você para a perícia — porque o resultado da perícia pesa muito na resposta do INSS.

Se o INSS já negou ou cortou, a gente vê se vale a pena recorrer pelo próprio INSS (mais lento) ou ir direto pra Justiça (mais rápido em muitos casos). Na Justiça, o juiz costuma nomear um perito novo, o que ajuda muito quando a perícia do INSS foi superficial.

Em casos urgentes (você sem renda, doença grave, sem condições de esperar), o escritório faz um pedido urgente ao juiz (a chamada tutela de urgência) — o juiz pode mandar o INSS começar a pagar enquanto o processo continua.

Se a incapacidade se mostrar permanente, o advogado avalia o pedido de aposentadoria por invalidez.`}
      faq={[
        {
          q: "INSS negou. E agora, posso recorrer?",
          a: "Pode sim. Tem 2 caminhos: recorrer pelo próprio INSS (Junta de Recursos, prazo de 30 dias) ou ir direto pra Justiça. Quando o motivo foi a perícia médica, ir pra Justiça costuma valer a pena, porque o juiz nomeia perito novo. O advogado avalia o seu caso e explica qual caminho faz mais sentido.",
        },
        {
          q: "Sou MEI / autônomo. Recebo auxílio-doença?",
          a: "Recebe sim. Se você paga INSS regularmente (pelo MEI ou como contribuinte individual) e já tem 12 contribuições, tem o mesmo direito de qualquer trabalhador. Acidente de qualquer natureza e algumas doenças graves dispensam essas 12 contribuições. Precisa estar com a qualidade de segurado quando ficar doente.",
        },
        {
          q: "Quanto vou receber de auxílio-doença?",
          a: "Em geral é 91% do salário de benefício (a média das contribuições desde julho de 1994), limitado à média dos últimos 12 salários de contribuição e ao teto do INSS, e nunca abaixo de 1 salário mínimo (Lei 8.213/1991, arts. 29, § 10, e 61). Erros no cálculo acontecem; vale conferir.",
        },
        {
          q: "Meu chefe pode me demitir enquanto recebo auxílio?",
          a: "Não. Enquanto você recebe auxílio-doença, seu contrato fica suspenso (sem demissão). Quando o auxílio termina, em caso de acidente de trabalho ou doença ocupacional você tem 12 meses de estabilidade. Em doença comum, sem estabilidade legal — mas se a empresa demitir logo no retorno por causa da doença, pode dar pra questionar.",
        },
        {
          q: "O INSS deu alta mas eu não posso voltar a trabalhar.",
          a: "Você pode pedir a prorrogação nos últimos 15 dias antes da data marcada para o fim do benefício, pelo Meu INSS ou ligando 135. Se o benefício saiu só com o envio do atestado (Atestmed), as regras são outras: confira no 135. Se a prorrogação for negada, cabe recurso em 30 dias ou ação na Justiça (com pedido de tutela de urgência se for grave). Voltar a trabalhar doente pode piorar tudo. Não deixa pra última hora.",
        },
      ]}
      leiaTambem={[{"href":"/artigos/previdenciario/inss-negou-auxilio-doenca-o-que-fazer","label":"INSS negou ou cortou o auxílio-doença: o que fazer"},{"href":"/artigos/trabalhista/alta-do-inss-empresa-nao-aceita-de-volta","label":"INSS deu alta e a empresa não aceita de volta"}]}
      whatsappMessage={WHATSAPP_MESSAGES.auxilioDoenca}
    />
  );
}
