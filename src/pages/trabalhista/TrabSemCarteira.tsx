import PrevAreaPage from "@/components/prev/PrevAreaPage";

const WHATSAPP_MESSAGE =
  "Olá! Trabalhei sem carteira assinada e quero saber como cobrar meus direitos.";

export default function TrabSemCarteira() {
  return (
    <PrevAreaPage
      area="trab"
      metaTitle="Trabalhou sem carteira assinada? Como provar e cobrar"
      metaDescription="Trabalhou sem registro e saiu sem receber férias, 13º e FGTS? Veja quando existe vínculo de emprego, como provar e qual o prazo para cobrar."
      canonicalPath="/trabalhista/sem-carteira-assinada"
      breadcrumb="Trabalhista / Sem carteira assinada"
      quizKey="trab-sem-carteira"
      stats={[
        { number: "5 dias", label: "Prazo da empresa para anotar a carteira" },
        { number: "2 anos", label: "Prazo para entrar com a ação após a saída" },
        { number: "5 anos", label: "Período que pode ser cobrado para trás" },
      ]}
      mistakesTitle={
        <>
          O que <span className="italic text-prev-gold">enfraquece</span> o
          caso de quem trabalhou sem registro
        </>
      }
      commonMistakes={[
        "Apagar as conversas com o patrão: mensagem com ordem, horário e cobrança é das provas mais fortes.",
        "Receber só em dinheiro vivo e não guardar nada. Pix, transferência e recibo ajudam a provar o salário.",
        "Perder o contato dos colegas: testemunha que viu você trabalhando costuma decidir o caso.",
        "Esperar passar 2 anos da saída. Depois disso não dá mais para cobrar as verbas na Justiça.",
        "Assinar recibo ou contrato de prestação de serviço na saída sem entender o que está assinando.",
      ]}
      heroTitle={
        <>
          Trabalhou{" "}
          <span className="italic text-prev-gold">sem carteira</span> assinada?
        </>
      }
      heroSubtitle="Quem trabalha todo dia, recebe salário e cumpre ordem é empregado, com ou sem registro. Conte como era o seu trabalho: o advogado analisa se dá para reconhecer o vínculo e o que pode ser cobrado."
      whoSectionTitle="Quando existe vínculo de emprego"
      whoItems={[
        "Você trabalhava pessoalmente: não podia mandar outra pessoa no seu lugar.",
        "O trabalho era habitual: dias e horários combinados, e não um serviço de vez em quando.",
        "Você recebia ordens: tinha chefe, horário, metas ou regras a cumprir.",
        "Havia pagamento: salário, diária ou comissão pelo trabalho.",
        "Reunidos esses quatro pontos, a lei trata como emprego, mesmo sem carteira e mesmo com outro nome no papel (CLT, art. 3º).",
      ]}
      docsSectionTitle="O que ajuda a provar"
      docsItems={[
        "RG, CPF e comprovante de endereço.",
        "Conversas de WhatsApp com o patrão ou com o encarregado.",
        "Comprovantes de Pix, transferências, recibos e anotações de pagamento.",
        "Fotos e vídeos no local de trabalho, uniforme e crachá.",
        "Escalas, folhas de ponto, grupos de trabalho no celular.",
        "Nome e telefone de colegas e clientes que viram você trabalhando.",
      ]}
      strategyTitle="Como o escritório conduz o seu caso"
      strategyText={`O escritório começa entendendo a rotina: quando você entrou, quando saiu, quanto recebia, quem dava as ordens e como era o horário. Depois vê com você quais provas já existem e quais ainda dá para reunir.

Com o vínculo reconhecido, a empresa tem que anotar a carteira com as datas certas e pagar o que ficou para trás no período: férias com um terço, 13º salário, FGTS e, se você foi dispensado, as verbas da rescisão. O tempo trabalhado também passa a contar para o INSS.

A ação corre na Justiça do Trabalho. Existe uma audiência em que as partes podem fazer acordo, e em geral é nela que as testemunhas são ouvidas. Cada etapa é explicada antes, para você saber o que vai acontecer.

Se você era contratado como pessoa jurídica ou como autônomo, o caso pede uma análise à parte: o Supremo Tribunal Federal está julgando esse tipo de contratação e isso afeta o andamento dos processos. O escritório analisa a sua situação e explica o que muda.`}
      faq={[
        {
          q: "Trabalhei sem carteira. Tenho os mesmos direitos de quem é registrado?",
          a: "Se ficar comprovado que era emprego, sim: anotação na carteira, férias com um terço, 13º salário, FGTS e, na dispensa sem justa causa, aviso prévio e multa de 40%. O ponto central é provar que o vínculo existia.",
        },
        {
          q: "Não tenho nenhum papel. Dá para provar?",
          a: "Dá. Na Justiça do Trabalho vale o que acontecia de fato. Conversas no celular, comprovantes de pagamento, fotos e testemunhas servem de prova. Quanto mais cedo você reunir esse material, melhor.",
        },
        {
          q: "Qual o prazo para cobrar?",
          a: "Até 2 anos depois da saída para entrar com a ação, cobrando as verbas dos últimos 5 anos (Constituição, art. 7º, XXIX; CLT, art. 11).",
        },
        {
          q: "Ainda estou trabalhando lá sem registro. Posso fazer alguma coisa?",
          a: "Pode. A empresa tem 5 dias úteis para anotar a carteira depois da admissão (CLT, art. 29). É possível pedir o reconhecimento do vínculo com o contrato em andamento, e há situações em que a falta de registro e de depósitos permite pedir a rescisão por culpa da empresa. Vale analisar antes de tomar qualquer decisão.",
        },
        {
          q: "O tempo sem carteira conta para a aposentadoria?",
          a: "Com o vínculo reconhecido na Justiça e as contribuições acertadas, o período pode ser levado ao INSS para contar como tempo de contribuição. O INSS costuma exigir documentos da época, por isso a prova reunida no processo trabalhista é importante.",
        },
        {
          q: "Quanto custa?",
          a: "Os honorários dependem do tipo de caso e são combinados por escrito antes de qualquer ação, depois que o escritório entende a sua situação.",
        },
      ]}
      finalText="Conte como era o trabalho e quando você saiu. O advogado analisa o caso e o escritório explica qual é o caminho."
      leiaTambem={[{"href":"/artigos/trabalhista/trabalhei-sem-carteira-assinada-como-provar","label":"Trabalhei sem carteira assinada: como provar e o que cobrar"}]}
      whatsappMessage={WHATSAPP_MESSAGE}
    />
  );
}
