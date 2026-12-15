import PrevAreaPage from "@/components/prev/PrevAreaPage";

const WHATSAPP_MESSAGE =
  "Olá! Fui demitido e quero conferir se recebi tudo o que a empresa devia pagar.";

export default function TrabVerbasRescisorias() {
  return (
    <PrevAreaPage
      area="trab"
      metaTitle="Demitido e não recebeu? Verbas rescisórias e prazos"
      metaDescription="Foi demitido e a empresa não pagou a rescisão, pagou a menos ou não liberou o FGTS? Veja o que a CLT garante, os prazos e como conferir os valores."
      canonicalPath="/trabalhista/demissao-verbas-rescisorias"
      breadcrumb="Trabalhista / Demissão e verbas rescisórias"
      quizKey="trab-verbas"
      stats={[
        { number: "WhatsApp", label: "Atendimento do começo ao fim pelo celular" },
        { number: "Seg a sex", label: "Das 8h às 18h, com resposta da equipe" },
        { number: "Bahia", label: "Atendimento online em todo o estado" },
      ]}
      mistakesTitle={
        <>
          O que faz o trabalhador{" "}
          <span className="italic text-prev-gold">perder</span> dinheiro na
          rescisão
        </>
      }
      commonMistakes={[
        "Assinar o termo de rescisão sem conferir os valores e sem guardar uma cópia.",
        "Deixar passar os 2 anos depois da saída: passado esse prazo, não dá mais para cobrar na Justiça.",
        "Não tirar o extrato do FGTS: muita empresa desconta e não deposita, e a multa de 40% é calculada sobre o que deveria estar lá.",
        "Apagar conversas, e-mails e comprovantes de pagamento — eles são prova de jornada, de função e de salário pago por fora.",
        "Aceitar acordo de boca ou assinar pedido de demissão a pedido da empresa, sem entender o que está abrindo mão.",
      ]}
      heroTitle={
        <>
          Demitido e a empresa{" "}
          <span className="italic text-prev-gold">não pagou</span> o que devia?
        </>
      }
      heroSubtitle="Rescisão atrasada, valor menor que o esperado, FGTS que não foi depositado. Conte o que aconteceu: o escritório confere os valores e explica o caminho. Sem juridiquês e sem promessa."
      whoSectionTitle="O que a empresa tem que pagar na demissão sem justa causa"
      whoItems={[
        "Saldo de salário dos dias trabalhados no mês da saída.",
        "Aviso prévio de 30 dias, mais 3 dias por ano completo de empresa, até o limite de 90 dias (trabalhado ou indenizado).",
        "13º salário proporcional aos meses trabalhados no ano.",
        "Férias vencidas e proporcionais, com o acréscimo de um terço.",
        "Multa de 40% sobre o FGTS depositado durante o contrato e liberação do saldo para saque.",
        "Guias para pedir o seguro-desemprego, quando você cumpre os requisitos do benefício.",
      ]}
      docsSectionTitle="O que você vai precisar"
      docsItems={[
        "RG, CPF e comprovante de endereço.",
        "Carteira de Trabalho (a física ou a digital).",
        "Termo de rescisão (TRCT), se a empresa entregou.",
        "Holerites e comprovantes de pagamento que você tiver.",
        "Extrato do FGTS (sai pelo aplicativo FGTS da Caixa).",
        "Conversas, e-mails, escalas e fotos que mostrem horário e função.",
      ]}
      strategyTitle="Como o escritório conduz o seu caso"
      strategyText={`Primeiro o escritório confere os números com você: data de entrada e de saída, salário, o que foi pago e o que está no extrato do FGTS. Com isso dá para saber se a rescisão veio certa ou quanto ficou faltando.

Se faltou, o primeiro passo costuma ser cobrar a empresa por escrito. Muita coisa se resolve aí, e fica a prova de que você tentou.

Se a empresa não paga, a gente entra com a reclamação na Justiça do Trabalho. A lei dá à empresa 10 dias, contados do fim do contrato, para pagar a rescisão; quando esse prazo é descumprido, o trabalhador pode pedir uma multa no valor de um salário (CLT, art. 477, § 8º).

Na Justiça do Trabalho existe uma audiência em que as partes podem fazer acordo. O advogado explica antes o que está em jogo, para você decidir com calma se aceita ou não. A decisão é sempre sua.`}
      faq={[
        {
          q: "Qual o prazo para a empresa pagar a rescisão?",
          a: "A empresa tem até 10 dias, contados do término do contrato, para pagar as verbas da rescisão e entregar os documentos da saída (CLT, art. 477, § 6º). Se passar disso, o trabalhador pode pedir uma multa no valor de um salário (art. 477, § 8º).",
        },
        {
          q: "Quanto tempo eu tenho para entrar com a ação?",
          a: "Até 2 anos depois do fim do contrato. Dentro da ação, dá para cobrar o que ficou sem pagar nos últimos 5 anos, contados para trás da data em que o processo é aberto (Constituição, art. 7º, XXIX; CLT, art. 11). Por isso não vale a pena deixar para depois.",
        },
        {
          q: "A empresa descontava o FGTS mas não depositava. E agora?",
          a: "Os depósitos que faltam podem ser cobrados, e a multa de 40% é calculada sobre o valor que deveria estar na conta. O extrato do FGTS, que sai pelo aplicativo da Caixa, mostra mês a mês o que foi depositado.",
        },
        {
          q: "Assinei o termo de rescisão. Ainda posso reclamar?",
          a: "Em regra, sim. A assinatura comprova o recebimento dos valores que estão escritos no termo; o que não foi pago ou foi pago a menos pode ser discutido. Cada caso depende do que foi assinado, por isso é preciso ver o documento.",
        },
        {
          q: "Pedi demissão. Tenho direito a quê?",
          a: "Quem pede demissão recebe saldo de salário, 13º proporcional e férias vencidas e proporcionais com um terço. Não recebe a multa de 40%, não saca o FGTS e não tem seguro-desemprego. Se o pedido foi forçado pela empresa, a situação pode ser outra e vale analisar.",
        },
        {
          q: "Quanto custa?",
          a: "Os honorários dependem do tipo de caso e são combinados por escrito antes de qualquer ação, depois que o escritório entende a sua situação.",
        },
      ]}
      finalText="Conte como foi a saída e o que a empresa pagou. O escritório confere os valores e explica qual é o caminho."
      leiaTambem={[{"href":"/artigos/trabalhista/empresa-nao-depositou-fgts-o-que-fazer","label":"Empresa não depositou o FGTS: como conferir e o que fazer"},{"href":"/artigos/trabalhista/empresa-nao-deu-baixa-na-carteira-o-que-fazer","label":"Empresa não deu baixa na carteira: o que fazer"}]}
      whatsappMessage={WHATSAPP_MESSAGE}
    />
  );
}
