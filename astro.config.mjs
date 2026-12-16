import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import alpinejs from "@astrojs/alpinejs";
import sitemap from "@astrojs/sitemap";

// Web estática lista para Netlify (output: 'static')
export default defineConfig({
  output: "static",
  site: "https://aoveyco.com",

  // Español en la raíz (/) e inglés bajo /en/. Sin prefijo para el idioma por defecto.
  i18n: {
    defaultLocale: "es",
    locales: ["es", "en"],
    routing: {
      prefixDefaultLocale: false,
    },
  },

  integrations: [
    alpinejs(),
    sitemap({
      // /gracias/ y las páginas de suscripción son funcionales, no deben indexarse.
      // El puente ES de la landing B2B (`sourcing`) es noindex por diseño:
      // la captación internacional vive solo en la URL inglesa.
      filter: (page) => !/\/(gracias|thank-you|suscripcion-confirmada|suscripcion-fallida|subscription-confirmed|subscription-failed|abastecimiento-aceite-oliva-espanol)\/$/.test(page),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
