import { useState } from "react";

// Fotos servidas por el CDN de Unsplash (licencia Unsplash, uso libre).
// El CDN recorta, comprime y entrega WebP/AVIF según el navegador (auto=format),
// y srcset/sizes hacen que el móvil descargue la versión pequeña.
const ANCHOS = [480, 800, 1200, 1600];
const url = (id: string, w: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

type Props = {
  id: string;
  alt: string;
  sizes: string;
  className?: string;
  prioridad?: boolean; // true solo para la imagen del hero
  ancho?: number;
  alto?: number;
};

export function Foto({ id, alt, sizes, className = "", prioridad = false, ancho = 1200, alto = 800 }: Props) {
  const [fallo, setFallo] = useState(false);

  if (fallo) return <FotoRespaldo className={className} etiqueta={alt} />;

  return (
    <img
      src={url(id, 800)}
      srcSet={ANCHOS.map((w) => `${url(id, w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={alt}
      width={ancho}
      height={alto}
      loading={prioridad ? "eager" : "lazy"}
      decoding="async"
      // @ts-expect-error: atributo válido en navegadores, aún sin tipo en React 18
      fetchpriority={prioridad ? "high" : "auto"}
      onError={() => setFallo(true)}
      className={`object-cover ${className}`}
    />
  );
}

/** Si la foto no carga (sin red o bloqueada), se muestra una ilustración ligera. */
function FotoRespaldo({ className, etiqueta }: { className: string; etiqueta: string }) {
  return (
    <div
      role="img"
      aria-label={etiqueta}
      className={`relative overflow-hidden bg-gradient-to-br from-canela/70 via-tostado/80 to-tostado ${className}`}
    >
      <svg viewBox="0 0 200 140" className="absolute inset-0 m-auto h-3/5 w-3/5 text-sobreFoto/85" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path d="M82 22c-6 8 6 12 0 20M100 16c-6 9 6 14 0 24M118 22c-6 8 6 12 0 20" opacity=".7" />
          <path d="M50 56h96v22c0 22-20 38-48 38S50 100 50 78z" fill="currentColor" fillOpacity=".12" />
          <path d="M146 62h8c10 0 14 6 14 12s-6 14-18 14h-6" />
          <path d="M34 124h132" />
        </g>
      </svg>
    </div>
  );
}
