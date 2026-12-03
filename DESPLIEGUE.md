# Despliegue

Proyecto Vite + React + TypeScript + Tailwind, con cliente de Supabase en `src/integrations/supabase/client.ts`.
Es la misma estructura que usa Lovable, así que se puede importar tal cual o desplegar en cualquier hosting estático.
Sin variables de Supabase la web funciona en modo demostración (ver README).

## Variables de entorno

| Variable | Valor |
| --- | --- |
| `VITE_SUPABASE_URL` | `https://gbufjgksirbqeknfxlid.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase → Project Settings → API Keys → *Publishable key* |
| `BASE_PATH` | Solo si la web vive en una subcarpeta (GitHub Pages lo pone solo). Por defecto `/`. |

Nunca uses la `service_role` key en el frontend. El archivo `.env` está en `.gitignore`.

## Opción A: GitHub Pages

Ya configurado en `.github/workflows/deploy.yml`. Pasos en el README, sección *Despliegue*.
Requiere repositorio público (o plan de pago de GitHub para repos privados).

## Opción B: Lovable

1. En lovable.dev crea un proyecto nuevo y conéctalo a GitHub (Settings → GitHub → Connect).
   Lovable crea o se vincula al repositorio y sincroniza los cambios en ambos sentidos.
   Si no deja vincular un repo existente, crea el proyecto desde Lovable y copia estos archivos al repo que genere.
2. En Lovable, Integrations → Supabase → conecta el proyecto **Prueba 1**. Lovable configura las variables solo.
3. Pulsa **Publish**. Obtendrás una URL `*.lovable.app` (dominio propio en Settings → Domains).

## Opción C: Netlify, Vercel o Cloudflare Pages (gratis, válido con repo privado)

- Importa el repositorio desde su panel.
- Comando de build: `npm run build`
- Carpeta de salida: `dist`
- Añade las dos variables de Supabase si quieres la base de datos real.

## Desarrollo local

```bash
cp .env.example .env   # opcional: rellena la publishable key
npm install
npm run dev            # http://localhost:8080
```
