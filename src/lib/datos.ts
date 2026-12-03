import { supabase } from "@/integrations/supabase/client";
import { CARTA_LOCAL } from "./cafeteria";
import type { Mensaje, Producto } from "./tipos";

const esArtifact = import.meta.env.VITE_TARGET === "artifact";

/**
 * Modo demostración: sin variables de Supabase (p. ej. GitHub Pages sin secretos)
 * los mensajes se guardan en el navegador (localStorage) en vez de en la base de datos.
 */
export const modoDemo = !esArtifact && !supabase;
const CLAVE_DEMO = "cafe-candela:mensajes";

// Abrir la web con ?reset-demo borra los mensajes de demostración de este navegador.
if (modoDemo && typeof window !== "undefined" && new URLSearchParams(window.location.search).has("reset-demo")) {
  try { localStorage.removeItem(CLAVE_DEMO); } catch { /* almacenamiento no disponible */ }
}

/** Mensajes guardados en modo demostración (solo este navegador). */
export function mensajesDemo(): Mensaje[] {
  try { return JSON.parse(localStorage.getItem(CLAVE_DEMO) || "[]"); } catch { return []; }
}

/** Carta desde Supabase (tabla `productos`); si no hay conexión, la carta local. */
export async function cargarCarta(): Promise<Producto[]> {
  if (esArtifact || !supabase) return CARTA_LOCAL;
  const { data, error } = await supabase
    .from("productos")
    .select("id, categoria, nombre, descripcion, precio")
    .order("orden", { ascending: true });
  if (error || !data?.length) return CARTA_LOCAL;
  return data.map((p) => ({ ...p, precio: Number(p.precio) }));
}

export class ErrorEnvio extends Error {}

/** Guarda un mensaje de contacto. Lanza ErrorEnvio con un texto para el usuario. */
export async function guardarMensaje(m: Mensaje): Promise<void> {
  if (esArtifact) return guardarEnArtifact(m);
  if (!supabase) return guardarEnDemo(m);
  const { error } = await supabase.from("mensajes").insert({ nombre: m.nombre, email: m.email, mensaje: m.mensaje });
  if (error) throw new ErrorEnvio("No hemos podido enviar tu mensaje. Revisa tu conexión e inténtalo de nuevo.");
}

// Vista previa publicada como Artifact: guarda en la base de datos del propio Artifact.
type DbLike = { collection(p: string): { add(d: Record<string, unknown>): Promise<unknown> } };
type ClaudeLike = { use(n: string): Promise<unknown> };

async function guardarEnArtifact(m: Mensaje): Promise<void> {
  const claude = (window as unknown as { claude?: ClaudeLike }).claude;
  const db = (await claude?.use("db")) as DbLike | null | undefined;
  if (!db) {
    throw new ErrorEnvio("En esta vista previa solo pueden enviar mensajes las personas con sesión iniciada en Claude. En la web publicada el envío funciona para todos.");
  }
  try {
    await db.collection("mensajes").add({ nombre: m.nombre, email: m.email, mensaje: m.mensaje, fecha: new Date().toISOString() });
  } catch {
    throw new ErrorEnvio("En esta vista previa no tienes permiso para guardar mensajes. En la web publicada el envío funciona para todos.");
  }
}

function guardarEnDemo(m: Mensaje): void {
  const nuevo: Mensaje = { ...m, id: Date.now(), fecha: new Date().toISOString() };
  try {
    localStorage.setItem(CLAVE_DEMO, JSON.stringify([...mensajesDemo(), nuevo]));
  } catch {
    throw new ErrorEnvio("Tu navegador no permite guardar datos (modo privado o almacenamiento bloqueado). Prueba en una ventana normal.");
  }
}
