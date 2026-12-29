import { useState, useEffect, type MouseEvent as ReactMouseEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { trackWhatsAppConversion } from '@/lib/trackWhatsApp';
import { trackWhatsappClick } from '@/lib/whatsapp-track';
import { mensagemDaPagina } from '@/lib/mensagem-da-pagina';

const WHATSAPP_NUMBER = '5571996335109';
const DEFAULT_MESSAGE = 'Olá! Vi o site de vocês e preciso de orientação jurídica.';

export const FloatingWhatsApp = () => {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      // Show after scrolling 100px
      setIsVisible(scrollY > 100);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobile]);

  // Show immediately on non-home pages
  const isHomePage = location.pathname === '/';

  if (isHomePage && !isVisible) {
    return null;
  }

  // Nas páginas das duas áreas a mensagem já diz o assunto.
  const rota = location.pathname;
  const ehOutraMateria = /contrato|distrato|aluguel|pensao-alimenticia|calculadora-pensao$/.test(rota);
  const assuntoDaRota: 'trab' | 'prev' | null = ehOutraMateria
    ? null
    : /trabalhista|verbas-rescis|rescisao-indireta|fgts|horas-extras|insalubridade|seguro-desemprego|demiss/.test(rota)
      ? 'trab'
      : /previdenci|inss|bpc|loas|aposentadoria|auxilio-doenca|auxilio-acidente|pensao-morte|pensao-por-morte/.test(rota)
        ? 'prev'
        : null;
  const mensagem =
    assuntoDaRota === 'trab'
      ? "Olá! Preciso de orientação sobre um problema trabalhista."
      : assuntoDaRota === 'prev'
        ? "Olá! Preciso de orientação sobre um benefício do INSS."
        : DEFAULT_MESSAGE;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;

  const handleClick = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    // Artigos, perguntas e guias: a mensagem diz a página lida, para a equipe saber qual página trouxe o contato
    // (origem "site: <título>" na planilha do atendimento). O título vem da aba, que já está certo na hora do clique.
    // O endereço é montado de novo a cada clique, para não sobrar o título de uma página vista antes.
    // A página da pergunta marca a área (data-area-da-pagina), que vale mais que o endereço: nem todo endereço tem a
    // palavra da área (perdao-das-dividas-do-mei é do INSS).
    const areaMarcada = document.querySelector('[data-area-da-pagina]')?.getAttribute('data-area-da-pagina');
    const assunto: 'trab' | 'prev' | null = areaMarcada
      ? areaMarcada === 'trabalhista' ? 'trab' : areaMarcada === 'previdenciario' ? 'prev' : null
      : assuntoDaRota;
    let destino = whatsappUrl;
    // Com a área marcada, a página lida vai sempre na mensagem, como no botão do meio da pergunta.
    if (/^\/(artigos|perguntas|guia)\//.test(rota) && (Boolean(areaMarcada) || !ehOutraMateria)) {
      const pedido =
        assunto === 'trab'
          ? "preciso de orientação sobre um problema trabalhista."
          : assunto === 'prev'
            ? "preciso de orientação sobre um benefício do INSS."
            : "preciso de orientação.";
      const texto = mensagemDaPagina(document.title, pedido);
      if (texto) destino = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
    }
    e.currentTarget.href = destino;
    // Páginas onde o GTM existente não cobre o trigger — disparar gtag explicitamente
    if (location.pathname === '/criminal') {
      trackWhatsAppConversion();
    }
    // Páginas das duas áreas de campanha contam a conversão da área.
    if (assunto === 'trab') trackWhatsappClick('whatsapp_click_trab', 'flutuante');
    else if (assunto === 'prev') trackWhatsappClick('whatsapp_click_prev', 'flutuante');
  };

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="fixed z-50 bottom-6 right-6 md:bottom-8 md:right-8 group"
      aria-label="Fale conosco pelo WhatsApp"
    >
      {/* Tooltip */}
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-foreground text-background text-sm font-medium rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none shadow-lg">
        Fale conosco
        <span className="absolute left-full top-1/2 -translate-y-1/2 border-8 border-transparent border-l-foreground" />
      </span>

      {/* Botão */}
      <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#1faa59] flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 whatsapp-float-pulse">
        {/* Ícone WhatsApp SVG Oficial */}
        <svg 
          viewBox="0 0 24 24" 
          className="w-7 h-7 md:w-8 md:h-8 text-white fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </div>
    </a>
  );
};

export default FloatingWhatsApp;
