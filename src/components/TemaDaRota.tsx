import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { usaTemaNovo } from "@/lib/tema-da-rota";

const FONTES =
  "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Manrope:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,700;0,800;0,900;1,500&family=Cinzel:wght@400;500;600;700&display=swap";

/** Liga o estilo novo conforme a página. Quem passa de uma página nova para uma de anúncio baixa as fontes dela nessa hora. */
const TemaDaRota = () => {
  const { pathname } = useLocation();
  const novo = usaTemaNovo(pathname);
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("tema-novo", novo);
    if (novo || document.querySelector('link[href^="https://fonts.googleapis.com/css2"]')) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONTES;
    document.head.appendChild(link);
  }, [novo]);
  return null;
};

export default TemaDaRota;
