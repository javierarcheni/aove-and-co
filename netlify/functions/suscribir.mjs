import { json } from "./_store.mjs";

const emailOk = (v) => /^\S+@\S+\.\S+$/.test(String(v || ""));

// POST /.netlify/functions/suscribir
// body: { email, acepta, turnstileToken, lang }
// Réplica del flujo de tipicolis (Mailjet + doble opt-in), adaptada a
// Netlify Functions porque aoveyco es estática (sin endpoints SSR de Astro).
export default async (req) => {
  if (req.method !== "POST") return json(405, { error: "method" });

  let body;
  try {
    body = await req.json();
  } catch {
    return json(400, { error: "json inválido" });
  }

  const { email, acepta, turnstileToken, lang } = body;
  const locale = lang === "en" ? "en" : "es";

  if (acepta !== true || !email || !turnstileToken) {
    return json(400, { error: "Todos los campos son obligatorios" });
  }
  if (!emailOk(email)) {
    return json(400, { error: "El formato del correo electrónico no es válido" });
  }

  // Antispam: dominios desechables (opcional; se omite si no hay clave)
  if (process.env.USERCHECK_API_KEY) {
    try {
      const checkRes = await fetch(`https://api.usercheck.com/email/${encodeURIComponent(email)}`, {
        headers: { Authorization: `Bearer ${process.env.USERCHECK_API_KEY}` },
      });
      const check = await checkRes.json();
      if (check?.disposable || check?.spam) {
        return json(400, { error: "La dirección de correo proporcionada no es válida." });
      }
    } catch (e) {
      console.warn("Usercheck no disponible, se continúa:", e?.message);
    }
  }

  // Captcha Cloudflare Turnstile
  const secret = process.env.CF_SECRET_KEY;
  if (!secret) return json(500, { error: "Captcha no configurado" });
  try {
    const formData = new FormData();
    formData.append("secret", secret);
    formData.append("response", turnstileToken);
    const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: formData,
    });
    const verify = await verifyRes.json();
    if (!verify.success) {
      return json(400, { success: false, message: "Verificación de captcha fallida" });
    }
  } catch {
    return json(400, { success: false, message: "Verificación de captcha fallida" });
  }

  const apiKey = process.env.MAILJET_API_KEY;
  const apiSecret = process.env.MAILJET_SECRET_KEY;
  const mailjetListId = process.env.MAILJET_LISTID;
  if (!apiKey || !apiSecret || !mailjetListId) {
    return json(500, { error: "Newsletter no configurado" });
  }
  const authHeader = `Basic ${Buffer.from(`${apiKey}:${apiSecret}`).toString("base64")}`;

  // PASO 1: ¿ya está en la lista?
  let checkResult;
  try {
    const checkResponse = await fetch(
      `https://api.mailjet.com/v3/REST/listrecipient?ContactEmail=${encodeURIComponent(email)}`,
      { headers: { Authorization: authHeader } }
    );
    if (!checkResponse.ok) throw new Error("Error al verificar el contacto en Mailjet");
    checkResult = await checkResponse.json();
  } catch (e) {
    console.error("Mailjet check:", e);
    return json(500, { error: "Error interno del servidor." });
  }

  const isInList =
    checkResult.Data?.some((item) => String(item.ListID) === String(mailjetListId)) ?? false;
  if (isInList) {
    return json(200, {
      success: false,
      message:
        locale === "en"
          ? `The email ${email} was already subscribed.`
          : `El correo ${email} ya estaba suscrito a nuestra lista.`,
    });
  }

  // PASO 2: crear (o actualizar) el contacto con token pendiente de confirmar
  const confirmationToken = crypto.randomUUID();
  const createResponse = await fetch(`https://api.mailjet.com/v3/REST/contact`, {
    method: "POST",
    headers: { Authorization: authHeader, "Content-Type": "application/json" },
    body: JSON.stringify({
      Email: email,
      Properties: { acepta, is_confirmed: false, confirmation_token: confirmationToken },
    }),
  });

  if (!createResponse.ok && createResponse.status === 400) {
    // El contacto ya existía globalmente: actualizar su token
    const updateResponse = await fetch(`https://api.mailjet.com/v3/REST/contactdata/${encodeURIComponent(email)}`, {
      method: "PUT",
      headers: { Authorization: authHeader, "Content-Type": "application/json" },
      body: JSON.stringify({
        Data: [
          { Name: "is_confirmed", Value: false },
          { Name: "confirmation_token", Value: confirmationToken },
        ],
      }),
    });
    if (!updateResponse.ok) {
      return json(500, { error: "Error interno del servidor." });
    }
  } else if (!createResponse.ok) {
    return json(500, { error: "Error interno del servidor." });
  }

  // PASO 3: email de confirmación (doble opt-in)
  const site = process.env.SITE_URL || "https://aoveyco.com";
  const sender = process.env.SENDER_EMAIL || "hola@aoveyco.com";
  const confirmationUrl =
    `${site}/.netlify/functions/confirmar?token=${confirmationToken}` +
    `&email=${encodeURIComponent(email)}&lang=${locale}`;

  const templateId = process.env.MAILJET_TEMPLATE_CONFIRM_ID;
  if (!templateId) {
    console.error("Falta MAILJET_TEMPLATE_CONFIRM_ID en variables de entorno");
    return json(500, { error: "Newsletter sin configurar (plantilla de confirmación)." });
  }
  try {
    const sendResponse = await fetch("https://api.mailjet.com/v3.1/send", {
      method: "POST",
      headers: { Authorization: authHeader, "Content-Type": "application/json" },
      body: JSON.stringify({
        Messages: [
          {
            From: { Email: sender, Name: "AOVE & Co" },
            To: [{ Email: email }],
            TemplateID: parseInt(templateId),
            TemplateLanguage: true,
            Subject:
              locale === "en" ? "Confirm your AOVE & Co subscription" : "Confirma tu suscripción a AOVE & Co",
            Variables: { confirmation_link: confirmationUrl },
          },
        ],
      }),
    });
    if (!sendResponse.ok) {
      const errBody = await sendResponse.text();
      console.error("Mailjet send confirm failed:", sendResponse.status, errBody);
      return json(500, { error: "Mailjet no pudo enviar el correo de confirmación." });
    }
  } catch (e) {
    console.error("Mailjet send confirm exception:", e);
    return json(500, { error: "Mailjet no pudo enviar el correo de confirmación." });
  }

  return json(200, {
    success: true,
    message:
      locale === "en"
        ? "Check your inbox to confirm."
        : "¡Te hemos enviado un correo! Revisa tu bandeja de entrada para confirmar.",
  });
};
