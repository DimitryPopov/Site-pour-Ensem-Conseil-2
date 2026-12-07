import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
  // Le plugin Cloudflare lit wrangler.jsonc : en développement, il fait tourner le Worker
  // (API du formulaire et base D1 locale) dans le même serveur que le site.
  plugins: [react(), tailwindcss(), cloudflare()],
});
