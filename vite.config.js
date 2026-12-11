import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Published from docs/ on GitHub Pages at /elara/, so base has to match the repo.
export default defineConfig({
  base: "/elara/",
  plugins: [react()],
  build: { outDir: "docs", emptyOutDir: true },
});
