import PrevAreaPage from "@/components/prev/PrevAreaPage";
import { WHATSAPP_MESSAGES } from "@/lib/prev-config";

export default function PrevAposentadoriaIdade() {
  return (
    <PrevAreaPage
      metaTitle="Aposentadoria por Idade no INSS: regras e como pedir"
      metaDescription="Aposentadoria por idade no INSS: homem com 65, mulher com 62. Veja quanto tempo de INSS precisa, regras de transição e o que conferir antes de pedir."
      canonicalPath="/prev/aposentadoria-por-idade"
      breadcrumb="Aposentadorias / Por idade"
      quizKey="aposentadorias"
      stats={[
        { number: "WhatsApp", label: "Atendimento do começo ao fim pelo celular" },
        { number: "Seg a sex", label: "Das 8h às 18h, com resposta da equipe" },
        { number: "Bahia", label: "Atendimento online em todo o estado" },
      ]}
      commonMistakes={[
        "Pedir pela regra nova sem simular as regras de transição (há casos em que a transição é mais vantajosa).",
        "Não anexar PPP/LTCAT quando trabalhou em ambiente insalubre — sem eles o tempo especial não é reconhecido, e ele pode aumentar a contagem.",
        "Ignorar tempo de roça antigo — documentos da época + testemunhas podem contar para a aposentadoria rural ou híbrida.",
        "Esquecer carnês antigos de autônomo ou MEI que somam tempo de contribuição.",
        "Pedir sem revisar o CNIS — vínculos faltando ou com datas erradas acontecem, e o INSS não corrige sozinho.",
      ]}
      heroTitle={
        <>
          Está perto de{" "}
          <span className="italic text-prev-gold">aposentar?</span>
        </>
      }
      heroSubtitle="Atingir a idade é só uma parte. Há mais de uma regra para pedir a aposentadoria, e a escolha muda o valor do benefício. O escritório lê o seu CNIS e compara as regras que se aplicam ao seu caso antes do pedido."
      whoSectionTitle="Quem pode pedir"
      whoItems={[
        "Homem com 65 anos e mulher com 62 anos (regra nova, depois da Reforma de 2019).",
        "Pelo menos 20 anos de INSS pra homem, 15 anos pra mulher (quem já contribuía antes da Reforma só precisa de 15 anos no caso do homem).",
        "Trabalhador rural: idade menor (60 anos pra homem, 55 pra mulher) e tem que provar 15 anos de roça.",
        "Quem já pagava INSS antes de 13/11/2019 pode escolher uma regra de transição — que pode ser mais vantajosa que a regra nova.",
      ]}
      docsSectionTitle="Documentação que você vai precisar"
      docsItems={[
        "RG, CPF, comprovante de endereço, certidão de nascimento ou casamento.",
        "Todas as Carteiras de Trabalho (até as antigas!) e número do PIS/PASEP.",
        "Carnês de quem pagou como autônomo, MEI ou facultativo.",
        "Extrato do CNIS atualizado — você baixa no app Meu INSS (a gente te ensina).",
        "Trabalhou na roça? Autodeclaração do segurado especial, notas de produtor, contratos.",
        "Trabalhou em ambiente insalubre/perigoso? PPP e LTCAT da empresa (a gente explica o que é).",
      ]}
      strategyTitle="Por que vale conversar antes de pedir"
      strategyText={`O pedido feito sem conferir o CNIS e sem comparar as regras pode resultar em benefício menor do que o possível, e depois de concedido é difícil mudar.

A gente começa olhando seu CNIS completo: o que tá certo, o que falta, vínculos antigos que sumiram, períodos rurais não anotados, trabalho insalubre que pode virar tempo especial. Esses ajustes podem mudar o valor do benefício, ou viabilizar um pedido que pelo CNIS atual seria negado.

Depois fazemos a simulação comparando regra nova (mais rígida) com todas as regras de transição (pedágio, pontos, idade progressiva). Às vezes vale esperar alguns meses para cair numa regra com cálculo melhor; a simulação mostra.

Só aí montamos o pedido, com toda documentação certa, pra não dar problema na análise. Se o INSS demorar ou negar, avaliamos a ação na Justiça.`}
      faq={[
        {
          q: "Vale mais a pena pedir agora ou esperar?",
          a: "Depende muito do seu caso. A regra nova paga 60% da média + 2% por ano que passar de 20 (homem) ou 15 (mulher). Se você está perto de cumprir mais 1 ou 2 anos de INSS, esperar um pouco pode aumentar o benefício. Em alguns casos vale esperar uma regra de transição melhor. Só com simulação você descobre.",
        },
        {
          q: "Posso continuar trabalhando depois que aposentar?",
          a: "Pode sim. Aposentadoria por idade não impede de trabalhar. Você continua com carteira assinada normal, recebe aposentadoria + salário. Se a empresa dispensar, as verbas da rescisão são devidas normalmente.",
        },
        {
          q: "INSS demora quanto pra liberar?",
          a: "A lei fala em 45 dias para o primeiro pagamento depois de entregue a documentação (Lei 8.213/1991, art. 41-A, § 5º). Na prática o tempo de análise varia. Se passar do prazo, dá pra entrar com mandado de segurança pra obrigar o INSS a decidir.",
        },
        {
          q: "Trabalhei na roça quando era novo, conta como INSS?",
          a: "Conta sim! É o que chama 'tempo rural'. Pra provar precisa da autodeclaração do segurado especial e de documentos da época (notas, contratos), e às vezes prova com testemunha. Quando bem documentado, pode somar ao tempo necessário ou viabilizar aposentadoria híbrida (rural + urbano).",
        },
        {
          q: "Pedi e veio valor baixo. Posso desistir e pedir outra?",
          a: "Em alguns casos dá pra revisar ou pedir outra modalidade, mas o tema é complicado e a Justiça nem sempre aceita. Por isso a conferência vem antes do pedido.",
        },
      ]}
      whatsappMessage={WHATSAPP_MESSAGES.aposentadoriaIdade}
    />
  );
}
