import { Link, useSearchParams } from "react-router-dom";
import SiteLinks from "@/components/SiteLinks";
import { faqsByArea } from "@/data/faq-by-area";
import {
  HOME_AREAS,
  HOME_DESTAQUES,
  HOME_FAQ,
  HOME_H1,
  HOME_INTRO,
  HOME_OBJECOES,
  HOME_PASSOS,
  HOME_PERGUNTAS,
  type HomeArea,
} from "@/data/home-content";
import { trackWhatsappClick } from "@/lib/whatsapp-track";
import "./home-nova.css";

/**
 * Página inicial no estilo escolhido pelo Dr. Gilberto em 31/12/2026. Os textos continuam em src/data/home-content.ts,
 * que também alimenta o HTML pronto (vite-plugin-static-seo). Os nomes de evento e de origem do WhatsApp são os de antes,
 * para a medição não quebrar.
 */
const WHATSAPP_NUMBER = "5571996335109";
const zap = (m: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(m)}`;
const MENSAGEM_GERAL = "Olá! Preciso de orientação jurídica.";
const DESTAQUES_ABERTOS = 6;

const AREA_LABELS: Record<string, string> = {
  trabalhista: "trabalho",
  familia: "família",
  previdenciario: "INSS",
  civil: "direito civil",
  consumidor: "direito do consumidor",
};

const Seta = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Mais = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const IconeWhats = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.8-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.26-.29.58-.36.77-.36h.55c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.5-.14.14-.29.3-.13.58.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
  </svg>
);

type ZapProps = { texto: string; mensagem: string; classe?: string; area?: HomeArea["id"]; origem?: string; testId?: string };

const BotaoZap = ({ texto, mensagem, classe = "", area, origem, testId }: ZapProps) => (
  <a
    className={`pill ${classe}`}
    href={zap(mensagem)}
    target="_blank"
    rel="noopener noreferrer"
    data-testid={testId}
    onClick={
      area && origem
        ? () => trackWhatsappClick(area === "trabalhista" ? "whatsapp_click_trab" : "whatsapp_click_prev", origem)
        : undefined
    }
  >
    <span>{texto}</span>
    <i className="wa"><IconeWhats /></i>
  </a>
);

const BotaoLink = ({ texto, to }: { texto: string; to: string }) => (
  <Link className="pill contorno" to={to}>
    <span>{texto}</span>
    <i><Seta /></i>
  </Link>
);

const Linha = ({ href, label, area }: { href: string; label: string; area?: string }) => (
  <li>
    <Link className="linha" to={href}>
      <span>
        {area && <small>{area}</small>}
        {label}
      </span>
      <Seta />
    </Link>
  </li>
);

const LINKS_MENU = [
  { to: "/advogado-trabalhista-online", texto: "Trabalhista" },
  { to: "/prev", texto: "INSS" },
  { to: "/calculadoras", texto: "Calculadoras" },
  { to: "/artigos", texto: "Artigos" },
];
const Menu = () => <>{LINKS_MENU.map((l) => <Link key={l.to} to={l.to}>{l.texto}</Link>)}</>;

const CartaoArea = ({ area, escuro }: { area: HomeArea; escuro?: boolean }) => (
  <article className={`card a ${escuro ? "preto" : ""}`}>
    <p className="rot">{area.title}</p>
    <h3>{area.chamada}</h3>
    <p>{area.description}</p>
    <ul className="linhas">
      {area.topics.slice(0, 2).map((t) => <Linha key={t.href} {...t} />)}
      <Linha href={area.href} label={`Saiba mais sobre ${area.linkLabel}`} />
    </ul>
    <BotaoZap
      texto={area.botao}
      mensagem={area.message}
      classe={escuro ? "" : "preta"}
      area={area.id}
      origem={`inicio_cartao_${area.id}`}
      testId={`cartao-whatsapp-${area.id}`}
    />
  </article>
);

const Pergunta = ({ question, answer }: { question: string; answer: string }) => (
  <details className="faq">
    <summary>{question}<Mais /></summary>
    <p>{answer}</p>
  </details>
);

const HomeNova = () => {
  const [trab, prev] = HOME_AREAS;
  const [searchParams] = useSearchParams();
  // Com ?area=..., as dúvidas daquela área entram antes das gerais (como na página anterior).
  const area = searchParams.get("area") ?? "";
  const daArea = Object.prototype.hasOwnProperty.call(faqsByArea, area) ? faqsByArea[area] : [];

  return (
    <div className="hn">
      <header className="painel">
        <div className="topo">
          <Link className="marca" to="/" aria-label="Riccio Advocacia, página inicial">
            Riccio Advocacia<small>OAB/BA 46.638</small>
          </Link>
          <nav className="nav" aria-label="Principal"><Menu /></nav>
          <BotaoZap texto="WhatsApp" mensagem={MENSAGEM_GERAL} />
          <details className="menu">
            <summary aria-label="Abrir menu">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </summary>
            <div><Menu /></div>
          </details>
        </div>

        <div className="hero">
          <div>
            <h1>{HOME_H1}</h1>
            <p className="sub">
              Foi demitido, trabalhou sem carteira ou teve o benefício negado pelo INSS? Conte o que aconteceu pelo
              WhatsApp. A equipe do escritório ouve o seu caso e explica os caminhos possíveis.
            </p>
            <div className="acoes">
              <BotaoZap texto="Problema no trabalho" mensagem={trab.message} area="trabalhista" origem="inicio_topo_trabalhista" testId="hero-whatsapp-trabalhista" />
              <BotaoZap texto="Problema com o INSS" mensagem={prev.message} area="previdenciario" origem="inicio_topo_previdenciario" testId="hero-whatsapp-previdenciario" />
            </div>
            <p className="nota">Os dois botões abrem a conversa no WhatsApp do escritório.</p>
            <div className="fatos"><span>Segunda a sexta, 8h às 18h</span><span>Online em toda a Bahia</span></div>
          </div>
          <div className="foto">
            <img src="/dr-gilberto-riccio-topo.webp" width={800} height={800} alt="Dr. Gilberto Riccio, advogado, OAB/BA 46.638" />
            <span>Dr. Gilberto Riccio, advogado</span>
          </div>
        </div>
        <a className="aba" href="#passos">Como funciona o atendimento<i><Seta /></i></a>
      </header>

      <main className="wrap">
        <section className="sec" id="areas">
          <div className="cab">
            <h2>Duas áreas. É só nisso que o escritório trabalha.</h2>
            <p>{HOME_INTRO}</p>
          </div>
          <div className="bento">
            <CartaoArea area={trab} escuro />
            <CartaoArea area={prev} />
            <article className="card a">
              <h3>Confira a sua rescisão</h3>
              <p>Calculadora de rescisão, com aviso prévio, FGTS, 13º e férias.</p>
              <BotaoLink texto="Calculadora de rescisão" to={trab.topics[2].href} />
            </article>
            <article className="card a">
              <h3>Simule a sua aposentadoria</h3>
              <p>Calculadora de aposentadoria do INSS.</p>
              <BotaoLink texto="Calculadora de aposentadoria" to={prev.topics[2].href} />
            </article>
          </div>
        </section>

        <section className="sec duas colada" id="passos">
          <h2>Do primeiro contato à análise do caso, tudo pelo celular.</h2>
          <ol className="passos">
            {HOME_PASSOS.map((p, i) => (
              <li key={p.titulo}><b>{i + 1}</b><div><h3>{p.titulo}</h3><p>{p.texto}</p></div></li>
            ))}
          </ol>
        </section>

        <section className="sec colada">
          <div className="cab">
            <h2>Artigos em destaque</h2>
            <p>Direitos, prazos e documentos de trabalho e INSS explicados em linguagem simples.</p>
          </div>
          <div className="artigos">
            {HOME_DESTAQUES.slice(0, DESTAQUES_ABERTOS).map((a) => (
              <Link key={a.href} className="card" to={a.href}><small>{a.area}</small>{a.label}<Seta /></Link>
            ))}
          </div>
          <details className="mais">
            <summary>Mais {HOME_DESTAQUES.length - DESTAQUES_ABERTOS} artigos <Mais /></summary>
            <ul>{HOME_DESTAQUES.slice(DESTAQUES_ABERTOS).map((a) => <Linha key={a.href} {...a} />)}</ul>
          </details>
          <details className="mais">
            <summary>Perguntas mais procuradas <Mais /></summary>
            <ul>{HOME_PERGUNTAS.map((p) => <Linha key={p.href} {...p} />)}</ul>
          </details>
          <div className="todos">
            <BotaoLink texto="Ver todos os artigos" to="/artigos" />
            <BotaoLink texto="Ver todas as perguntas" to="/perguntas" />
          </div>
        </section>

        <section className="sec dr colada">
          <h2>Dr. Gilberto Riccio responde pelos casos.</h2>
          <div>
            <p>
              Advogado inscrito na OAB/BA sob o nº 46.638 e responsável pela Riccio Advocacia. A análise dos casos, os
              pedidos ao INSS e as ações na Justiça do Trabalho e na Justiça Federal são conduzidos por ele.
            </p>
            <p className="menor">A inscrição pode ser conferida no Cadastro Nacional dos Advogados, em cna.oab.org.br.</p>
            <BotaoLink texto="Sobre o advogado" to="/advogado-gilberto-riccio" />
          </div>
        </section>

        <section className="bloco" id="faq">
          <div>
            <h2>Antes de falar com a gente.</h2>
            <p className="outra">Ficou com outra pergunta?</p>
            <BotaoZap texto="Tirar minha dúvida" mensagem={MENSAGEM_GERAL} classe="preta" />
          </div>
          <div>
            {daArea.length > 0 && (
              <>
                <h3 className="da-area">Dúvidas sobre {AREA_LABELS[area] ?? area}</h3>
                {daArea.map((f) => <Pergunta key={f.question} {...f} />)}
                <h3 className="da-area">Dúvidas gerais</h3>
              </>
            )}
            {[...HOME_OBJECOES, ...HOME_FAQ].map((f) => <Pergunta key={f.question} {...f} />)}
          </div>
        </section>
      </main>

      <section className="painel fim">
        <h2>Conte o seu caso agora.</h2>
        <p>Mensagens fora do horário são respondidas no próximo dia útil.</p>
        <div className="acoes">
          <BotaoZap texto="Problema no trabalho" mensagem={trab.message} area="trabalhista" origem="inicio_passos_trabalhista" />
          <BotaoZap texto="Problema com o INSS" mensagem={prev.message} area="previdenciario" origem="inicio_passos_previdenciario" />
        </div>
      </section>

      <footer className="wrap">
        <SiteLinks />
        <div className="base">
          <p>Riccio Advocacia. OAB/BA 46.638. CNPJ 50.947.818/0001-94. © {new Date().getFullYear()}</p>
          <nav aria-label="Rodapé">
            <Link to="/termos-de-uso">Termos</Link>
            <Link to="/privacidade">Privacidade</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
};

export default HomeNova;
