import { useState } from "react";
import { CAFETERIA } from "@/lib/cafeteria";

const ENLACES = [
  { href: "#nosotros", texto: "Nosotros" },
  { href: "#carta", texto: "Carta" },
  { href: "#contacto", texto: "Contacto" },
];

export function Cabecera() {
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="sticky z-40 bg-tostado text-sobreFoto shadow-sm" style={{ top: "env(safe-area-inset-top, 0px)" }}>
      <nav className="gutter mx-auto flex h-16 max-w-contenido items-center justify-between gap-4" aria-label="Principal">
        <a href="#inicio" className="font-display text-xl tracking-tight">
          {CAFETERIA.nombre}
        </a>

        <ul className="hidden items-center gap-8 text-sm font-medium sm:flex">
          {ENLACES.map((e) => (
            <li key={e.href}>
              <a href={e.href} className="opacity-90 transition-opacity hover:opacity-100 hover:underline underline-offset-4">
                {e.texto}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full sm:hidden"
          aria-expanded={abierto}
          aria-controls="menu-movil"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setAbierto((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {abierto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      <ul id="menu-movil" hidden={!abierto} className="gutter border-t border-sobreFoto/15 pb-3 sm:hidden">
        {ENLACES.map((e) => (
          <li key={e.href}>
            <a href={e.href} onClick={() => setAbierto(false)} className="block py-3 text-base font-medium">
              {e.texto}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
