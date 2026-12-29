// Copia cloudflare/_headers para dist/. Roda só no build da Cloudflare ("npm run build:cf"), para o Lovable,
// que monta com "npm run build", não receber o arquivo. Item 139 do SEO-LOOP, 29/12/2026.
import fs from "node:fs";

fs.copyFileSync("cloudflare/_headers", "dist/_headers");
console.log("[cloudflare] dist/_headers copiado.");
