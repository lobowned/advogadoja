import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import drGilbertoPhoto from "@/assets/dr-gilberto-riccio.jpg";

/** Quem responde pelos casos: foto, inscrição na OAB e onde conferir. Sem promessa de atendimento pessoal. */
const HomeAdvogado = () => (
  <section className="bg-[#f8f5ee] py-14 md:py-24" aria-labelledby="home-advogado">
    <div className="container mx-auto px-5 max-w-5xl">
      <div className="grid md:grid-cols-[280px_1fr] gap-8 md:gap-14 items-center">
        <img
          src={drGilbertoPhoto}
          alt="Dr. Gilberto Riccio, advogado, OAB/BA 46.638"
          width={280}
          height={340}
          loading="lazy"
          className="w-44 h-52 md:w-[280px] md:h-[340px] object-cover object-top rounded-md border border-[#8a6a1f]/30 shadow-lg mx-auto md:mx-0"
        />
        <div>
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#8a6a1f] mb-4">
            <span className="h-px w-8 bg-[#8a6a1f]" aria-hidden="true" />
            Quem responde pelos casos
          </p>
          <h2 id="home-advogado" className="font-display text-3xl md:text-5xl leading-tight text-[#131110] mb-5">
            Dr. Gilberto Riccio
          </h2>
          <p className="text-base md:text-lg leading-relaxed text-[#3a352d] mb-4">
            Advogado inscrito na OAB/BA sob o nº 46.638 e responsável pela Riccio Advocacia. A análise dos casos,
            os pedidos ao INSS e as ações na Justiça do Trabalho e na Justiça Federal são conduzidos por ele.
          </p>
          <p className="text-sm leading-relaxed text-[#5a5346] mb-6">
            A inscrição pode ser conferida no Cadastro Nacional dos Advogados, em cna.oab.org.br.
          </p>
          <Link
            to="/advogado-gilberto-riccio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#131110] border-b border-[#8a6a1f] pb-1 hover:text-[#8a6a1f] transition-colors"
          >
            Sobre o advogado <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default HomeAdvogado;
