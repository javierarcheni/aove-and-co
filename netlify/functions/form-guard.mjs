// Guarda anti-spam para los formularios Netlify (contacto, oliva,
// encuentros, sourcing-b2b).
//
// Flujo: el <form> hace POST nativo a esta función. Se valida en orden:
//   1. honeypot `bot-field` (Netlify también lo filtra al reenviar)
//   2. trampa de tiempo (`_guard_ts`, milisegundos cuando Alpine monta
//      el formulario): un humano que rellena no tarda <2,5 s
//   3. email: formato, dominios desechables y suplantación de marca
//      (p. ej. `search-aoveyco.com` no es `aoveyco.com`)
//   4. patrones de spam SEO en nombre/empresa/mensaje
//   5. Cloudflare Turnstile (`CF_SECRET_KEY`, la misma de la newsletter;
//      si no estuviera configurada se omite y mandan las capas anteriores)
//
// Si pasa, se reenvía el cuerpo a Netlify Forms (POST a `/` con
// `form-name`) y se redirige a la página de gracias. Si no pasa, se
// redirige igual sin reenviar: el bot cree que envió y no insiste.

const FORMS = new Set(["contacto", "oliva", "encuentros", "sourcing-b2b"]);
const REDIRECTS = new Set(["/gracias/", "/en/thank-you/"]);
const MIN_ELAPSED_MS = 2_500;
const MAX_ELAPSED_MS = 12 * 60 * 60 * 1000;

const SPAM_PATTERNS = [
  /searchindexer/i,
  /register\s+[\w.-]+\s+in\s+google/i,
  /(add|submit|register)\b.{0,60}\b(google|search\s+index)/i,
  /index\s+(your|my|the)\s+(site|website|url|page)/i,
  /buy\s+(cheap\s+)?(backlinks?|followers|traffic|likes)/i,
  /increase\s+(your\s+)?(website\s*)?traffic/i,
  /free\s+(seo|traffic|backlinks?)/i,
];

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "guerrillamail.com",
  "10minutemail.com",
  "tempmail.com",
  "throwaway.email",
]);

const redirect = (path) =>
  new Response(null, { status: 303, headers: { Location: path } });

export default async (req) => {
  if (req.method !== "POST") return new Response("method", { status: 405 });

  let fd;
  try {
    fd = await req.formData();
  } catch {
    return new Response("invalid body", { status: 400 });
  }

  const get = (key) => String(fd.get(key) || "");
  const formName = get("form-name");
  if (!FORMS.has(formName)) {
    return new Response("unknown form", { status: 400 });
  }

  const requested = get("_guard_redirect");
  const target = REDIRECTS.has(requested) ? requested : "/gracias/";
  // Descarte silencioso: misma redirección que un envío válido.
  const drop = (reason) => {
    console.warn(`form-guard drop (${reason}) form=${formName}`);
    return redirect(target);
  };

  // 1. Honeypot
  if (get("bot-field").trim()) return drop("honeypot");

  // 2. Trampa de tiempo (sin marca temporal fiable, solo si es reciente)
  const ts = Number(get("_guard_ts"));
  const elapsed = Date.now() - ts;
  if (!ts || elapsed < MIN_ELAPSED_MS) return drop("too-fast");

  // 3. Email
  const email = get("email").trim().toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email)) return drop("email-format");
  const domain = email.split("@")[1] || "";
  if (DISPOSABLE_DOMAINS.has(domain)) return drop("disposable-domain");
  // Suplantación de la propia marca: cualquier dominio con «aoveyco»
  // que no sea el dominio exacto (search-aoveyco.com, aoveyco-*.com…)
  if (domain !== "aoveyco.com" && domain.includes("aoveyco")) {
    return drop("brand-lookalike");
  }

  // 4. Patrones de spam SEO
  const text = [get("nombre"), get("empresa"), get("mensaje")]
    .join(" ")
    .slice(0, 4000);
  if (SPAM_PATTERNS.some((re) => re.test(text))) return drop("spam-pattern");

  // 5. Cloudflare Turnstile (misma clave que la newsletter)
  const secret = process.env.CF_SECRET_KEY;
  if (secret) {
    const token = get("cf-turnstile-response");
    if (!token) return drop("turnstile-missing");
    try {
      const verifyData = new FormData();
      verifyData.append("secret", secret);
      verifyData.append("response", token);
      const ip = req.headers.get("x-nf-client-connection-ip");
      if (ip) verifyData.append("remoteip", ip);
      const verifyRes = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        { method: "POST", body: verifyData }
      );
      const verify = await verifyRes.json();
      if (!verify.success) return drop("turnstile-failed");
    } catch {
      return drop("turnstile-error");
    }
  } else {
    console.warn("form-guard: CF_SECRET_KEY no configurada, se omite Turnstile");
  }

  // Reenvío a Netlify Forms (sin campos internos ni el token)
  const params = new URLSearchParams();
  for (const [key, value] of fd.entries()) {
    if (key.startsWith("_guard") || key === "cf-turnstile-response") continue;
    params.append(key, String(value));
  }

  const site = (process.env.SITE_URL || "https://aoveyco.com").replace(/\/$/, "");
  try {
    const res = await fetch(`${site}/`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });
    if (!res.ok) {
      console.error("form-guard forward failed:", res.status, formName);
      return new Response("No se pudo enviar el formulario.", { status: 502 });
    }
  } catch (e) {
    console.error("form-guard forward exception:", e?.message);
    return new Response("No se pudo enviar el formulario.", { status: 502 });
  }

  return redirect(target);
};
