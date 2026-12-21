export const languages = {
  es: "Español",
  en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "es";

/**
 * Mapa de rutas por página. Es la única fuente de verdad para:
 * - el selector de idioma
 * - los hreflang de cada página
 * - los enlaces internos del footer
 *
 * Al añadir una página nueva, añade aquí su par de rutas y el resto funciona solo.
 */
export const routes = {
  home: { es: "/", en: "/en/" },
  aceiteValencia: {
    es: "/aceite-de-oliva-virgen-extra-valencia/",
    en: "/en/extra-virgin-olive-oil-valencia/"
  },
  oliva: { es: "/oli-va-market/", en: "/en/oli-va-market/" },
  encuentros: { es: "/encuentros/", en: "/en/encuentros/" },
  premios: { es: "/aceites-premiados/", en: "/en/award-winning-olive-oils/" },
  variedades: { es: "/variedades-de-aceituna/", en: "/en/olive-varieties/" },
  proyecto: { es: "/proyecto/", en: "/en/project/" },
  servicios: { es: "/servicios/", en: "/en/services/" },
  actividades: { es: "/actividades/", en: "/en/activities/" },
  contacto: { es: "/contacto/", en: "/en/contact/" },
  sourcing: {
    es: "/abastecimiento-aceite-oliva-espanol/",
    en: "/en/spanish-olive-oil-sourcing/"
  },
  historias: { es: "/publicaciones/", en: "/en/publications/" },
  quiz: {
    es: "/cuanto-sabes-de-aceite-de-oliva/",
    en: "/en/how-much-do-you-know-about-olive-oil/"
  },
  historiaCv: {
    es: "/publicaciones/mejores-aoves-comunitat-valenciana/",
    en: "/en/publications/best-valencian-olive-oils/"
  },
  historiaAndalucia: {
    es: "/publicaciones/mejores-aoves-andalucia/",
    en: "/en/publications/best-andalusian-olive-oils/"
  },
  historiaEspana: {
    es: "/publicaciones/mejores-aoves-espana/",
    en: "/en/publications/best-spanish-olive-oils/"
  },
  historiaCastillaLaMancha: {
    es: "/publicaciones/mejores-aoves-castilla-la-mancha/",
    en: "/en/publications/best-castilla-la-mancha-olive-oils/"
  },
  historiaPalmares: {
    es: "/publicaciones/lo-que-un-palmares-no-te-cuenta/",
    en: "/en/publications/what-an-awards-list-doesnt-tell-you/"
  },
  historiaEtiquetas: {
    es: "/publicaciones/etiquetas-aceite-oliva-sin-mitos/",
    en: "/en/publications/olive-oil-labels-without-myths/"
  },
  historiaControles: {
    es: "/publicaciones/controles-calidad-aceite-almazara/",
    en: "/en/publications/olive-oil-quality-controls-mill/"
  },
  historiaPorcentajes: {
    es: "/publicaciones/porcentajes-aceituna-rendimiento/",
    en: "/en/publications/olive-percentages-yield/"
  },
  historiaMaridaje: {
    es: "/publicaciones/maridaje-aceite-oliva-por-variedad/",
    en: "/en/publications/olive-oil-pairing-by-variety/"
  },
  historiaPanel: {
    es: "/publicaciones/panel-de-cata-aceite-oliva/",
    en: "/en/publications/olive-oil-tasting-panel/"
  },
  historiaPiel: {
    es: "/publicaciones/aceite-de-oliva-y-piel/",
    en: "/en/publications/olive-oil-and-skin/"
  },
  historiaAndalusi: {
    es: "/publicaciones/aceite-andalusi-palabras-regadio-y-luz/",
    en: "/en/publications/andalusi-olive-oil-words-irrigation-and-light/"
  },
  historiaDops: {
    es: "/publicaciones/denominaciones-origen-aceite-oliva-espana/",
    en: "/en/publications/spanish-olive-oil-pdo-pgi-guide/"
  },
  proveedores: {
    es: "/proveedores-aove/",
    en: "/en/evoo-suppliers/"
  },
  historiaEsmorzar: {
    es: "/publicaciones/esmorzar-valenciano-con-aove/",
    en: "/en/publications/valencian-mid-morning-feast-evoo/"
  },
  historiaSalud: {
    es: "/publicaciones/aceite-oliva-y-salud/",
    en: "/en/publications/olive-oil-and-health/"
  },
  historiaFrito: {
    es: "/publicaciones/freir-con-aove-sin-miedo/",
    en: "/en/publications/frying-with-evoo-no-fear/"
  },
  historiaRoma: {
    es: "/publicaciones/que-aceite-consumian-los-romanos/",
    en: "/en/publications/what-oil-did-romans-consume/"
  },
  historiaMaquina: {
    es: "/publicaciones/por-que-tu-almazara-habla-italiano/",
    en: "/en/publications/why-your-mill-speaks-italian/"
  },
  historiaMundo: {
    es: "/publicaciones/aceite-espanol-en-el-mundo/",
    en: "/en/publications/spanish-oil-in-the-world/"
  },
  historiaPrecio: {
    es: "/publicaciones/precio-aove-8-euros-30-euros/",
    en: "/en/publications/why-evoo-prices-differ/"
  },
  historiaSuperintensivo: {
    es: "/publicaciones/olivar-superintensivo-y-variedades/",
    en: "/en/publications/super-high-density-olive-farming-varieties/"
  },
  historiaFisica: {
    es: "/publicaciones/fisica-del-aove/",
    en: "/en/publications/the-physics-of-olive-oil/"
  },
  historiaGenealogia: {
    es: "/publicaciones/arbol-genealogico-olivo/",
    en: "/en/publications/olive-family-tree/"
  },
  historiaEconomia: {
    es: "/publicaciones/economia-sector-aceite-de-oliva/",
    en: "/en/publications/olive-oil-sector-economy/"
  },
  historiaFraude: {
    es: "/publicaciones/fraude-del-aove/",
    en: "/en/publications/olive-oil-fraud/"
  },
  marcasBlancas: {
    es: "/marcas-blancas/",
    en: "/en/private-label-olive-oil-map/"
  },
  legal: { es: "/aviso-legal/", en: "/en/legal-notice/" },
  privacy: { es: "/privacidad/", en: "/en/privacy/" },
  cookies: { es: "/cookies/", en: "/en/cookies/" },
  thanks: { es: "/gracias/", en: "/en/thank-you/" },
  subConfirmada: { es: "/suscripcion-confirmada/", en: "/en/subscription-confirmed/" },
  subFallida: { es: "/suscripcion-fallida/", en: "/en/subscription-failed/" },
} as const;

export type PageId = keyof typeof routes;

/** Normaliza cualquier ruta a la forma `/algo/` (siempre con barra final). */
export function normalizePath(pathname: string): string {
  if (!pathname) return "/";
  const withLeading = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

/** Deduce el idioma a partir de la URL actual. */
export function getLangFromUrl(url: URL | string): Lang {
  const pathname = typeof url === "string" ? url : url.pathname;
  const path = normalizePath(pathname);

  return path === "/en/" || path.startsWith("/en/") ? "en" : "es";
}

/** Devuelve la ruta de una página en un idioma concreto. */
export function pathFor(page: PageId, lang: Lang): string {
  return routes[page][lang];
}

/** Devuelve el id de página a partir de su ruta, o null si no está mapeada. */
export function getPageFromPath(pathname: string): PageId | null {
  const path = normalizePath(pathname);

  for (const [id, paths] of Object.entries(routes)) {
    if (paths.es === path || paths.en === path) return id as PageId;
  }

  return null;
}

/** Ruta equivalente de la página actual en el otro idioma. */
export function alternatePath(pathname: string, lang: Lang): string {
  const page = getPageFromPath(pathname);

  if (page) return pathFor(page, lang);

  // Fallback para páginas aún no mapeadas: intercambia el prefijo /en.
  const path = normalizePath(pathname);

  return lang === "en" ? `/en${path}` : path.replace(/^\/en\//, "/");
}

/** Ruta canónica absoluta (con dominio) para una ruta dada. */
export function absoluteUrl(site: URL | undefined, path: string): string {
  const origin = site ? site.origin : "https://aoveyco.com";

  return `${origin}${normalizePath(path)}`;
}
