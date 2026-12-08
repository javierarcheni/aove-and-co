# Diseño anti-slop — AOVE & Co

Adaptación del gist `birep/bb865b2799d3f86d55fde62d7911afbb` a este proyecto Astro.

## 1. Dónde vive el sistema

Tokens en `src/styles/global.css` (`@theme`: `brand-50→800` lima, `ink-950/900/800/700` verde noche, `cream-50/100/300/500`). Fuentes: `Martel Sans` (sans + display). Patrones en `AGENTS.md §5`: hero 2 col, cards `rounded-3xl border-white/10 bg-ink-800 p-7`, pills `rounded-full border-brand-400/40`, CTA `bg-brand-400 text-ink-950`, línea superior `h-1 bg-gradient-to-r from-brand-400 via-brand-300 to-transparent`.

## 2. Los 8 smells aquí

1. **Eyebrows tácticos.** Sin `font-mono` ni `//` detectados — bien. Riesgo: proliferación de kickers `uppercase tracking` manuales por página (`HomePage`, `ProyectoPage`,…). Regla: ≤1 kicker por sección, formato único, sin numeración decorativa.
2. **Fuga de contexto.** Copy actual limpio y cercano ("El AOVE, más cerca"). Vigilar al generar guías (premios, variedades, controles): hablar de cata, cosecha y territorio — nunca de Astro, Blobs, Stripe o `pathFor()`. Los códigos de cookie (`YSC…`) solo donde son necesarios.
3. **Badges falsos.** No hay dots pulsantes — mantener. `ReservaWidget` sí tiene estado real (plazas en vivo): ahí el badge/contador está motivado y su animación comunica disponibilidad. Fuera de ahí, nada de `LIVE/SYNCED/VERIFIED`.
4. **Aurora.** Lima sobre verde noche es identidad, no monocultivo morado — bien. Pero `body` ya carga 3 radiales lima + lineal fijo: esa es la cuota de ambiente. No añadir más capas radiales por sección. `backdrop-blur-sm` solo en nav móvil y modales (funcional, correcto): no extenderlo a fondos de sección.
5. **Card-inception.** Patrón `rounded-3xl border-white/10 bg-ink-800 p-7` es el techo. No anidar cards ni montar grids rígidos de N idénticas; separar con espaciado y jerarquía tipográfica. Las guías con filtros (premios/variedades) son el punto de mayor riesgo: agrupar por criterio, no por contenedor.
6. **Emojis.** Cero en UI — mantener. Iconos: set actual consistente.
7. **Copy performativo.** Tono "cercano, divulgativo, en abierto" (AGENTS.md §6) ya es la referencia anti-humo. Lista negra: *elevate, supercharge, unleash, streamline, empower, unlock, seamless, intuitivo, cutting-edge*. El H1 confirma qué es y qué hacer; el párrafo no repite el CTA.
8. **Trampa "tasteful AI".** Este proyecto la evita por construcción (lima eléctrico + verde noche + Martel Sans no es el cliché avena/Bodoni/terracota). No importar ese cliché en landings nuevas: el editorial aquí lo dan la fotografía y el cartel, no el papel crema.

## 3. Movimiento

`scroll-behavior: smooth` + Alpine para reservas/filtros + `x-cloak`. Regla: 1 animación continua por elemento como máximo (el fondo fijo ya es ambiente suficiente); toda novedad declara qué estado comunica y respeta `prefers-reduced-motion` (hoy `global.css` no tiene bloque: añadirlo al crear la primera animación nueva).

## 4. Deuda / límites conocidos (no replicar)

- Orbes radiales: solo los 3 de `body`. Cero nuevos por sección.
- `backdrop-blur-sm`: solo `Navbar` móvil + `BaseLayout` modal + overlays de reserva. No usar en cards ni secciones.
- OG de Oli va! pendiente (usa default): al crearlo, fotografía/cartel real, sin auroras generadas.
