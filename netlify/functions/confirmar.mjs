import { senderFrom } from "./_mailjet.mjs";
import { WELCOME_HTML, ADMIN_HTML, pick, render } from "./email-templates.mjs";

// GET /.netlify/functions/confirmar?token=..&email=..&lang=..
// Réplica del confirm.ts de tipicolis: verifica el token, marca el contacto
// como confirmado, lo añade a la lista y redirige a la página de resultado.
export default async (req) => {
  const url = new URL(req.url);
  const token = url.searchParams.get("token");
  const email = url.searchParams.get("email");
  const locale = url.searchParams.get("lang") === "en" ? "en" : "es";

  const okPath = locale === "en" ? "/en/subscription-confirmed/" : "/suscripcion-confirmada/";
  const failPath = locale === "en" ? "/en/subscription-failed/" : "/suscripcion-fallida/";
  const redirect = (path) => new Response(null, { status: 302, headers: { Location: path } });

  if (!token || !email) return redirect(failPath);

  try {
    const apiKey = process.env.MAILJET_API_KEY;
    const apiSecret = process.env.MAILJET_SECRET_KEY;
    const mailjetListId = process.env.MAILJET_LISTID;
    if (!apiKey || !apiSecret || !mailjetListId) throw new Error("Newsletter no configurado");
    const authHeader = `Basic ${Buffer.from(`${apiKey}:${apiSecret}`).toString("base64")}`;

    // 1. Leer las propiedades del contacto y comparar el token
    const getRes = await fetch(
      `https://api.mailjet.com/v3/REST/contactdata/${encodeURIComponent(email)}`,
      { headers: { Authorization: authHeader } }
    );
    if (!getRes.ok) throw new Error("Contacto no encontrado");
    const contactData = await getRes.json();
    const props = contactData.Data?.[0]?.Data ?? [];
    const stored = props.find((p) => String(p.Name).toLowerCase() === "confirmation_token")?.Value;
    if (!stored || stored !== token) throw new Error("Token no válido");

    // 2. Marcar como confirmado (y limpiar el token)
    await fetch(`https://api.mailjet.com/v3/REST/contact/${encodeURIComponent(email)}`, {
      method: "PUT",
      headers: { Authorization: authHeader, "Content-Type": "application/json" },
      body: JSON.stringify({ Properties: { is_confirmed: true, confirmation_token: "" } }),
    });

    // 3. Añadir a la lista de marketing
    await fetch(`https://api.mailjet.com/v3/REST/contactslist/${mailjetListId}/managecontact`, {
      method: "POST",
      headers: { Authorization: authHeader, "Content-Type": "application/json" },
      body: JSON.stringify({ Action: "addforce", Email: email }),
    });

    // 4. Bienvenida al usuario + aviso al admin (HTML en línea, sin plantillas)
    const sender = senderFrom();
    const messages = [];
    messages.push({
      From: sender,
      To: [{ Email: email }],
      Subject: locale === "en" ? "Welcome to AOVE & Co!" : "¡Bienvenido/a a AOVE & Co!",
      HTMLPart: render(pick(WELCOME_HTML, locale), { email }),
    });
    if (process.env.ADMIN_EMAIL) {
      messages.push({
        From: sender,
        To: [{ Email: process.env.ADMIN_EMAIL }],
        Subject: "Nuevo suscriptor en AOVE & Co",
        HTMLPart: render(ADMIN_HTML, { new_subscriber_email: email }),
      });
    }
    if (messages.length) {
      try {
        const sendResponse = await fetch("https://api.mailjet.com/v3.1/send", {
          method: "POST",
          headers: { Authorization: authHeader, "Content-Type": "application/json" },
          body: JSON.stringify({ Messages: messages }),
        });
        if (!sendResponse.ok) {
          const body = await sendResponse.text();
          console.error("Mailjet rechazó los correos de bienvenida:", sendResponse.status, body);
        }
      } catch (e) {
        console.error("La suscripción se completó, pero falló el envío de correos:", e);
      }
    }

    return redirect(okPath);
  } catch (e) {
    console.error("Error en la confirmación:", e);
    return redirect(failPath);
  }
};
