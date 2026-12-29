import PrevAreaPage from "@/components/prev/PrevAreaPage";
import { WHATSAPP_MESSAGES } from "@/lib/prev-config";

export default function PrevSalarioMaternidade() {
  return (
    <PrevAreaPage
      metaTitle="Salário-Maternidade do INSS: quem pode e como pedir"
      metaDescription="Salário-maternidade do INSS é pra gestante, adotante ou guardiã. Empregada, MEI, autônoma e doméstica podem pedir. INSS negou? Conte o caso ao escritório."
      canonicalPath="/prev/salario-maternidade"
      breadcrumb="Previdenciário / Salário-Maternidade"
      quizKey="salario-maternidade"
      palette="rose"
      stats={[
        { number: "WhatsApp", label: "Atendimento do começo ao fim pelo celular" },
        { number: "Seg a sex", label: "Das 8h às 18h, com resposta da equipe" },
        { number: "Bahia", label: "Atendimento online em todo o estado" },
      ]}
      commonMistakes={[
        "Não contar tempo de período de graça quando desempregada — você pode ainda ter qualidade de segurada.",
        "Aceitar negativa por falta de carência sendo MEI ou autônoma: o STF derrubou a exigência de 10 meses em 2024 (ADI 2.110).",
        "Adotantes não saberem que têm 120 dias igual mãe biológica (regra mudou em 2009).",
        "Aceitar valor baixo da empresa (deveria ser salário integral pra CLT, não calculado errado).",
        "Perder o prazo de 180 dias após o parto pra pedir o benefício.",
      ]}
      heroTitle={
        <>
          Vai ser{" "}
          <span className="italic text-prev-gold">mãe?</span>
          <br />O INSS paga 120 dias.
        </>
      }
      heroSubtitle="O salário-maternidade é um benefício de quem é segurada do INSS: empregada, MEI, autônoma, doméstica, trabalhadora do campo. Em alguns casos, mesmo desempregada. As regras mudam conforme a categoria, e o escritório confere a sua antes do pedido."
      whoSectionTitle="Quem tem direito"
      whoItems={[
        "Empregada com carteira assinada (até doméstica) — recebe direto pelo empregador, sem carência.",
        "MEI, contribuinte individual e facultativa — sem carência: depois da decisão do STF, o INSS deixou de exigir as 10 contribuições (Instrução Normativa 188/2025). É preciso ser segurada na data do parto.",
        "Trabalhadora rural / segurada especial — também sem carência: o INSS deixou de exigir os 10 meses de atividade rural (Instrução Normativa 188/2025). Precisa provar o trabalho na roça na época do parto.",
        "Desempregada com qualidade de segurada — quem perdeu o emprego recentemente e ainda está no período de graça do INSS pode pedir.",
        "Adotantes (qualquer idade da criança) e guardiãs judiciais também têm direito.",
        "Em caso de natimorto ou aborto não criminoso, também há direito (a partir de 23 semanas é maternidade integral; antes disso pode ser auxílio-doença).",
      ]}
      docsSectionTitle="O que você vai precisar"
      docsItems={[
        "RG, CPF e comprovante de endereço.",
        "Carteira de Trabalho ou comprovantes de quem paga INSS (carnês, declarações, contratos).",
        "Certidão de nascimento da criança (ou termo de adoção / guarda).",
        "Atestado médico com data prevista do parto (pra pedir antes do nascimento) ou data do parto.",
        "Pra rural: autodeclaração de segurada especial, notas de produtor, contratos de arrendamento.",
        "Pra desempregada: rescisão do último emprego, comprovantes de tentativa de emprego.",
      ]}
      strategyTitle="Como a gente conduz seu caso"
      strategyText={`Primeiro a gente confirma sua qualidade de segurada e confere a regra da sua categoria. Para MEI e autônoma, a exigência de 10 contribuições antes do parto deixou de valer em 2024 (veja a pergunta sobre MEI, abaixo). Desempregada precisa ainda estar no período de graça (que pode chegar a 36 meses em alguns casos). Cada situação tem regra própria.

Depois orientamos o pedido pelo Meu INSS — pra empregada com carteira é a empresa que paga, mas pra todas as outras é o INSS direto. Acompanhamos o processo até o pagamento começar.

Quando o INSS nega (motivo mais comum: "perda da qualidade de segurada"), a gente analisa o histórico real. Há casos em que a contagem do INSS está errada, ou em que existe vínculo sem registro que pode ser provado na Justiça. Nesses casos, avaliamos a ação, com pedido de tutela de urgência quando cabe.

O pedido pode ser feito depois do parto, mas existe prazo. Quanto antes pedir, antes recebe.`}
      faq={[
        {
          q: "Sou MEI. Tenho direito ao salário-maternidade?",
          a: "Tem sim. Desde março de 2024 o INSS não pode exigir 10 meses de contribuição da MEI e da contribuinte individual: o STF derrubou essa carência (ADI 2.110). O que conta é ter a qualidade de segurada na data do parto, com a contribuição do MEI (5% do salário mínimo) em dia. Se o INSS negar por falta de carência, dá pra recorrer.",
        },
        {
          q: "Quanto vou receber de salário-maternidade?",
          a: "Empregada com carteira: o último salário integral. MEI: 1 salário mínimo (porque a contribuição é sobre o mínimo). Autônoma e facultativa: média dos últimos 12 salários-de-contribuição. Rural / segurada especial: 1 salário mínimo. Doméstica: salário integral. São 120 dias (algumas empresas estendem pra 180 voluntariamente).",
        },
        {
          q: "Estou desempregada. Ainda dá pra pedir?",
          a: "Dá sim, se você ainda está no 'período de graça' do INSS — esse é o tempo em que você continua segurada mesmo sem contribuir. Vai de 12 a 36 meses depois da última contribuição, dependendo do seu histórico. Se a criança nascer dentro desse prazo, você tem direito. A gente analisa seu CNIS pra confirmar.",
        },
        {
          q: "Pedi pelo Meu INSS e negaram. Posso recorrer?",
          a: "Pode. Tem 2 caminhos: recurso administrativo na Junta de Recursos do INSS (30 dias pra pedir) ou ação direto na Justiça. Quando o motivo da negativa é discutível (perda da qualidade de segurada, cálculo errado de carência), a Justiça costuma ser o caminho mais direto. Pedimos tutela de urgência por causa do prazo da licença.",
        },
        {
          q: "Adotei uma criança. Tenho direito?",
          a: "Tem sim. Desde 2013 (Lei 12.873/2013), não importa a idade da criança (antes variava por faixa etária). Adotantes e quem tem guarda judicial pra fins de adoção recebem 120 dias de salário-maternidade, igual mãe biológica. Mesmo casal homoafetivo: o casal escolhe quem fica com a licença.",
        },
        {
          q: "E se eu tiver gêmeos? Aumenta o período?",
          a: "Não, infelizmente o INSS continua pagando 120 dias mesmo em gestação múltipla. Algumas empresas e setores específicos (servidor público) têm regras diferentes, mas pelo INSS é o mesmo.",
        },
      ]}
      whatsappMessage={WHATSAPP_MESSAGES.salarioMaternidade}
    />
  );
}
