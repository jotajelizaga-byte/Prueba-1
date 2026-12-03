import { useEffect, useState } from "react";
import { CARTA_LOCAL, CATEGORIAS, euros } from "@/lib/cafeteria";
import { cargarCarta } from "@/lib/datos";
import type { Producto } from "@/lib/tipos";

const NOTAS: Record<string, string> = {
  "Cafés": "Tueste natural, molido al momento",
  "Infusiones": "Servidas en tetera individual",
  "Repostería": "Casera, horneada cada mañana",
};

export function Carta() {
  // Se pinta ya con la carta local y se sustituye por la de Supabase cuando llega.
  const [productos, setProductos] = useState<Producto[]>(CARTA_LOCAL);

  useEffect(() => {
    let activo = true;
    cargarCarta().then((p) => activo && setProductos(p));
    return () => { activo = false; };
  }, []);

  const categorias = [
    ...CATEGORIAS,
    ...new Set(productos.map((p) => p.categoria).filter((c) => !(CATEGORIAS as readonly string[]).includes(c))),
  ];

  return (
    <section id="carta" className="bg-espuma/45 py-16 sm:py-24">
      <div className="gutter mx-auto max-w-contenido">
        <div className="mb-10 max-w-[60ch] space-y-3">
          <p className="eyebrow">Carta</p>
          <h2 className="text-3xl sm:text-4xl">Para tomar aquí o para llevar</h2>
          <p className="text-tinta/80">Precios con IVA incluido. Pregunta en barra por la tarta del día.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {categorias.map((cat) => {
            const items = productos.filter((p) => p.categoria === cat);
            if (!items.length) return null;
            return (
              <article key={cat} className="min-w-0 rounded-2xl border border-linea bg-papel p-6 sm:p-7">
                <h3 className="text-2xl">{cat}</h3>
                {NOTAS[cat] && <p className="mt-1 text-sm text-tinta/65">{NOTAS[cat]}</p>}
                <ul className="mt-5 divide-y divide-linea/70">
                  {items.map((p) => (
                    <li key={p.id} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex items-baseline gap-2">
                        <span className="font-semibold">{p.nombre}</span>
                        <span className="min-w-4 flex-1 translate-y-[-3px] border-b-2 border-dotted border-linea" aria-hidden="true" />
                        <span className="font-semibold tabular-nums text-canela">{euros(p.precio)}</span>
                      </div>
                      <p className="mt-1 text-sm text-tinta/75">{p.descripcion}</p>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
