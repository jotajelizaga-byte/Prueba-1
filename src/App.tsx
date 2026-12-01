import { supabase } from "@/integrations/supabase/client";

export default function App() {
  const conectado = supabase !== null;

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full rounded-2xl bg-white p-8 shadow-sm text-center">
        <h1 className="text-2xl font-semibold text-slate-900">Prueba 1</h1>
        <p className="mt-2 text-slate-600">Proyecto listo para desarrollar y desplegar.</p>
        <p className={`mt-6 text-sm ${conectado ? "text-emerald-600" : "text-amber-600"}`}>
          {conectado
            ? "Supabase configurado"
            : "Supabase sin configurar: define VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY"}
        </p>
      </div>
    </main>
  );
}
