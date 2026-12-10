// Remitente único para los envíos transaccionales de Mailjet.
// Acepta SENDER_EMAIL con o sin formato "Nombre <email>" y evita que un
// valor vacío, con espacios o mal formado llegue a la API como From vacío.
const DEFAULT_SENDER = "hola@aoveyco.com";

export function senderEmail() {
  const raw = String(process.env.SENDER_EMAIL ?? "").trim();
  const angled = raw.match(/<([^>]+)>/);
  const email = (angled ? angled[1] : raw).trim();
  return email || DEFAULT_SENDER;
}

export function senderFrom(name = "AOVE & Co") {
  const email = senderEmail();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error(`SENDER_EMAIL no es una dirección válida: "${email}"`);
  }
  return { Email: email, Name: name };
}
