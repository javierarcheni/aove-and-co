import Stripe from "stripe";
import { loadEvento, saveEvento, json } from "./_store.mjs";

// POST /.netlify/functions/stripe-webhook (Stripe -> aquí)
// Marca pendiente_pago -> confirmada al cobrarse el Checkout.
export default async (req) => {
  if (req.method !== "POST") return json(405, { error: "method" });
  const sig = req.headers.get("stripe-signature");
  const raw = await req.text();

  if (process.env.STRIPE_SECRET_KEY && process.env.STRIPE_WEBHOOK_SECRET && sig) {
    try {
      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      const event = stripe.webhooks.constructEvent(raw, sig, process.env.STRIPE_WEBHOOK_SECRET);
      if (event.type === "checkout.session.completed") {
        const s = event.data.object;
        const slug = s.metadata?.slug;
        const reservaId = s.metadata?.reservaId || s.client_reference_id;
        if (slug && reservaId) {
          const evento = await loadEvento(slug);
          const r = evento?.reservas?.find((x) => x.id === reservaId);
          if (r) {
            r.estado = "confirmada";
            r.stripeSession = s.id;
            await saveEvento(slug, evento);
          }
        }
      }
      return json(200, { received: true });
    } catch (e) {
      console.error(e);
      return json(400, { error: "firma inválida" });
    }
  }

  // Sin secreto configurado: aceptar marca manual (solo para Payment Links + conciliación).
  try {
    const body = JSON.parse(raw);
    if (body.slug && body.reservaId && body.token === process.env.ADMIN_TOKEN) {
      const evento = await loadEvento(body.slug);
      const r = evento?.reservas?.find((x) => x.id === body.reservaId);
      if (r) {
        r.estado = "confirmada";
        await saveEvento(body.slug, evento);
        return json(200, { ok: true });
      }
    }
  } catch {}
  return json(200, { received: true });
};
