import { loadEvento, json } from "./_store.mjs";

// GET /.netlify/functions/encuentros-lista?slug=XXX&token=ADMIN_TOKEN
// Devuelve la lista nominal para gestionar puerta y lista de espera.
export default async (req) => {
  const url = new URL(req.url);
  const slug = url.searchParams.get("slug");
  const token = url.searchParams.get("token");
  if (!slug) return json(400, { error: "falta slug" });
  if (!process.env.ADMIN_TOKEN || token !== process.env.ADMIN_TOKEN) {
    return json(401, { error: "no autorizado" });
  }
  const evento = await loadEvento(slug);
  return json(200, { slug, capacidad: evento?.capacidad ?? null, reservas: evento?.reservas ?? [] });
};
