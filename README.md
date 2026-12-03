# Café Candela · Landing de cafetería de barrio

Landing de una sola página para una cafetería de barrio: presentación, carta por categorías y formulario de contacto.

**Stack:** React 18 + TypeScript + Vite + Tailwind CSS, con Supabase como base de datos (opcional). Estructura compatible con Lovable.

## Funcionalidades

| Sección | Qué hace |
| --- | --- |
| Navegación | Menú superior fijo con enlaces a cada sección. En móvil se pliega en un botón. |
| Hero | Nombre, eslogan, botones **Ver carta** y **Contacto**. |
| Sobre nosotros | Texto de presentación y fotos del local. |
| Carta | Productos agrupados en Cafés, Infusiones y Repostería, con nombre, descripción y precio. |
| Contacto | Formulario (Nombre, Email, Mensaje) con validación, más dirección, horario y teléfono. |
| Footer | Redes sociales y copyright. |

Diseño mobile-first, modo claro y oscuro automático, accesible con teclado y sin scroll horizontal en móvil.

## Arrancar el proyecto

Requisitos: Node.js 18 o superior.

```bash
npm install
npm run dev          # http://localhost:8080
```

Otros comandos:

```bash
npm run build        # compila a dist/ (incluye la comprobación de tipos)
npm run preview      # sirve la versión compilada
```

### Conectar Supabase (opcional)

Sin configuración la web funciona en **modo demostración** (ver abajo). Para usar la base de datos real:

```bash
cp .env.example .env
```

y rellena en `.env`:

| Variable | Dónde se obtiene |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase → Project Settings → API |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase → Project Settings → API Keys → *Publishable key* |

Las tablas se crean con `supabase/migrations/20261203_cafeteria_productos_mensajes.sql` (SQL Editor de Supabase).
`.env` no se sube al repositorio. Nunca pongas la `service_role` key en el frontend.

## Qué está simulado

| Elemento | Con Supabase | En modo demostración (sin variables) |
| --- | --- | --- |
| Carta | Se lee de la tabla `productos`. | Se usa la carta local de `src/lib/cafeteria.ts` (los mismos 6 productos). |
| Formulario | Guarda en la tabla `mensajes` (id, nombre, email, mensaje, fecha). | Guarda en el `localStorage` del navegador. Lo indica un aviso bajo el botón **Enviar**. |

Datos ficticios en cualquier caso:

- Nombre, dirección, teléfono, horario y redes del local son de ejemplo (`src/lib/cafeteria.ts`).
- Los enlaces de redes sociales apuntan a las portadas de cada red.
- Las fotos son de Unsplash (licencia libre) y se sirven desde su CDN. Si no cargan, se muestra una ilustración.

## Reiniciar los datos de ejemplo

- **Modo demostración:** abre la web añadiendo `?reset-demo` a la URL (por ejemplo `http://localhost:8080/?reset-demo`). Se borran los mensajes guardados en ese navegador.
- **Supabase:** ejecuta `supabase/seed.sql` en el SQL Editor. Borra todos los mensajes y deja la carta con los 6 productos de ejemplo.
- **Carta local:** edita `CARTA_LOCAL` en `src/lib/cafeteria.ts`.

## Despliegue

### GitHub Pages (automático)

El workflow `.github/workflows/deploy.yml` compila y publica la web en cada push a `main`.

1. El repositorio debe ser **público** (GitHub Pages en repositorios privados requiere un plan de pago).
2. **Settings → Pages → Build and deployment → Source:** `GitHub Actions`.
3. Opcional, para usar Supabase: **Settings → Secrets and variables → Actions → New repository secret**, y crea `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY`. Sin ellos la web se publica en modo demostración.
4. Haz push a `main` (o lanza el workflow desde **Actions → Desplegar en GitHub Pages → Run workflow**).

URL resultante: `https://<usuario>.github.io/<repositorio>/`.

### Otras opciones

Lovable, Netlify, Vercel o Cloudflare Pages: comando `npm run build`, carpeta `dist`. Detalles en [DESPLIEGUE.md](DESPLIEGUE.md).

## Estructura

```
src/
  components/     Cabecera, Hero, Nosotros, Carta, Contacto, Pie, Foto
  lib/            datos del local, tipos y acceso a datos (Supabase / demo)
  integrations/   cliente de Supabase
supabase/         migración de las tablas y script para reiniciar datos
.github/workflows Despliegue a GitHub Pages
```
