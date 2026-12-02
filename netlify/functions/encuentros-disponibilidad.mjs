import { loadEvento, ocupadasDe, json } from "./_store.mjs";

// GET /.netlify/functions/encuentros-disponibilidad?slug=001-...
export default async (req) => {
  const url = new URL(req.url);
  const slug = url.searchParams.get("slug");
  if (!slug) return json(400, { error: "falta slug" });

  const evento = await loadEvento(slug);
  const capacidad = evento?.capacidad ?? null;
  const ocupadas = ocupadasDe(evento);
  return json(200, {
    slug,
    capacidad,
    ocupadas,
    disponibles: capacidad == null ? null : Math.max(0, capacidad - ocupadas),
  });
};
