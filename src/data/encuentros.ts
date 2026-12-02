export type EncuentroEstado = "abierta" | "llena" | "pasada" | "tbd";
export type EncuentroTipo = "gratuita" | "pago";

export interface EncuentroProgramaItem {
  hora: string;
  titulo: { es: string; en: string };
  descripcion?: { es: string; en: string };
}

export interface Encuentro {
  id: string;
  slug: string;
  edicion: string;
  estado: EncuentroEstado;
  /** gratuita = solo reserva nominal. pago = reserva + Stripe. */
  tipo: EncuentroTipo;
  fecha: string;
  fechaCorta: { es: string; en: string };
  lugar: { es: string; en: string };
  direccion?: string;
  tema: { es: string; en: string };
  resumen: { es: string; en: string };
  programa: EncuentroProgramaItem[];
  aceites: string[];
  /** Capacidad total. Las disponibles se calculan en vivo vía API. */
  plazas: number;
  precio: string;
  /** Céntimos para Stripe. 0 si gratuita. Ej. 2000 = 20€. */
  precioCentimos: number;
  moneda: string;
  /** Payment Link de Stripe (opcional, alternativo ligero a Checkout). */
  stripeLink?: string;
}

/**
 * Ediciones de Aove y Compañía.
 * De momento sin ediciones publicadas.
 * Para crear la primera: añade un objeto aquí con
 * id/slug/fecha/lugar y estado "abierta".
 * El hub y las fichas se generan solos.
 *
 * Ejemplo (pago con Stripe):
 * {
 *   id: "001",
 *   slug: "001-descubierta-ciega",
 *   edicion: "001",
 *   estado: "abierta",
 *   tipo: "pago",
 *   fecha: "2027-01-15T19:30:00+01:00",
 *   fechaCorta: { es: "Jue 15 ene · 19:30", en: "Thu Jan 15 · 7:30pm" },
 *   lugar: { es: "Bodega en Ruzafa", en: "Wine shop in Ruzafa" },
 *   direccion: "C/ Cádiz 45, Valencia",
 *   tema: { es: "...", en: "..." },
 *   resumen: { es: "...", en: "..." },
 *   programa: [
 *     { hora: "19:30", titulo: { es: "Bienvenida", en: "Welcome" } },
 *     { hora: "20:00", titulo: { es: "Cata ciega", en: "Blind tasting" } },
 *   ],
 *   aceites: ["..."],
 *   plazas: 15,
 *   precio: "20€",
 *   precioCentimos: 2000,
 *   moneda: "eur",
 *   stripeLink: "https://pay.stripe.com/...",
 * },
 *
 * Si tipo es "gratuita", precioCentimos va a 0 y no se pide pago.
 */
export const encuentros: Encuentro[] = [];

export function getEncuentro(lang: "es" | "en", slug: string) {
  return encuentros.find((e) => e.slug === slug) ?? null;
}

export function localized(e: Encuentro, lang: "es" | "en", key: "lugar" | "tema" | "resumen" | "fechaCorta") {
  return e[key][lang];
}
