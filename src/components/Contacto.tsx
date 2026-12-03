import { useState, type FormEvent } from "react";
import { CAFETERIA } from "@/lib/cafeteria";
import { ErrorEnvio, guardarMensaje, modoDemo } from "@/lib/datos";

type Campos = { nombre: string; email: string; mensaje: string };
type Errores = Partial<Record<keyof Campos, string>>;

const VACIO: Campos = { nombre: "", email: "", mensaje: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validar(c: Campos): Errores {
  const e: Errores = {};
  if (!c.nombre.trim()) e.nombre = "Escribe tu nombre.";
  else if (c.nombre.trim().length > 100) e.nombre = "El nombre no puede pasar de 100 caracteres.";
  if (!c.email.trim()) e.email = "Escribe tu email para poder responderte.";
  else if (!EMAIL_RE.test(c.email.trim())) e.email = "Revisa el email: debe tener la forma nombre@dominio.es.";
  if (!c.mensaje.trim()) e.mensaje = "Cuéntanos en qué podemos ayudarte.";
  else if (c.mensaje.trim().length > 2000) e.mensaje = "El mensaje no puede pasar de 2000 caracteres.";
  return e;
}

export function Contacto() {
  const [campos, setCampos] = useState<Campos>(VACIO);
  const [errores, setErrores] = useState<Errores>({});
  const [estado, setEstado] = useState<"inicio" | "enviando" | "enviado" | "error">("inicio");
  const [aviso, setAviso] = useState("");

  const cambiar = (k: keyof Campos) => (v: string) => {
    setCampos((c) => ({ ...c, [k]: v }));
    if (errores[k]) setErrores((e) => ({ ...e, [k]: undefined }));
  };

  async function enviar(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const e = validar(campos);
    setErrores(e);
    const primero = (Object.keys(e) as (keyof Campos)[])[0];
    if (primero) {
      document.getElementById(`contacto-${primero}`)?.focus();
      return;
    }
    setEstado("enviando");
    try {
      await guardarMensaje({ nombre: campos.nombre.trim(), email: campos.email.trim(), mensaje: campos.mensaje.trim() });
      setEstado("enviado");
      setAviso(`Gracias, ${campos.nombre.trim().split(" ")[0]}. Hemos recibido tu mensaje y te responderemos en tu email lo antes posible.`);
      setCampos(VACIO);
    } catch (err) {
      setEstado("error");
      setAviso(err instanceof ErrorEnvio ? err.message : "No hemos podido enviar tu mensaje. Inténtalo de nuevo.");
    }
  }

  return (
    <section id="contacto" className="gutter mx-auto grid max-w-contenido gap-12 py-16 sm:py-24 md:grid-cols-5">
      <div className="min-w-0 space-y-8 md:col-span-2">
        <div className="space-y-3">
          <p className="eyebrow">Contacto</p>
          <h2 className="text-3xl sm:text-4xl">Pásate o escríbenos</h2>
          <p className="text-tinta/80">Reservas para grupos, encargos de tartas o cualquier duda: te contestamos en el día.</p>
        </div>

        <dl className="space-y-5">
          <div>
            <dt className="eyebrow">Dirección</dt>
            <dd className="mt-1">
              <a href={CAFETERIA.mapa} target="_blank" rel="noopener noreferrer" className="underline decoration-linea underline-offset-4 hover:decoration-canela">
                {CAFETERIA.direccion}
              </a>
            </dd>
          </div>
          <div>
            <dt className="eyebrow">Teléfono</dt>
            <dd className="mt-1 select-all tabular-nums">
              <a href={`tel:${CAFETERIA.telefono.replace(/\s/g, "")}`} className="underline decoration-linea underline-offset-4 hover:decoration-canela">
                {CAFETERIA.telefono}
              </a>
            </dd>
          </div>
          <div>
            <dt className="eyebrow">Horario</dt>
            <dd className="mt-1">
              <table className="w-full max-w-xs text-left">
                <tbody>
                  {CAFETERIA.horario.map((h) => (
                    <tr key={h.dias}>
                      <th scope="row" className="py-0.5 pr-4 font-normal text-tinta/75">{h.dias}</th>
                      <td className="py-0.5 tabular-nums">{h.horas}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </dd>
          </div>
        </dl>
      </div>

      <div className="min-w-0 md:col-span-3">
        {estado === "enviado" ? (
          <div role="status" className="rounded-2xl border border-ok/40 bg-papel p-6 sm:p-8">
            <p className="font-display text-2xl text-ok">¡Mensaje enviado!</p>
            <p className="mt-3 text-tinta/85">{aviso}</p>
            <button type="button" className="btn-primario mt-6" onClick={() => setEstado("inicio")}>
              Enviar otro mensaje
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={enviar} className="space-y-5 rounded-2xl border border-linea bg-papel p-6 sm:p-8">
            <Campo id="contacto-nombre" etiqueta="Nombre" valor={campos.nombre} error={errores.nombre} onChange={cambiar("nombre")} autoComplete="name" />
            <Campo id="contacto-email" etiqueta="Email" tipo="email" valor={campos.email} error={errores.email} onChange={cambiar("email")} autoComplete="email" />
            <Campo id="contacto-mensaje" etiqueta="Mensaje" multilinea valor={campos.mensaje} error={errores.mensaje} onChange={cambiar("mensaje")} />

            {estado === "error" && (
              <p role="alert" className="rounded-lg bg-error/10 px-4 py-3 text-sm text-error">{aviso}</p>
            )}

            <button type="submit" className="btn-primario w-full sm:w-auto" disabled={estado === "enviando"}>
              {estado === "enviando" ? "Enviando…" : "Enviar"}
            </button>
            <p className="text-xs text-tinta/60">
              {modoDemo
                ? "Modo demostración: el mensaje se guarda solo en este navegador."
                : "Usamos tus datos solo para responder a tu mensaje."}
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

type CampoProps = {
  id: string;
  etiqueta: string;
  valor: string;
  error?: string;
  onChange: (v: string) => void;
  tipo?: string;
  multilinea?: boolean;
  autoComplete?: string;
};

function Campo({ id, etiqueta, valor, error, onChange, tipo = "text", multilinea, autoComplete }: CampoProps) {
  const clases = `block w-full rounded-lg border bg-crema/60 px-4 py-3 text-base text-tinta placeholder:text-tinta/40 focus:border-canela focus:outline-none focus:ring-2 focus:ring-canela/30 ${
    error ? "border-error" : "border-linea"
  }`;
  const comunes = {
    id,
    name: id.replace("contacto-", ""),
    value: valor,
    required: true,
    "aria-required": true,
    "aria-invalid": !!error,
    "aria-describedby": error ? `${id}-error` : undefined,
    className: clases,
  };
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {etiqueta} <span className="text-canela" aria-hidden="true">*</span>
      </label>
      {multilinea ? (
        <textarea {...comunes} rows={5} maxLength={2000} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input {...comunes} type={tipo} maxLength={tipo === "email" ? 200 : 100} autoComplete={autoComplete} onChange={(e) => onChange(e.target.value)} />
      )}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-error">{error}</p>}
    </div>
  );
}
