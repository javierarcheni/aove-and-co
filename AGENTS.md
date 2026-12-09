# AGENTS.md — AOVE & Co (aoveyco.com)

Fichero maestro de referencia para agentes. Proyecto largo: leer esto antes de tocar código.

## 1. Qué es

Web estática (Astro) de **AOVE & Co — AOVE y Compañía** (`El AOVE, más cerca.`).
Javier Archeni, Valencia. Sin carrito general. Convierte a contacto, lista de espera y reserva de encuentros.

Secciones vivas:
- `/` Home hub: hero + qué es + qué hacemos + para quién + actividades + contenidos + contacto.
- `/proyecto/` — propósito, modelo, cómo trabaja y quién está detrás.
- `/servicios/` — oferta comercial: promoción, desarrollo, eventos, contenidos y nuevos canales.
- `/actividades/` — hub de Encuentros + Oli va! + actividades por encargo.
- `/contacto/` — formulario segmentado por perfil.
- `/encuentros/` — **Aove y Compañía · Encuentros mensuales para amantes del AOVE en Valencia** (hub + fichas por edición con reserva gratis/pago).
- `/oli-va-market/` — **Oli va! Market de AOVE · Valencia 2027** (hub de proyecto + evento futuro, con cartel y relato).
- `/aceites-premiados/` — guía de premios 2025/26 con buscador y filtros.
- `/variedades-de-aceituna/` — guía de las 24 variedades principales para AOVE.
- `/historias/` — hub de contenidos (historias territoriales, historia de datos y guías).

## 2. Stack

- Astro 7 (output `static`), Alpine.js (`@astrojs/alpinejs`), Tailwind v4 (`@tailwindcss/vite`), sitemap.
- Deploy Netlify: build `npm run build`, publish `dist`, functions en `netlify/functions`.
- Forms: Netlify Forms (`data-netlify="true"`). Reserva real vía Functions + Blobs + Stripe (no solo Forms).
- Deps clave: `astro`, `alpinejs`, `@netlify/blobs`, `stripe`.

Comandos:
```sh
npm install
npm run build   # verifica siempre al final
```

## 3. Estructura

```
src/assets/hero/javier-archeni-aoveyco.jpg
src/assets/oli-va-aoveyco-cartel.jpg   # cartel vertical Oli va! (900x1273)
src/assets/encuentros-aoveyco.jpg       # cartel vertical encuentros (888x1067)
src/assets/logos/logo-aove-y-co.svg
src/components/HomePage.astro          # home ES/EN: hero, qué es, servicios, para quién, actividades, contenidos y contacto
src/components/ProyectoPage.astro      # proyecto: propósito, niveles, método, fundador y manifiesto
src/components/ServiciosPage.astro     # servicios: líneas, públicos, proceso, modelo y FAQ
src/components/ActividadesPage.astro   # actividades: Encuentros, Oli va! y actividades por encargo
src/components/ContactoPage.astro      # contacto: formulario con perfil + qué pasa después
src/components/Navbar.astro            # logo izquierda, menú derecha (Proyecto/Servicios/Actividades/Contenidos + Hablemos)
src/components/Footer.astro            # grupos: proyecto, actividades, contenidos + legal
src/components/HistoriasPage.astro     # hub de contenidos: historias, guías y CTA comercial
src/components/PremiosPage.astro       # guía de premios
src/components/VariedadesPage.astro    # guía de variedades
src/components/PalmaresPage.astro      # historia de datos de premios
src/data/marketing-copy.ts             # copia ES/EN de home, proyecto, servicios, actividades y contacto
src/data/palmares-copy.ts + palmares-datos.ts # historia de datos
src/components/OliVaPage.astro         # hub Oli va! (hero con cartel + relato + pilares + evento + form `oliva`)
src/components/EncuentrosPage.astro    # hub encuentros (cómo son + próxima/pasadas + form `encuentros`)
src/components/ReservaWidget.astro     # widget Alpine por ficha: plazas en vivo + reserva nominal gratis/pago
src/data/encuentros.ts                 # ÚNICA fuente de ediciones (array, hoy vacío)
src/i18n/config.ts                     # ÚNICA fuente de rutas (routes). pathFor/getLangFromUrl/alternatePath
src/i18n/ui.ts                         # strings ES/EN. `es` manda: `en` debe tener las mismas keys
src/layouts/BaseLayout.astro           # SEO, hreflang, OG, JSON-LD, WhatsApp flotante
src/pages/*.astro + src/pages/en/*.astro
src/pages/encuentros/[slug].astro + src/pages/en/encuentros/[slug].astro
netlify/functions/_store.mjs + encuentros-disponibilidad/reservar/lista.mjs + stripe-webhook.mjs
```

## 4. i18n (obligatorio)

- `src/i18n/config.ts > routes`: añadir aquí cada página nueva (`id: {es, en}`). Todo lo demás (hreflang, canonical, nav, sitemap) tira de `pathFor()`.
- Convención actual: marca propia conserva slug (`oliva: /oli-va-market/ + /en/oli-va-market/`, `encuentros: /encuentros/ + /en/encuentros/`). Solo legales traducen slug.
- `src/i18n/ui.ts`: `es` es referencia. **Toda key nueva va primero en `es` y luego idéntica en `en`.** Build no falla si falta, pero rompe paridad.
- `getLangFromUrl(ruta)`: `/en/*` → en, resto → es. `alternatePath()` ya gestiona el cambio de idioma (con fallback `/en` prefix para slugs dinámicos).
- OG/hreflang/canónica salen de `BaseLayout(ruta)`. Pasar siempre `ruta={pathFor(...)}` o `${base}${slug}/`.

## 5. Diseño

- Colores logo: lima `#ADDD10` (acentos/CTA → `brand-400`), verde noche `#182311` (fondo → `ink-900/950`), crema `#F3F0E9` (texto → `cream-*`). Ver `src/styles/global.css`.
- Fuentes: `Martel Sans` (`.font-display` y texto). No cambiar sin motivo.
- Patrones: hero 2 col (texto + imagen `aspect-[3/4] rotate-1 rounded-3xl border`), cards `rounded-3xl border-white/10 bg-ink-800 p-7`, pills `rounded-full border-brand-400/40`, CTA primario `bg-brand-400 text-ink-950`. Header global con línea superior degradada lima (`h-1 bg-gradient-to-r from-brand-400 via-brand-300 to-transparent`).
- Kicker único: clase `.kicker` en `src/styles/global.css` (11px, `0.18em`, brand-400). No repetir `text-xs font-bold tracking-[0.2em] uppercase` inline; variante atenuada: `.kicker-muted`.
- Movimiento: sin dots pulsantes en badges estáticos (solo estado real). `prefers-reduced-motion` ya está en `global.css`.
- Imágenes: `astro:assets Image` con `widths + sizes`. Hero `loading="eager"`, resto `lazy`. Cartel ya genera WebP (59–140kB).
- Alpine en contenedor, **NO en `<form>`** (Netlify reescribe el form y rompe `x-data`). Ver `HomePage`/`OliVaPage`/`EncuentrosPage`.

## 6. Marca y textos (no romper)

- Evento market: siempre **`Oli va!`** (O mayúscula, va minúscula, con `!`). Nunca `OLI VA`, `Oli va`, `Oliva`. Incluye EN.
- Encuentros: titular oficial **`Aove y Compañía — Encuentros mensuales para amantes del AOVE en Valencia`**. URL base `/encuentros/`.
- Tono: cercano, divulgativo, en abierto. Sin lujo inaccesible ni folclore.
- Alt cartel: key `oliva.posterAlt` (ES/EN).

## 7. Encuentros + reservas (núcleo funcional)

Modelo `src/data/encuentros.ts`:
```ts
tipo: "gratuita" | "pago"   // decide por edición si se cobra
plazas: number               // capacidad total (disponibles = capacidad - ocupadas en vivo)
precio / precioCentimos / moneda (eur) + stripeLink?: string
programa: [{hora, titulo:{es,en}, descripcion?}] · aceites: string[]
estado: "abierta"|"llena"|"pasada"|"tbd"
```
Hoy `encuentros = []` (sin ediciones publicadas). Para la 001, duplicar el ejemplo comentado del fichero.

Hub (`EncuentrosPage`): filtra `abiertas+llena+tbd` como próxima, `pasada` aparte. Si vacío → muestra `emptyTitle/emptyText` + form `encuentros`. No inventar ediciones.

Ficha (`[slug].astro` ES/EN, `getStaticPaths` desde el array): fecha/lugar/precio + aceites + programa + `<ReservaWidget>`.

Widget (`ReservaWidget.astro`, Alpine):
- GET `/.netlify/functions/encuentros-disponibilidad?slug=` → pinta `disponibles de capacidad`. Fallback local si falla.
- Plazas 1–6 (limitado a disponibles). Titular + `acomp[i]` por acompañante. Reserva **nominal** (un nombre por plaza).
- POST `/.netlify/functions/encuentros-reservar` `{slug,nombre,email,plazas,asistentes,capacidad,tipo,stripeLink,precioCentimos,moneda}`.
  - `gratuita` → `confirmada` directo.
  - `pago` + `STRIPE_SECRET_KEY` → crea Checkout Session y devuelve `checkoutUrl` (redirect). Sin clave pero con `stripeLink` → redirige al Payment Link con `?client_reference_id=`.
  - Sin plazas → 409 `sin plazas`.

Backend `netlify/functions/`:
- `_store.mjs` (Blobs `reservas-aoveyco`, clave `encuentro-${slug}` `{capacidad, reservas[]}`, fallback Map en local). `ocupadas = confirmada + pendiente_pago`.
- `encuentros-disponibilidad.mjs` GET, `encuentros-reservar.mjs` POST (fija capacidad en primer guardado, anti-overbooking), `encuentros-lista.mjs` GET `?slug&token=ADMIN_TOKEN` (lista nominal para puerta), `stripe-webhook.mjs` POST (Checkout `completed` → `pendiente_pago` a `confirmada`; con Payment Links requiere conciliar o marcar manual con token).
- Env Netlify: `ADMIN_TOKEN` (obligatorio para lista), `SITE_URL=https://aoveyco.com`, solo cobro Checkout: `STRIPE_SECRET_KEY` + `STRIPE_WEBHOOK_SECRET` (webhook → `/​.netlify/functions/stripe-webhook`).

## 8. Formularios Netlify (nombres fijos)

- `contacto` (en `/contacto/`, con `perfil` obligatorio: productor/marca/tienda/hostelería/entidad/prensa/otro + placeholder propio). El formulario de la home se sustituyó por un CTA a esta página. `oliva` (Oli va!, con `perfil` obligatorio: productor/tienda/horeca/visitante/espacio/prensa/otro + placeholder propio), `encuentros` (hub, solo interés: nombre+email+mensaje opcional, botón “Avísame”). La reserva con plazas es por ficha de edición vía `ReservaWidget` (nominal) cuando haya ediciones publicadas. Honeypot `bot-field`, `action={thanksPath}`, destino `/gracias/` (excluido de sitemap). No renombrar sin avisar: rompe histórico en Netlify.

## 9. SEO / legal

- `BaseLayout`: `title/description/ruta/imagen/tipo/noindex`. Sitemap excluye `/(gracias|thank-you)/`. OG default `/og-aove-co.jpg` (pendiente: OG propio de Oli va! con el cartel).
- Footer: grupos Proyecto (Proyecto/Servicios/Contacto), Actividades (Encuentros/Oli va!) y Contenidos (Historias/Guía de premios/Variedades) + legal. Navbar: logo pide `homePath`; menú principal `proyectoPath + serviciosPath + actividadesPath + historiasPath + contactoPath`.
- Analítica: Umami autoalojado (`umami.javierarcheni.com`, sin cookies) en `BaseLayout` + `window.aovTrack` y `data-track` en CTAs. Sin banner de consentimiento (medición exenta); declarado en `/cookies/` y `/privacidad/` (ES+EN), respeta Do Not Track.

## 10. Recetas

- Nueva página: 1) `routes` en config, 2) keys `meta.*` en ui ES+EN, 3) `src/pages/x.astro + src/pages/en/x.astro`, 4) enlace en Navbar/Footer si toca, 5) `npm run build`.
- Nueva edición: añadir objeto en `encuentros.ts` → build genera hub + ficha ES/EN solas.
- Pasar gratis→pago: `tipo:"pago" + precioCentimos + stripeLink` (ligero) o `STRIPE_SECRET_KEY` (Checkout). Probar primero con Payment Link de 1€.
- Nueva imagen: `src/assets/...` + `Image widths/sizes` + alt en `ui.ts`, nunca hotlink.
- Nuevo string: añadir en `es` y replicar en `en` con el mismo nombre.

## 11. No hacer

- No hardcodear URLs (`/oli-va-market/`, `/encuentros/...`): usar `pathFor()`.
- No crear `OLI VA` en mayúsculas ni renombrar forms sin motivo.
- No poner `x-data` en `<form>`.
- No publicar ediciones de prueba: con array vacío el hub ya muestra estado “preparando” y `getStaticPaths` genera 0 fichas.
- No montar backend propio/Laravel para 15 plazas: Blobs + Functions + Stripe cubren. Laravel solo si >50–100 tickets/mes o CRM propio.

## 12. Incidencias conocidas (red, no código)

- Si `aoveyco.com` da timeout solo desde España (sin página de error de Cloudflare) y el build es correcto: sospechar **bloqueo de LaLiga a IPs de Cloudflare** (`188.114.96.5` / `188.114.97.5`, plan gratuito). Ocurre en ventanas de partidos (fines de semana, martes/miércoles europeos). Comprobar desde otra red (móvil vs wifi, WARP) o vía proxy externo (p. ej. `r.jina.ai/https://aoveyco.com/`). El deploy de Netlify sigue sirviendo bien fuera del bloqueo.
- Fix duradero si se repite: pasar el DNS en Cloudflare a solo-DNS (nube gris) apuntando directo a Netlify (apex `75.2.60.5` + `www` CNAME al sitio), y que Netlify gestione TLS. Solo entonces tocar DNS; nunca “arreglar” código por este síntoma.

## 13. Diseño anti-slop (obligatorio en UI)

Regla madre (gist `birep/LLM_UI_SMELLS`): **si una decisión visual solo existe para anunciar que sabías hacerla, bórrala.** Guía completa mapeada a este repo: `docs/design-anti-slop.md` (leer antes de tocar `src/components/**`, `src/pages/**` o `src/styles/global.css`).

1. Paleta cerrada: lima `brand-*`, verde noche `ink-*`, crema `cream-*` + neutros. Prohibido `indigo/violet/purple/sky` y auroras moradas.
2. Ambiente: los 3 radiales de `body` son la cuota. Cero capas radiales nuevas por sección.
3. `backdrop-blur-sm` solo funcional (nav móvil, modales, overlays de reserva).
4. ≤1 kicker por sección, sin `//` ni `font-mono` táctico ni numeración decorativa.
5. Badges/contadores solo con estado real (p. ej. plazas en vivo de `ReservaWidget`); sin pulso en estáticos, sin `LIVE/VERIFIED`.
6. Copy de tarea (cata, cosecha, territorio), nunca del stack. Lista negra: *elevate, supercharge, unleash, streamline, empower, unlock, seamless, intuitivo, cutting-edge*.
7. Cards `rounded-3xl border-white/10 bg-ink-800 p-7` = techo; nada de card-inception. Cero emojis.
8. Movimiento motivado, ≤1 continuo por elemento; al crear la primera animación nueva, añadir bloque `prefers-reduced-motion` en `global.css`.
9. Excepciones con `<!-- motiva: … -->` en el `.astro`.

Checklist pre-ship: motivación · kickers · badges · fuga · copy · contenedores · iconos · paleta · motion · `npm run build`.
