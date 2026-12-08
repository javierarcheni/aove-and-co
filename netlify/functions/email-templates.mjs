// Plantillas de email en línea (las de Mailjet por API no admiten
// TemplateLanguage igual que las del editor y sus envíos se bloquean).
// Se renderizan con {{variable}} sustituida en código.

export const CONFIRM_HTML = `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Confirma tu suscripción</title></head>
<body style="margin:0;padding:0;background-color:#0e150c;font-family:Arial,Helvetica,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#0e150c;padding:32px 16px;"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#1f2d16;border-radius:16px;padding:40px 32px;">
<tr><td align="center" style="font-size:48px;">🫒</td></tr>
<tr><td align="center" style="color:#f4f1e9;font-size:24px;font-weight:bold;padding-top:16px;">Confirma tu suscripción</td></tr>
<tr><td align="center" style="color:#d9d3bf;font-size:15px;line-height:1.6;padding-top:16px;">Has dejado tu correo en <strong>AOVE &amp; Co</strong> para recibir avisos de encuentros y nuevos contenidos. Solo falta un clic:</td></tr>
<tr><td align="center" style="padding-top:24px;"><a href="{{confirmation_link}}" style="display:inline-block;background-color:#addd10;color:#0e150c;font-size:16px;font-weight:bold;text-decoration:none;padding:14px 36px;border-radius:999px;">Confirmar suscripción</a></td></tr>
<tr><td align="center" style="color:#a8a28a;font-size:12px;line-height:1.6;padding-top:24px;">Si el botón no funciona, copia este enlace en tu navegador:<br><span style="color:#d9d3bf;word-break:break-all;">{{confirmation_link}}</span></td></tr>
<tr><td align="center" style="color:#a8a28a;font-size:12px;padding-top:16px;">Si no fuiste tú, ignora este correo.</td></tr>
<tr><td align="center" style="color:#a8a28a;font-size:12px;border-top:1px solid #2a3a1e;padding-top:24px;">Confirm your subscription to AOVE &amp; Co: please click the button above (“Confirmar suscripción”). If that wasn't you, just ignore this email.</td></tr>
<tr><td align="center" style="color:#a8a28a;font-size:12px;padding-top:16px;">AOVE &amp; Co · Valencia · hola@aoveyco.com</td></tr>
</table></td></tr></table></body></html>`;

export const WELCOME_HTML = `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Bienvenido/a a AOVE & Co</title></head>
<body style="margin:0;padding:0;background-color:#0e150c;font-family:Arial,Helvetica,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#0e150c;padding:32px 16px;"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#1f2d16;border-radius:16px;padding:40px 32px;">
<tr><td align="center" style="font-size:48px;">🫒</td></tr>
<tr><td align="center" style="color:#f4f1e9;font-size:24px;font-weight:bold;padding-top:16px;">¡Bienvenido/a a AOVE &amp; Co!</td></tr>
<tr><td align="center" style="color:#d9d3bf;font-size:15px;line-height:1.6;padding-top:16px;">Tu correo <strong>{{email}}</strong> ya está en la lista. Te avisaré de nuevas fechas de encuentros, guías e historias. Sin humo: de vez en cuando y siempre con algo que merezca la pena.</td></tr>
<tr><td align="center" style="padding-top:24px;"><a href="https://aoveyco.com" style="display:inline-block;background-color:#addd10;color:#0e150c;font-size:16px;font-weight:bold;text-decoration:none;padding:14px 36px;border-radius:999px;">Volver a aoveyco.com</a></td></tr>
<tr><td align="center" style="color:#a8a28a;font-size:12px;border-top:1px solid #2a3a1e;padding-top:24px;">Welcome to AOVE &amp; Co! Your email {{email}} is now on the list. You can unsubscribe anytime from any email.</td></tr>
<tr><td align="center" style="color:#a8a28a;font-size:12px;padding-top:16px;">AOVE &amp; Co · Valencia · hola@aoveyco.com</td></tr>
</table></td></tr></table></body></html>`;

export const ADMIN_HTML = `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Nuevo suscriptor</title></head>
<body style="margin:0;padding:0;background-color:#0e150c;font-family:Arial,Helvetica,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#0e150c;padding:32px 16px;"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#1f2d16;border-radius:16px;padding:40px 32px;">
<tr><td align="center" style="color:#f4f1e9;font-size:22px;font-weight:bold;">Nuevo suscriptor en AOVE &amp; Co</td></tr>
<tr><td align="center" style="color:#d9d3bf;font-size:15px;padding-top:16px;"><strong>{{new_subscriber_email}}</strong> acaba de confirmar su suscripción a la newsletter.</td></tr>
</table></td></tr></table></body></html>`;

export function render(template, vars) {
  let out = template;
  for (const [key, value] of Object.entries(vars)) {
    out = out.split(`{{${key}}}`).join(String(value ?? ""));
  }
  return out;
}
