import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // "./" makes the built game work from any folder or static host (Netlify, GitHub Pages, etc.)
  base: "./",
});
