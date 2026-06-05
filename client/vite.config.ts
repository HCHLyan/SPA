import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss()],

  // ─── Dev Server ───────────────────────────────────────────────────────────
  // historyApiFallback ensures all SPA routes (e.g. /tasks, /login) serve
  // index.html and let the client-side router handle navigation.
  server: {
    historyApiFallback: true,
    port: 5173,
  },

  // ─── Preview Server ───────────────────────────────────────────────────────
  preview: {
    historyApiFallback: true,
    port: 4173,
  },
});