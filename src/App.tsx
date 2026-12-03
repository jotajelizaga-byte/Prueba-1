import { Cabecera } from "./components/Cabecera";
import { Hero } from "./components/Hero";
import { Nosotros } from "./components/Nosotros";
import { Carta } from "./components/Carta";
import { Contacto } from "./components/Contacto";
import { Pie } from "./components/Pie";

export default function App() {
  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-papel focus:px-4 focus:py-2">
        Saltar al contenido
      </a>
      <Cabecera />
      <main id="contenido">
        <Hero />
        <Nosotros />
        <Carta />
        <Contacto />
      </main>
      <Pie />
    </>
  );
}
