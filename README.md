# Caudal — Demo Inkbrand #2

> DEMO de outreach para San Rafael, Mendoza. Marca FICTICIA. Datos mock. Sin backend real.
> Desarrollado por [Inkbrand](https://inkbrand.com.ar) como plantilla para operadores de excursiones / turismo aventura.

## Descripción

Sitio web de demostración para **Caudal**, operador ficticio de excursiones en el Cañón del Atuel.
Funcionalidades demo: catálogo de excursiones, galería con filtros, booking flow mock (sin backend), mapa OpenStreetMap, sección de experiencia/seguridad.

Marca completamente inventada — no tiene relación con el proyecto real "Atuel Travel" (repo separado).

## Stack

- **Frontend**: Vite 8 + React 19 + TypeScript
- **Estilos**: Tailwind CSS v4 (via `@tailwindcss/vite`) + tokens CSS custom (inkbrand-tokens.css)
- **Animación**: GSAP 3 + ScrollTrigger + Lenis (smooth scroll)
- **Iconos**: Lucide React
- **Imágenes**: WebP (procesado con Sharp), free-comercial Unsplash
- **Tipografía**: Space Grotesk + Manrope (self-hosted, sin Google Fonts CDN)
- **Testing**: Vitest + Testing Library
- **Deploy**: Vercel

## Setup local

```bash
# 1. Clonar
git clone <repo-url>
cd demo-excursiones-atuel

# 2. Instalar dependencias
npm install

# 3. Variables de entorno (opcionales — no hay backend)
cp .env.example .env

# 4. Iniciar dev server
npm run dev
# → http://localhost:5173
```

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Dev server en http://localhost:5173 |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Preview del build de producción |
| `npm run lint` | ESLint sobre `src/` |
| `npm run typecheck` | TypeScript check sin emit |
| `npm test` | Vitest (run once) |
| `npm run test:watch` | Vitest en modo watch |
| `npm run format` | Prettier sobre `src/` |

## Estructura

```
src/
  components/
    layout/       Navbar, MobileMenu, Footer, Section
    sections/     Hero, Excursions, Gallery, Experience, MapSection, Booking
    excursions/   ExcursionCard
    gallery/      GalleryFilter
    booking/      BookingForm
    ui/           EmptyState, Spinner
  data/           excursions.ts, gallery.ts (datos mock)
  hooks/          useBooking.ts
  lib/            gsap.ts, bookingValidation.ts
  pages/          Home.tsx
  providers/      SmoothScrollProvider.tsx
  styles/         inkbrand-tokens.css
  types/          index.ts
  __tests__/      data.test.ts, bookingValidation.test.ts
public/
  assets/         Imágenes WebP (hero, excursiones, galería)
  fonts/          Space Grotesk + Manrope (.woff2, self-hosted)
  llms.txt        Visibilidad en AI search (ChatGPT, Perplexity, Claude)
  robots.txt      + AI crawlers (GPTBot, ClaudeBot, PerplexityBot)
  sitemap.xml
  manifest.json
```

## Notas de demo

- Datos ficticios: todos los precios, excursiones y datos de contacto son inventados
- Booking flow: simula delay de red (~1.2s) pero no envía ningún dato real
- Mapa: OpenStreetMap embed — sin API key, sin costo
- Imágenes: descargadas de Unsplash (licencia free-comercial, sin atribución requerida)
- Nombre "Caudal": ficticio, distinto del proyecto real "Atuel Travel"

## Licencia / uso

Este código es propiedad de Inkbrand y fue creado como herramienta de outreach.
No reutilizar el nombre "Caudal" ni las imágenes específicas sin verificar licencias.
