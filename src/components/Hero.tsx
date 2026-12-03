import { CAFETERIA } from "@/lib/cafeteria";
import { Foto } from "./Foto";

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-tostado">
      <Foto
        id="1554118811-1e0d58224f24"
        alt="Interior de la cafetería con mesas de madera y luz cálida"
        sizes="100vw"
        prioridad
        ancho={1600}
        alto={1067}
        className="absolute inset-0 -z-10 h-full w-full"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/45 to-black/25" aria-hidden="true" />

      <div className="gutter mx-auto flex min-h-[78svh] max-w-contenido flex-col justify-end gap-6 pb-14 pt-24 text-sobreFoto sm:min-h-[70vh] sm:pb-20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] opacity-90">Cafetería de barrio · desde 1998</p>
        <h1 className="max-w-[14ch] text-5xl sm:text-6xl lg:text-7xl">{CAFETERIA.nombre}</h1>
        <p className="max-w-[32ch] text-lg sm:text-xl opacity-95">{CAFETERIA.eslogan}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a href="#carta" className="btn-primario">Ver carta</a>
          <a href="#contacto" className="btn-secundario">Contacto</a>
        </div>
      </div>
    </section>
  );
}
