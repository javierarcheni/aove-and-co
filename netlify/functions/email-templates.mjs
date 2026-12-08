// Plantillas de email en línea (las de Mailjet por API no admiten
// TemplateLanguage igual que las del editor y sus envíos se bloquean).
// Se renderizan con {{variable}} sustituida en código. Versión por idioma.

const WRAP_OPEN = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#0e150c;padding:32px 16px;"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#1f2d16;border-radius:16px;padding:40px 32px;">`;
const WRAP_CLOSE = `</table></td></tr></table>`;
const PAGE = (lang, title, body) =>
  `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${title}</title></head><body style="margin:0;padding:0;background-color:#0e150c;font-family:Arial,Helvetica,sans-serif;">${WRAP_OPEN}${body}${WRAP_CLOSE}</body></html>`;
const H1 = (t) =>
  `<tr><td align="center" style="color:#f4f1e9;font-size:24px;font-weight:bold;padding-top:8px;">${t}</td></tr>`;
const P = (t) =>
  `<tr><td align="center" style="color:#d9d3bf;font-size:15px;line-height:1.6;padding-top:16px;">${t}</td></tr>`;
const BTN = (href, label) =>
  `<tr><td align="center" style="padding-top:24px;"><a href="${href}" style="display:inline-block;background-color:#addd10;color:#0e150c;font-size:16px;font-weight:bold;text-decoration:none;padding:14px 36px;border-radius:999px;">${label}</a></td></tr>`;
const SMALL = (t) =>
  `<tr><td align="center" style="color:#a8a28a;font-size:12px;line-height:1.6;padding-top:24px;">${t}</td></tr>`;
const LOGO = `<tr><td align="center" style="padding-top:24px;"><img src="https://aoveyco.com/apple-touch-icon.png" alt="AOVE &amp; Co" width="96" style="display:block;width:96px;height:auto;border:0;"></td></tr>`;
const FOOT = `${LOGO}<tr><td align="center" style="color:#a8a28a;font-size:12px;padding-top:12px;">AOVE &amp; Co · Valencia · hola@aoveyco.com</td></tr>`;

export const CONFIRM_HTML = {
  es: PAGE(
    "es",
    "Confirma tu suscripción",
    H1("Confirma tu suscripción") +
      P(
        "Has dejado tu correo en <strong>AOVE &amp; Co</strong> para recibir avisos de encuentros y nuevos contenidos. Solo falta un clic:"
      ) +
      BTN("{{confirmation_link}}", "Confirmar suscripción") +
      SMALL(
        "Si el botón no funciona, copia este enlace en tu navegador:<br><span style=\"color:#d9d3bf;word-break:break-all;\">{{confirmation_link}}</span>"
      ) +
      SMALL("Si no fuiste tú, ignora este correo.") +
      FOOT
  ),
  en: PAGE(
    "en",
    "Confirm your subscription",
    H1("Confirm your subscription") +
      P(
        "You left your email with <strong>AOVE &amp; Co</strong> to receive gathering dates and new content. Just one click left:"
      ) +
      BTN("{{confirmation_link}}", "Confirm subscription") +
      SMALL(
        "If the button doesn't work, copy this link into your browser:<br><span style=\"color:#d9d3bf;word-break:break-all;\">{{confirmation_link}}</span>"
      ) +
      SMALL("If that wasn't you, just ignore this email.") +
      FOOT
  ),
};

export const WELCOME_HTML = {
  es: PAGE(
    "es",
    "Bienvenido/a a AOVE & Co",
    H1("¡Bienvenido/a a AOVE &amp; Co!") +
      P(
        "Tu correo <strong>{{email}}</strong> ya está en la lista. Te avisaré de nuevas fechas de encuentros, guías e historias. Sin humo: de vez en cuando y siempre con algo que merezca la pena."
      ) +
      BTN("https://aoveyco.com", "Volver a aoveyco.com") +
      FOOT
  ),
  en: PAGE(
    "en",
    "Welcome to AOVE & Co",
    H1("Welcome to AOVE &amp; Co!") +
      P(
        "Your email <strong>{{email}}</strong> is now on the list. I will let you know about new gathering dates, guides and stories. No smoke: now and then, always worth it."
      ) +
      BTN("https://aoveyco.com/en/", "Back to aoveyco.com") +
      FOOT
  ),
};

export const ADMIN_HTML = `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Nuevo suscriptor</title></head><body style="margin:0;padding:0;background-color:#0e150c;font-family:Arial,Helvetica,sans-serif;">${WRAP_OPEN}<tr><td align="center" style="color:#f4f1e9;font-size:22px;font-weight:bold;">Nuevo suscriptor en AOVE &amp; Co</td></tr>${P("<strong>{{new_subscriber_email}}</strong> acaba de confirmar su suscripción a la newsletter.")}${FOOT}${WRAP_CLOSE}</body></html>`;

export function render(template, vars) {
  let out = typeof template === "string" ? template : template.es;
  for (const [key, value] of Object.entries(vars)) {
    out = out.split(`{{${key}}}`).join(String(value ?? ""));
  }
  return out;
}

export function pick(localized, lang) {
  if (typeof localized === "string") return localized;
  return localized[lang] || localized.es;
}
