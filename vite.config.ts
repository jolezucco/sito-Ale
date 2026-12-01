import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig(async ({ command }) => {
  const plugins = [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      // Blocca gli import client-side dei moduli server-only.
      importProtection: {
        behavior: "error",
        client: { files: ["**/server/**"], specifiers: ["server-only"] },
      },
      // Usa src/server.ts (wrapper SSR con pagina d'errore) come entry del server.
      server: { entry: "server" },
    }),
  ];

  // Nitro serve solo in build: in dev usa il dev server di TanStack Start.
  if (command === "build") {
    const { nitro } = await import("nitro/vite");
    plugins.push(nitro({ preset: "vercel" }) as never);
  }

  plugins.push(react() as never);

  return { plugins };
});
