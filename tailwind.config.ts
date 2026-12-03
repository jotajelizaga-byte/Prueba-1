import type { Config } from "tailwindcss";

// Los colores salen de variables CSS (src/index.css) para tener modo claro y oscuro.
const c = (v: string) => `rgb(var(${v}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        crema: c("--crema"),
        papel: c("--papel"),
        tinta: c("--tinta"),
        tostado: c("--tostado"),
        canela: c("--canela"),
        espuma: c("--espuma"),
        linea: c("--linea"),
        error: c("--error"),
        ok: c("--ok"),
        sobreCanela: c("--sobre-canela"),
        sobreFoto: c("--sobre-foto"),
      },
      fontFamily: {
        display: ['"Young Serif"', "Georgia", "serif"],
        sans: ['"Figtree"', "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      maxWidth: { contenido: "72rem" },
    },
  },
  plugins: [],
} satisfies Config;
