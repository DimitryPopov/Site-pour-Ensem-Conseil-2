import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { createApi } from "./server/api.js";

/**
 * En développement, branche l'API (adresses commençant par /api) sur le serveur de Vite.
 * Une seule commande, `npm run dev`, lance ainsi le site et l'enregistrement des demandes.
 * En production, c'est server/index.js qui sert l'API.
 */
function apiDuringDevelopment(): Plugin {
  return {
    name: "api-during-development",
    configureServer(server) {
      server.middlewares.use("/api", createApi());
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), apiDuringDevelopment()],
});
