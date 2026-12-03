import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { viteSingleFile } from "vite-plugin-singlefile";
import path from "path";

// `vite build --mode artifact` genera un único HTML autocontenido para la
// vista previa publicada como Artifact (dist-artifact/). El build normal no cambia.
// BASE_PATH permite servir la web en una subcarpeta (GitHub Pages: /Prueba-1/).
// En local, Lovable o Netlify/Vercel no hace falta: por defecto es "/".
export default defineConfig(({ mode }) => ({
  base: process.env.BASE_PATH || "/",
  server: { host: "::", port: 8080 },
  plugins: mode === "artifact" ? [react(), viteSingleFile()] : [react()],
  define: mode === "artifact" ? { "import.meta.env.VITE_TARGET": JSON.stringify("artifact") } : {},
  build: mode === "artifact" ? { outDir: "dist-artifact" } : {},
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
}));
