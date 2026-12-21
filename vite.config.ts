import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { defineConfig } from "vite";

import { winesWithDetail } from "./src/config/wines";

// Sito completamente statico: ogni rotta conosciuta viene prerenderizzata in
// dist/client. Le pagine vino sono elencate esplicitamente perché la rotta
// dinamica /vini/$wineId non può essere scoperta automaticamente dalla build.
const prerenderedPages = ["/", "/privacy", ...winesWithDetail.map((wine) => `/vini/${wine.id}`)];

export default defineConfig({
  plugins: [
    tailwindcss(),
    tanstackStart({
      // Blocca gli import client-side dei moduli server-only.
      importProtection: {
        behavior: "error",
        client: { files: ["**/server/**"], specifiers: ["server-only"] },
      },
      // Usa src/server.ts (wrapper SSR con pagina d'errore) come entry del server.
      // Serve solo in fase di build/prerender: non viene pubblicato.
      server: { entry: "server" },
      prerender: {
        enabled: true,
        // Genera solo le pagine elencate qui sotto, senza crawl o route dinamiche.
        crawlLinks: false,
        autoStaticPathsDiscovery: false,
      },
      pages: [
        ...prerenderedPages.map((path) => ({ path })),
        // Pagina 404 dedicata, pubblicata come 404.html (nessun fallback SPA).
        { path: "/404", prerender: { outputPath: "/404.html" }, sitemap: { exclude: true } },
      ],
    }),
    react() as never,
  ],
  resolve: { tsconfigPaths: true },
  server: {
    // La cartella foto/ raccoglie materiali grezzi (a volte aperti da altri
    // programmi): il watcher andrebbe in errore EBUSY e fermerebbe il dev server.
    watch: { ignored: ["**/foto/**"] },
  },
});
