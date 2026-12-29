import { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageTransition from "@/components/motion/PageTransition";
import { leiaTambemPrecatorio } from "@/data/leia-tambem-precatorio";

// Guia informativo sobre venda (cessão) de precatório + pedido de análise (13/12/2026).
// Regra ética (Provimento OAB 205/2021; CED arts. 5º, 7º e 39 a 46): a página só informa.
// Nada de valor, percentual de preço, promessa, "grátis", urgência ou caso concreto.
// O escritório atua como advogado de quem vende; não compra precatório nem recebe do comprador.
// O pedido vai pelo WhatsApp do escritório: a mensagem enviada pela pessoa é o registro da solicitação.

const WHATSAPP = "5571996335109";
const ACEITE_VERSAO = "v1 (13/12/2026)";
const ACEITE_TEXTO =
  "Solicito que o escritório Riccio Advocacia analise o precatório que indiquei e autorizo que entre em contato comigo, por este WhatsApp, para tratar dessa análise. Li o aviso de privacidade.";

const DEVEDORES = ["Estado da Bahia", "Município (informar qual na cidade)", "União, INSS ou outro órgão federal", "Outro estado", "Não sei"];
const TITULARES = ["Sou o titular do precatório", "Sou herdeiro do titular", "Sou procurador ou familiar do titular"];

const faqs = [
  {
    question: "Posso vender meu precatório?",
    answer:
      "Sim. A Constituição permite que o credor ceda o precatório a outra pessoa, no todo ou em parte, sem precisar da concordância do ente devedor (art. 100, § 13).",
  },
  {
    question: "Por que o comprador paga menos do que o valor do precatório?",
    answer:
      "Porque ele paga agora e só recebe do poder público depois, em data incerta. A diferença é chamada de deságio e varia muito conforme o ente devedor, a posição na fila e o comprador.",
  },
  {
    question: "Vender é sempre a melhor saída?",
    answer:
      "Não. Conforme o caso, pode haver preferência no pagamento por idade ou doença grave, ou acordo direto com o ente devedor. Vale comparar as alternativas antes de assinar.",
  },
  {
    question: "Quem vende perde a preferência por idade ou doença?",
    answer:
      "A preferência é pessoal. A Constituição prevê que ela não se transmite a quem compra o precatório (art. 100, § 13), o que costuma pesar no preço oferecido.",
  },
  {
    question: "Preciso avisar alguém sobre a venda?",
    answer:
      "A cessão só produz efeitos depois de comunicada, por petição, ao tribunal e ao ente devedor (Constituição, art. 100, § 14). A Resolução nº 705/2026 do Conselho Nacional de Justiça disciplina o procedimento, que passa por escritura pública e registro perante o tribunal.",
  },
  {
    question: "Herdeiro pode vender o precatório de quem faleceu?",
    answer:
      "Em regra, os herdeiros precisam antes regularizar a sucessão no processo. A forma depende do caso e do entendimento do juízo.",
  },
];

const PedidoAnalise = () => {
  const [nome, setNome] = useState("");
  const [titular, setTitular] = useState("");
  const [devedor, setDevedor] = useState("");
  const [cidade, setCidade] = useState("");
  const [numero, setNumero] = useState("");
  const [aceite, setAceite] = useState(false);
  const [enviadoEm, setEnviadoEm] = useState<string | null>(null);

  const pronto = nome.trim() && titular && devedor && cidade.trim() && aceite;

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pronto) return;
    const agora = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });
    const texto = [
      "PEDIDO DE ANÁLISE DE PRECATÓRIO (site riccioadvocacia.online)",
      `Meu nome: ${nome.trim()}`,
      `Situação: ${titular}`,
      `Quem deve: ${devedor}`,
      `Cidade/UF: ${cidade.trim()}`,
      numero.trim() ? `Número do precatório ou do processo: ${numero.trim()}` : "Número do precatório ou do processo: não informado",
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
          O WhatsApp foi aberto com o seu pedido ({enviadoEm}). O pedido só chega ao escritório depois que você tocar em
          enviar no WhatsApp.
        </p>
        <p>O escritório retornará por esse WhatsApp para tratar da análise.</p>
        <p>
          O escritório não compra precatórios e não pede pagamento, PIX, senha nem código para responder ao seu pedido.
          Se alguém pedir em nosso nome, não atenda.
        </p>
        <p>Você continua livre para tratar do assunto com o advogado de sua confiança.</p>
        <Button variant="outline" onClick={() => setEnviadoEm(null)}>
          Voltar ao formulário
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="space-y-4 rounded-lg border p-5">
      <p className="text-base leading-relaxed">
        Se quiser, o escritório analisa o seu precatório e as alternativas à venda. Enviar o pedido não obriga a
        contratar ninguém. O pedido é enviado pelo seu WhatsApp.
      </p>
      <label className="block space-y-1">
        <span className="font-medium">Seu nome completo</span>
        <input className={campo} value={nome} onChange={(e) => setNome(e.target.value)} required autoComplete="name" />
      </label>
      <label className="block space-y-1">
        <span className="font-medium">Sua situação</span>
        <select className={campo} value={titular} onChange={(e) => setTitular(e.target.value)} required>
          <option value="">Escolha</option>
          {TITULARES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>
      <label className="block space-y-1">
        <span className="font-medium">Quem deve o precatório</span>
        <select className={campo} value={devedor} onChange={(e) => setDevedor(e.target.value)} required>
          <option value="">Escolha</option>
          {DEVEDORES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </label>
      <label className="block space-y-1">
        <span className="font-medium">Cidade e estado</span>
        <input className={campo} value={cidade} onChange={(e) => setCidade(e.target.value)} required />
      </label>
      <label className="block space-y-1">
        <span className="font-medium">Número do precatório ou do processo (opcional)</span>
        <span className="block text-sm text-muted-foreground">Se tiver em mãos, agiliza a análise</span>
        <input className={campo} value={numero} onChange={(e) => setNumero(e.target.value)} maxLength={40} />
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
        Aviso de privacidade. Os dados deste formulário são usados para uma única finalidade: analisar o precatório
        indicado e responder a você. O tratamento se baseia no seu consentimento (Lei nº 13.709/2018, art. 7º, I), que
        pode ser retirado a qualquer momento. Esta página não guarda nada: os dados seguem só na mensagem que você mesmo
        envia pelo WhatsApp. Os dados não são vendidos nem repassados a terceiros, inclusive compradores de
        precatórios, sem a sua autorização expressa, e não são usados para envio de propaganda. Se não houver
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

const VenderPrecatorio = () => (
  <PageTransition variant="fade">
    <Helmet>
      <title>Vender precatório: o que saber antes de assinar</title>
      <meta
        name="description"
        content="Guia para quem pensa em vender um precatório: como funciona a cessão, o que é o deságio, que alternativas existem e que cuidados tomar antes de assinar."
      />
      <link rel="canonical" href="https://riccioadvocacia.online/vender-precatorio-o-que-saber-antes" />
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
        <h1 className="text-2xl sm:text-3xl font-bold">Vender precatório: o que saber antes de assinar</h1>

        <p>
          Quem tem um precatório a receber do Estado, de um município ou da União costuma ser procurado por empresas e
          fundos interessados em comprá-lo. A venda é permitida e pode fazer sentido para quem não quer ou não pode
          esperar o pagamento. Mas é um negócio definitivo, feito com quem conhece o mercado muito melhor do que o
          credor. Este guia explica como ele funciona.
        </p>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">O que é a venda de um precatório</h2>
          <p>
            Juridicamente, a venda se chama cessão de crédito. O credor transfere a outra pessoa o direito de receber
            do poder público e, em troca, recebe um valor à vista. A Constituição autoriza a cessão total ou parcial,
            sem necessidade de concordância do ente devedor (art. 100, § 13), e determina que ela só produz efeitos
            depois de comunicada, por petição, ao tribunal e ao devedor (art. 100, § 14).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Por que o preço é menor que o valor do precatório</h2>
          <p>
            O comprador paga agora e só recebe quando o ente devedor pagar, o que pode levar anos. Por isso oferece
            menos do que o valor de face. Essa diferença é o deságio. Ela varia conforme quem deve, o ano de pagamento
            previsto, a natureza do crédito, a situação do processo e o comprador. Propostas para o mesmo precatório
            podem ser bem diferentes entre si.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">O que conferir antes de assinar</h2>
          <ol className="list-decimal pl-6 space-y-3">
            <li>
              <strong>O valor atualizado do crédito.</strong> O valor que consta no ofício é o da data da expedição. A
              proposta deve ser comparada com o valor corrigido, e não com o número antigo.
            </li>
            <li>
              <strong>A posição na fila e o ano de pagamento.</strong> Os tribunais publicam a ordem dos precatórios de
              cada ente devedor. Quem está perto de receber tem menos motivo para aceitar um deságio alto.
            </li>
            <li>
              <strong>As alternativas à venda.</strong> Conforme o caso, a pessoa idosa, com doença grave ou com
              deficiência tem preferência no pagamento de crédito alimentar, e essa preferência não passa para quem
              compra. Alguns entes também abrem editais de acordo direto com os credores, com redução do valor em
              troca de pagamento antecipado.
            </li>
            <li>
              <strong>Mais de uma proposta.</strong> Não há tabela oficial de preço. Comparar ofertas de compradores
              diferentes é a forma de saber quanto o mercado paga.
            </li>
            <li>
              <strong>O contrato.</strong> Leia quando e como o preço será pago, o que acontece se o precatório for
              reduzido ou questionado depois, quem paga impostos e despesas, e se há cláusula que obrigue o vendedor a
              devolver dinheiro.
            </li>
            <li>
              <strong>A regularidade do processo.</strong> Pendências como herdeiro não habilitado, penhora, honorários
              de advogado destacados ou cessão anterior precisam ser resolvidas ou consideradas no negócio.
            </li>
          </ol>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Cuidado com golpes e com a pressa</h2>
          <ul className="list-disc pl-6 space-y-1">
            <li>Desconfie de quem exige resposta no mesmo dia ou diz que a oferta vale por poucas horas.</li>
            <li>Ninguém precisa pagar taxa, custas ou depósito antecipado para vender ou para receber um precatório.</li>
            <li>Não entregue senha, código recebido por SMS nem procuração com poderes amplos a desconhecidos.</li>
            <li>Confira o número do processo no site do tribunal e os dados de quem se apresenta como comprador.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">O papel do advogado de quem vende</h2>
          <p>
            O advogado contratado pelo credor confere a situação do precatório, estima o valor atualizado, compara a
            venda com as alternativas, analisa as propostas e o contrato e acompanha o registro da cessão no tribunal.
            Ele representa apenas o vendedor e é remunerado por ele. Pelas regras do Conselho Nacional de Justiça, quem
            intermedeia a venda não pode cobrar percentual sobre o preço nem receber o dinheiro em nome do credor: o
            pagamento vai para a conta de quem vende.
          </p>
          <p>
            A escolha do profissional é livre. Quem já tem advogado no processo do precatório pode tratar do assunto
            com ele. Quem preferir pode pedir a análise ao escritório pelo formulário abaixo. O escritório não compra
            precatórios nem recebe remuneração de compradores.
          </p>
        </section>

        <section className="space-y-3" id="pedido-de-analise">
          <h2 className="text-xl font-semibold">Pedido de análise</h2>
          <PedidoAnalise />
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
            {leiaTambemPrecatorio("/vender-precatorio-o-que-saber-antes").map((l) => (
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

export default VenderPrecatorio;
