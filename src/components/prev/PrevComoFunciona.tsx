import { motion } from "framer-motion";
import { ShieldCheck, Calculator } from "lucide-react";
import { Link } from "react-router-dom";
import { useArea } from "./PrevAreaContext";

/**
 * "Como funciona" em 3 passos + o que a pessoa NÃO precisa ter para começar
 * + aviso contra golpe. Fica logo abaixo da primeira tela das páginas de anúncio:
 * responde ao medo de quem ainda não chamou (custo de começar, documentos, golpe).
 * Sem promessa de resultado, sem valor e sem prazo (Provimento OAB 205/2021).
 */
const PASSOS = [
  {
    titulo: "Você conta o que aconteceu",
    texto:
      "Três perguntas rápidas aqui no site e a conversa segue pelo WhatsApp. Não precisa mandar documento nenhum agora.",
  },
  {
    titulo: "O escritório entende o seu caso",
    texto:
      "A equipe faz as perguntas que faltam e o Dr. Gilberto Riccio analisa a sua situação pessoalmente, por ligação ou por vídeo.",
  },
  {
    titulo: "Você decide com tudo explicado",
    texto:
      "Antes de qualquer compromisso, ele explica o caminho, os documentos e as condições. Só depois você escolhe se quer seguir.",
  },
];

export default function PrevComoFunciona() {
  const area = useArea();
  const naoPrecisa =
    area.key === "trab"
      ? ["Saber o nome certo do seu direito", "Ter a rescisão ou a carteira em mãos", "Sair de casa: é tudo a distância"]
      : ["Saber qual benefício pedir", "Ter a carta do INSS ou os laudos em mãos", "Sair de casa: é tudo a distância"];

  return (
    <section className="py-20 md:py-28 bg-white border-b border-prev-navy/8">
      <div className="max-w-5xl mx-auto px-5">
        <div className="max-w-2xl mb-12">
          <span className="prev-eyebrow mb-4">Como funciona</span>
          <h2 className="font-serif text-4xl lg:text-5xl text-prev-navy leading-[1.05] mt-3">
            Três passos, <span className="italic text-prev-gold">sem burocracia</span> para começar.
          </h2>
        </div>

        <ol className="grid md:grid-cols-3 gap-px bg-prev-navy/10 border border-prev-navy/10">
          {PASSOS.map((p, idx) => (
            <motion.li
              key={p.titulo}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-white p-7"
            >
              <span className="font-serif text-prev-gold text-4xl leading-none tnum">{idx + 1}</span>
              <h3 className="font-serif text-[1.35rem] text-prev-navy leading-tight mt-4 mb-2">{p.titulo}</h3>
              <p className="text-prev-navy/72 text-[15px] leading-[1.7]">{p.texto}</p>
            </motion.li>
          ))}
        </ol>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="bg-prev-beige p-7">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-prev-navy/60 font-semibold mb-4">
              Para começar, você não precisa
            </h3>
            <ul className="space-y-2.5">
              {naoPrecisa.map((t) => (
                <li key={t} className="text-prev-navy/80 text-[15px] leading-relaxed flex gap-3">
                  <span aria-hidden className="text-prev-gold">—</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-prev-navy/12 p-7">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-prev-navy/60 font-semibold mb-4 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-prev-gold" strokeWidth={1.6} />
              Cuidado com golpes
            </h3>
            <p className="text-prev-navy/80 text-[15px] leading-[1.7]">
              O único WhatsApp do escritório é o <strong className="whitespace-nowrap">(71) 99703-6269</strong>. O
              escritório nunca pede Pix para liberar benefício ou processo e nunca pede a senha do gov.br. Se alguém
              pedir em nosso nome, não pague e avise por esse número.
            </p>
          </div>
        </div>

        <p className="mt-6 text-prev-navy/72 text-[15px] leading-[1.7] max-w-3xl">
          Atendimento de segunda a sexta, das 8h às 18h. Mensagem enviada fora desse horário é respondida no
          próximo dia útil. Está falando por um parente? Pode contar o caso por ele: a equipe explica o que é preciso.
        </p>

        {area.key === "trab" && (
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3 bg-prev-navy text-prev-beige p-6">
            <Calculator className="w-6 h-6 text-prev-gold flex-shrink-0" strokeWidth={1.4} />
            <p className="text-[15px] leading-relaxed flex-1">
              Quer ter uma noção antes de conversar? Simule as verbas da rescisão, o FGTS ou as horas extras.
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-medium">
              <Link to="/calculadora-trabalhista" className="underline underline-offset-4 decoration-prev-gold hover:text-prev-gold">
                Rescisão
              </Link>
              <Link to="/calculadora-fgts" className="underline underline-offset-4 decoration-prev-gold hover:text-prev-gold">
                FGTS
              </Link>
              <Link to="/calculadora-horas-extras" className="underline underline-offset-4 decoration-prev-gold hover:text-prev-gold">
                Horas extras
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
