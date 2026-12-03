import { CAFETERIA } from "@/lib/cafeteria";

export function Pie() {
  return (
    <footer className="bg-tostado text-sobreFoto">
      <div className="gutter mx-auto flex max-w-contenido flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-xl">{CAFETERIA.nombre}</p>
          <p className="text-sm opacity-80">{CAFETERIA.direccion}</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium" aria-label="Redes sociales">
          {CAFETERIA.redes.map((r) => (
            <li key={r.nombre}>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">{r.nombre}</a>
            </li>
          ))}
        </ul>
      </div>
      <div className="gutter mx-auto max-w-contenido border-t border-sobreFoto/15 py-5 text-xs opacity-75">
        © {new Date().getFullYear()} {CAFETERIA.nombre}. Todos los derechos reservados.
      </div>
    </footer>
  );
}
