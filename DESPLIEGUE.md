# Despliegue

Proyecto Vite + React + TypeScript + Tailwind, con cliente de Supabase en `src/integrations/supabase/client.ts`.
Es la misma estructura que usa Lovable, así que se puede importar tal cual o desplegar en cualquier hosting estático.

## Variables de entorno

| Variable | Valor |
| --- | --- |
| `VITE_SUPABASE_URL` | `https://gbufjgksirbqeknfxlid.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase → Project Settings → API Keys → *Publishable key* |

Nunca uses la `service_role` key en el frontend. El archivo `.env` está en `.gitignore`.

## Opción A: Lovable

1. En lovable.dev crea un proyecto nuevo y conéctalo a GitHub (Settings → GitHub → Connect).
   Lovable crea o se vincula al repositorio y sincroniza los cambios en ambos sentidos.
   Si no deja vincular un repo existente, crea el proyecto desde Lovable y copia estos archivos al repo que genere.
2. En Lovable, Integrations → Supabase → conecta el proyecto **Prueba 1**. Lovable configura las variables solo.
3. Pulsa **Publish**. Obtendrás una URL `*.lovable.app` (dominio propio en Settings → Domains).

## Opción B: cualquier hosting estático (Vercel, Netlify, Cloudflare Pages…)

- Comando de build: `npm run build`
- Carpeta de salida: `dist`
- Añade las dos variables de entorno de arriba en el panel del hosting.

## Desarrollo local

```bash
cp .env.example .env   # y rellena la publishable key
npm install
npm run dev            # http://localhost:8080
```
