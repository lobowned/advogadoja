import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import staticSeo from "./scripts/vite-plugin-static-seo";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger(), staticSeo()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        // O texto de todos os artigos (cerca de 950 KB) fica num pedaço só dele, baixado só pela página do
        // artigo. Sem isso o Rollup o juntava a componentes pequenos (ex.: NewsletterSignup) e outras páginas
        // o baixavam junto (28/12/2026). As listas usam src/data/blog-articles-meta.ts, que fica fora daqui.
        manualChunks(id: string) {
          // Os nomes das áreas e o índice leve têm pedaço próprio: senão o Rollup os põe junto do texto dos artigos.
          if (/[\\/]src[\\/]data[\\/]article-niches\.ts$/.test(id)) return "article-niches";
          if (/[\\/]src[\\/]data[\\/]blog-articles-meta\.ts$/.test(id)) return "blog-articles-meta";
          if (/[\\/]src[\\/]data[\\/](?:blog-articles(?:-(?!meta)[a-z0-9]+)?\.ts|article-expansions[\\/])/.test(id)) return "blog-articles";
        },
      },
    },
  },
}));
