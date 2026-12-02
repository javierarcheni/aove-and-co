import { getStore } from "@netlify/blobs";

const mem = new Map();

function getBlobStore() {
  try {
    return getStore("reservas-aoveyco");
  } catch {
    return null;
  }
}

export async function loadEvento(slug) {
  const store = getBlobStore();
  if (store) {
    try {
      const data = await store.get(`encuentro-${slug}`, { type: "json" });
      if (data) return data;
    } catch {}
  }
  return mem.get(slug) ?? null;
}

export async function saveEvento(slug, data) {
  const store = getBlobStore();
  if (store) {
    try {
      await store.setJSON(`encuentro-${slug}`, data);
      return;
    } catch {}
  }
  mem.set(slug, data);
}

export function ocupadasDe(evento) {
  if (!evento?.reservas) return 0;
  return evento.reservas
    .filter((r) => r.estado === "confirmada" || r.estado === "pendiente_pago")
    .reduce((n, r) => n + (r.plazas || 1), 0);
}

export function json(status, obj) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}
