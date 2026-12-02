import Stripe from "stripe";
import { loadEvento, saveEvento, ocupadasDe, json } from "./_store.mjs";

const emailOk = (v) => /.+@.+\..+/.test(String(v || ""));

// POST /.netlify/functions/encuentros-reservar
// body: { slug, nombre, email, plazas, asistentes: [nombres], capacidad, tipo, stripeLink }
export default async (req) => {
  if (req.method !== "POST") return json(405, { error: "method" });
  let body;
  try {
    body = await req.json();
  } catch {
    return json(400, { error: "json inválido" });
  }

  const { slug, nombre, email, asistentes = [], capacidad, tipo = "gratuita", stripeLink = "" } = body;
  let plazas = Number(body.plazas || 1);
  if (!slug || !nombre || String(nombre).trim().length < 2) return json(400, { error: "nombre requerido" });
  if (!emailOk(email)) return json(400, { error: "email inválido" });
  if (!Number.isFinite(plazas)) plazas = 1;
  plazas = Math.min(6, Math.max(1, Math.floor(plazas)));

  const nombres = [String(nombre).trim(), ...asistentes.map((a) => String(a || "").trim()).filter(Boolean)].slice(0, plazas);
  while (nombres.length < plazas) nombres.push(`Acompañante ${nombres.length + 1}`);

  let evento = await loadEvento(slug);
  if (!evento) {
    const cap = Number(capacidad) || plazas;
    evento = { slug, capacidad: Math.min(200, Math.max(1, cap)), reservas: [] };
  }
  const ocupadas = ocupadasDe(evento);
  const disponibles = evento.capacidad - ocupadas;
  if (plazas > disponibles) return json(409, { error: "sin plazas", ocupadas, disponibles });

  const reservaId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const esPago = tipo === "pago";
  const reserva = {
    id: reservaId,
    slug,
    nombre: String(nombre).trim(),
    email: String(email).trim().toLowerCase(),
    plazas,
    asistentes: nombres,
    estado: esPago ? "pendiente_pago" : "confirmada",
    createdAt: new Date().toISOString(),
  };
  evento.reservas.push(reserva);
  await saveEvento(slug, evento);

  // Pago con Stripe Checkout (si hay clave). Si no, se usa Payment Link manual.
  if (esPago && process.env.STRIPE_SECRET_KEY) {
    try {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      const site = process.env.SITE_URL || "https://aoveyco.com";
      const precio = Number(body.precioCentimos || 2000);
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        currency: (body.moneda || "eur").toLowerCase(),
        line_items: [
          {
            quantity: plazas,
            price_data: {
              currency: (body.moneda || "eur").toLowerCase(),
              unit_amount: precio,
              product_data: { name: `Aove y Compañía · ${slug}` },
            },
          },
        ],
        customer_email: reserva.email,
        client_reference_id: reservaId,
        metadata: { slug, reservaId },
        success_url: `${site}/encuentros/${slug}/?pagado=1&reserva=${reservaId}`,
        cancel_url: `${site}/encuentros/${slug}/?cancelado=1`,
      });
      return json(200, { ok: true, reservaId, estado: reserva.estado, checkoutUrl: session.url, disponibles: disponibles - plazas });
    } catch (e) {
      console.error(e);
      return json(500, { error: "stripe error", reservaId });
    }
  }

  if (esPago && stripeLink) {
    const sep = stripeLink.includes("?") ? "&" : "?";
    return json(200, {
      ok: true,
      reservaId,
      estado: reserva.estado,
      checkoutUrl: `${stripeLink}${sep}client_reference_id=${reservaId}`,
      disponibles: disponibles - plazas,
    });
  }

  return json(200, { ok: true, reservaId, estado: reserva.estado, disponibles: disponibles - plazas });
};
