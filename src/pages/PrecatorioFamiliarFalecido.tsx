import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageTransition from "@/components/motion/PageTransition";
import { leiaTambemPrecatorio } from "@/data/leia-tambem-precatorio";

// Guia informativo + pedido de verificação (11/12/2026).
// Regra ética (Provimento OAB 205/2021 e Anexo Único; CED arts. 7º, 40 VI e 46 p.ú.):
// a página só informa. Nada de valor, promessa, "grátis", urgência, caso concreto ou nome de credor.
// O contato só acontece com quem envia o pedido e marca a autorização.
// O pedido vai pelo WhatsApp do escritório: a própria mensagem enviada pela pessoa é o registro
// da solicitação (data, hora, texto do aceite e versão).

const WHATSAPP = "5571996335109";
const ACEITE_VERSAO = "v1 (11/12/2026)";
const ACEITE_TEXTO =
  "Solicito que o escritório Riccio Advocacia verifique, nos canais públicos dos tribunais, se existe precatório, RPV ou processo judicial em nome do familiar falecido que indiquei, e autorizo que entre em contato comigo, por este WhatsApp, para me comunicar o resultado. Li o aviso de privacidade.";

const PARENTESCOS = ["Cônjuge ou companheiro(a)", "Filho(a)", "Neto(a)", "Irmão(ã)", "Outro"];

const faqs = [
  {
    question: "O precatório se perde quando o credor morre?",
    answer: "Não. O direito passa aos sucessores, que precisam se habilitar no processo para receber.",
  },
  {
    question: "Preciso abrir inventário para receber?",
    answer:
      "Depende. Há situações em que o juízo admite a habilitação direta dos herdeiros e outras em que exige inventário ou partilha.",
  },
  {
    question: "Posso consultar só com o nome do falecido?",
    answer: "Em algumas consultas, sim; outras pedem CPF ou número do processo. Ter os três facilita.",
  },
  {
    question: "Um herdeiro pode receber sozinho?",
    answer: "Em regra, não: o crédito pertence a todos os sucessores, e cada um recebe a sua parte.",
  },
  {
    question: "Existe prazo para a família se apresentar?",
    answer:
      "Pode haver discussão sobre prazo, sobretudo em processos antigos. A resposta depende do caso e só pode ser dada depois da leitura dos autos.",
  },
  {
    question: "Quanto tempo leva para receber?",
    answer: "Não há prazo certo. Varia conforme o tribunal, o ente devedor e a fase do processo.",
  },
];

const PedidoVerificacao = () => {
  const [nome, setNome] = useState("");
  const [parentesco, setParentesco] = useState("");
  const [outro, setOutro] = useState("");
  const [falecido, setFalecido] = useState("");
  const [cidade, setCidade] = useState("");
  const [cpf, setCpf] = useState("");
  const [aceite, setAceite] = useState(false);
  const [enviadoEm, setEnviadoEm] = useState<string | null>(null);

  const grau = parentesco === "Outro" ? outro.trim() : parentesco;
  const pronto = nome.trim() && grau && falecido.trim() && cidade.trim() && aceite;

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pronto) return;
    const agora = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });
    const texto = [
      "PEDIDO DE VERIFICAÇÃO (site riccioadvocacia.online)",
      `Meu nome: ${nome.trim()}`,
      `Parentesco com o falecido: ${grau}`,
      `Nome completo do falecido: ${falecido.trim()}`,
      `Cidade/UF: ${cidade.trim()}`,
      cpf.trim() ? `CPF do falecido: ${cpf.trim()}` : "CPF do falecido: não informado",
      "",
      `[x] ${ACEITE_TEXTO}`,
      `Texto do aceite: ${ACEITE_VERSAO}. Enviado em ${agora} (horário de Brasília).`,
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
    setEnviadoEm(agora);
  };

  const campo = "w-full rounded-md border border-input bg-background px-3 py-2 text-base";

  if (enviadoEm) {
    return (
      <div className="rounded-lg border bg-muted/40 p-5 space-y-3 text-base leading-relaxed">
        <p>
          O WhatsApp foi aberto com o seu pedido ({enviadoEm}). O pedido só chega ao escritório depois que você
          tocar em enviar no WhatsApp.
        </p>
        <p>
          O escritório vai verificar, nos canais públicos dos tribunais, o nome que você indicou e retornará por esse
          WhatsApp, inclusive se nada for encontrado.
        </p>
        <p>
          O escritório não pede pagamento, PIX, senha nem código para fazer essa verificação. Se alguém pedir em nosso
          nome, não atenda.
        </p>
        <p>Você continua livre para tratar do assunto com o advogado de sua confiança ou com a Defensoria Pública.</p>
        <Button variant="outline" onClick={() => setEnviadoEm(null)}>
          Voltar ao formulário
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="space-y-4 rounded-lg border p-5">
      <p className="text-base leading-relaxed">
        Se preferir, o escritório verifica nos canais públicos dos tribunais se há precatório, RPV ou processo em nome
        do seu familiar e informa o que encontrou. Enviar o pedido não obriga a contratar ninguém. O pedido é enviado
        pelo seu WhatsApp.
      </p>
      <label className="block space-y-1">
        <span className="font-medium">Seu nome completo</span>
        <input className={campo} value={nome} onChange={(e) => setNome(e.target.value)} required autoComplete="name" />
      </label>
      <label className="block space-y-1">
        <span className="font-medium">Seu parentesco com o falecido</span>
        <select className={campo} value={parentesco} onChange={(e) => setParentesco(e.target.value)} required>
          <option value="">Escolha</option>
          {PARENTESCOS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>
      {parentesco === "Outro" && (
        <label className="block space-y-1">
          <span className="font-medium">Qual parentesco?</span>
          <input className={campo} value={outro} onChange={(e) => setOutro(e.target.value)} maxLength={40} required />
        </label>
      )}
      <label className="block space-y-1">
        <span className="font-medium">Nome completo do familiar falecido</span>
        <span className="block text-sm text-muted-foreground">Como consta nos documentos</span>
        <input className={campo} value={falecido} onChange={(e) => setFalecido(e.target.value)} required />
      </label>
      <label className="block space-y-1">
        <span className="font-medium">Cidade e estado</span>
        <span className="block text-sm text-muted-foreground">Onde o falecido morava ou trabalhava</span>
        <input className={campo} value={cidade} onChange={(e) => setCidade(e.target.value)} required />
      </label>
      <label className="block space-y-1">
        <span className="font-medium">CPF do falecido (opcional)</span>
        <span className="block text-sm text-muted-foreground">Ajuda a evitar confusão com pessoas de mesmo nome</span>
        <input className={campo} value={cpf} onChange={(e) => setCpf(e.target.value)} inputMode="numeric" maxLength={14} />
      </label>
      <label className="flex items-start gap-3">
        <input
          type="checkbox"
          className="mt-1 h-5 w-5 shrink-0"
          checked={aceite}
          onChange={(e) => setAceite(e.target.checked)}
        />
        <span className="text-base leading-relaxed">{ACEITE_TEXTO}</span>
      </label>
      <p className="text-sm text-muted-foreground leading-relaxed">
        Aviso de privacidade. Os dados deste formulário são usados para uma única finalidade: verificar, em fontes
        públicas dos tribunais, se há crédito ou processo em nome do familiar indicado e comunicar o resultado a você.
        O tratamento se baseia no seu consentimento (Lei nº 13.709/2018, art. 7º, I), que pode ser retirado a qualquer
        momento. Esta página não guarda nada: os dados seguem só na mensagem que você mesmo envia pelo WhatsApp. Os
        dados não são vendidos nem repassados a terceiros e não são usados para envio de propaganda. Se não houver
        contratação, os dados de contato são apagados em até 12 meses; a mensagem com o pedido e a autorização é
        guardada por 5 anos, para comprovar que o contato foi solicitado. Para corrigir ou excluir seus dados, ou
        retirar a autorização, escreva para o WhatsApp (71) 99633-5109. Responsável: Gilberto Riccio, OAB/BA 46.638.
      </p>
      <Button type="submit" disabled={!pronto} className="min-h-[44px]">
        Enviar pedido
      </Button>
    </form>
  );
};

const PrecatorioFamiliarFalecido = () => (
  <PageTransition variant="fade">
    <Helmet>
      <title>Como conferir se um familiar falecido deixou precatório ou RPV</title>
      <meta
        name="description"
        content="Guia para a família conferir, nos canais públicos dos tribunais, se um parente falecido deixou precatório ou RPV, e entender a habilitação de herdeiros."
      />
      <link rel="canonical" href="https://riccioadvocacia.online/como-conferir-precatorio-de-familiar-falecido" />
    </Helmet>

    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-3 sm:py-4">
          <Link to="/" className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity">
            <Scale className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="font-bold text-base sm:text-lg">Riccio Advocacia</span>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-3xl space-y-8 text-base leading-relaxed text-foreground">
        <h1 className="text-2xl sm:text-3xl font-bold">Como conferir se um familiar falecido deixou precatório ou RPV</h1>

        <p>
          Precatório é a ordem de pagamento que a Justiça expede quando o Estado, o município, a União ou uma autarquia,
          como o INSS, é condenado em definitivo a pagar uma quantia a alguém. RPV, a requisição de pequeno valor, é a
          mesma ordem para quantias menores, com um rito de pagamento mais simples.
        </p>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Por que o crédito de quem morreu pode ficar parado</h2>
          <p>
            Ações contra o poder público costumam demorar, e é comum que o autor, muitas vezes servidor, aposentado ou
            pensionista, faleça antes do fim. O direito não se extingue com a morte: passa aos sucessores. O processo,
            porém, não sabe quem são eles. Enquanto a família não se apresenta, o andamento fica suspenso e o pagamento
            não é feito a ninguém.
          </p>
          <p>
            Há famílias que nunca souberam da ação, porque o parente não comentou ou porque ela foi proposta em grupo,
            por sindicato ou associação.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Como a própria família pode conferir</h2>
          <p>
            A conferência pode ser feita pela própria família, nos canais públicos dos tribunais, sem intermediário.
            Tenha em mãos o nome completo do falecido, como consta nos documentos, e o CPF.
          </p>
          <ol className="list-decimal pl-6 space-y-3">
            <li>
              <strong>Lista de precatórios do Tribunal de Justiça da Bahia.</strong> O tribunal publica em seu site a
              relação dos precatórios pendentes de pagamento, separada por ente devedor (o Estado e cada município). No
              site do tribunal (www.tjba.jus.br), abra o menu "Serviços", clique em "Precatórios" e, na página que abrir,
              na imagem "Lista Unificada". Antes de mostrar os dados, o site pede uma verificação de segurança: marque a
              caixa do aviso e clique em "Entrar". Depois, no campo "Devedor", escolha quem deve (o Estado da Bahia ou o
              município), deixe "Natureza" em "Todos" e clique em "Pesquisar". Não há campo para digitar o nome do
              credor; quando a relação aparecer, procure nela o nome do falecido e também "espólio de" seguido do nome
              (no computador, as teclas Ctrl e F abrem a busca do navegador).
            </li>
            <li>
              <strong>Consulta de RPVs e precatórios da Justiça Federal (TRF1).</strong> Ações contra o INSS e a União
              correm na Justiça Federal. O tribunal que atende a Bahia é o Tribunal Regional Federal da 1ª Região, que
              mantém em seu site uma consulta pelo CPF do beneficiário. No site do tribunal (www.trf1.jus.br), clique em
              "Processual", no menu do alto da página, e depois em "Consulta Processual". Na página seguinte, clique em
              "Consulta a processos em outros sistemas". No menu "Opções de pesquisa", escolha "CPF/CNPJ da parte" e
              digite o CPF do falecido; há também a opção "Nome da Parte". Clique no nome encontrado, depois no
              processo, e abra a aba "Movimentação". O site pode exibir antes uma verificação de segurança.
            </li>
            <li>
              <strong>Consulta processual.</strong> Se a família guarda algum papel com número de processo (carta de
              advogado, recibo, correspondência do sindicato), esse número pode ser digitado na consulta pública do
              tribunal. Na página inicial do Tribunal de Justiça da Bahia há o quadro "Consulta Processual": escolha
              "Processo", digite o número e clique em "Buscar"; o mesmo quadro tem as opções "CPF" e "Parte". Outro
              caminho é a "Consulta Pública" do PJe, com os campos "Processo", "Nome da Parte" e "CPF". A busca pelo nome
              pode não trazer resultado quando os dados são digitados de forma diferente do cadastro ou quando o
              processo corre em segredo de justiça.
            </li>
            <li>
              <strong>Advogado, sindicato ou associação.</strong> Se o falecido tinha advogado, ele é a primeira pessoa
              a procurar. O sindicato ou a associação da categoria costuma saber quais filiados participaram de ações
              coletivas.
            </li>
          </ol>
          <p>
            Não encontrar o nome nessas consultas não prova que não exista processo. Persistindo a dúvida, o setor de
            atendimento do fórum ou do tribunal pode orientar.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Documentos que a família vai precisar</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Certidão de óbito.</li>
            <li>Documento de identidade e CPF de cada herdeiro.</li>
            <li>Certidões de nascimento ou de casamento que provem o parentesco.</li>
            <li>Comprovante de residência dos herdeiros.</li>
            <li>Se houver, dados do inventário ou a escritura de partilha.</li>
            <li>Se algum filho do falecido também já morreu, a certidão de óbito dele e os documentos dos filhos que deixou.</li>
          </ul>
          <p>O juízo pode pedir outros documentos, conforme o caso.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">O que é a habilitação de herdeiros</h2>
          <p>
            Habilitação é o pedido, feito dentro do próprio processo, para que os sucessores ocupem o lugar de quem
            faleceu. A família comprova o óbito e o parentesco, o juízo ouve a outra parte e decide. Só depois o
            processo volta a andar em nome dos herdeiros.
          </p>
          <p>
            Em regra, são chamados o cônjuge ou companheiro e os filhos; se um filho já faleceu, os filhos dele o
            representam. Em créditos de aposentadoria ou pensão, a lei dá preferência a quem recebe a pensão por morte.
            Nem sempre é preciso abrir inventário, mas isso depende do caso e do entendimento do juízo. O pedido é
            apresentado por advogado ou pela Defensoria Pública.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Cuidado com golpes</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>A Justiça não cobra taxa, custas antecipadas nem depósito para liberar precatório ou RPV.</li>
            <li>Desconfie de mensagem com "alvará" em anexo, de pedido de PIX, senha ou código recebido por SMS.</li>
            <li>Desconfie de quem se oferece para comprar o crédito e quer resposta imediata.</li>
            <li>Confira o número do processo no site do tribunal e a inscrição do advogado no cadastro nacional da OAB.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">A quem recorrer</h2>
          <p>
            A família é livre para escolher quem a represente. Pode procurar o advogado de sua confiança ou, se não
            tiver condições de pagar por um, a Defensoria Pública: a do Estado, para processos na Justiça estadual, e a
            da União, para processos na Justiça Federal.
          </p>
          <p>
            Quem preferir pode pedir ao escritório, pelo formulário abaixo, que verifique o nome do familiar. O contato
            só é feito com quem envia o pedido e o autoriza.
          </p>
        </section>

        <section className="space-y-3" id="pedido-de-verificacao">
          <h2 className="text-xl font-semibold">Pedido de verificação</h2>
          <PedidoVerificacao />
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Perguntas frequentes</h2>
          {faqs.map((f) => (
            <div key={f.question}>
              <h3 className="font-semibold">{f.question}</h3>
              <p>{f.answer}</p>
            </div>
          ))}
        </section>

        <nav aria-label="Leia também" className="space-y-3">
          <h2 className="text-xl font-semibold">Leia também</h2>
          <ul className="list-disc pl-6 space-y-1">
            {leiaTambemPrecatorio("/como-conferir-precatorio-de-familiar-falecido").map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="text-primary underline underline-offset-4">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <footer className="border-t pt-4 text-sm text-muted-foreground space-y-1">
          <p>Riccio Advocacia. Responsável: Gilberto Riccio, advogado, OAB/BA 46.638.</p>
          <p>WhatsApp (71) 99633-5109.</p>
          <p>Conteúdo de caráter informativo, que não substitui a análise de cada caso.</p>
        </footer>
      </main>
    </div>
  </PageTransition>
);

export default PrecatorioFamiliarFalecido;
