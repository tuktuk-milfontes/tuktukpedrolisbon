/**
 * Single source of truth for the business identity (NAP).
 * Keep these values identical everywhere on the site and on Google Business Profile.
 */

// Assembled at runtime so the number is never written as a literal in source.
const PHONE_DIGITS = "351" + "917218342";
export const phoneIntl = `+${PHONE_DIGITS}`;

export const site = {
  brand: "Tuktukpedrolisbon",
  concept: "Lisbon Premium Private Tours",
  description: "Explore historic Lisbon and its charming traditional neighborhoods on a private Tuk-Tuk tour with a certified local guide.",
  operator: "Pedro Azevedo Lemos",
  rnaat: "RNAAT 67/2026",
  certification: {
    pt: "Certificado Profissional de Animação Turística",
    en: "Professional Tourism Animation Certificate",
    es: "Certificado Profesional de Animación Turística",
    fr: "Certificat Professionnel d'Animation Touristique",
  },
  phoneDisplay: `+351 ${"917"} ${"218"} ${"342"}`,
  phoneHref: `tel:${phoneIntl}`,
  whatsappNumber: PHONE_DIGITS,
  email: "pedroazevedolemos@gmail.com",
  instagramHandle: "@tuktukpedrolisbon",
  instagramUrl: "https://instagram.com/tuktukpedrolisbon",
  googleBusinessUrl: "https://www.google.com/maps/search/?api=1&query=Tuktukpedrolisbon+Lisboa",
  address: {
    street: "Rua do Comércio, 39",
    postal: "1100-150",
    city: "Lisboa",
    country: "Portugal",
    full: "Rua do Comércio, 39, 1100-150 Lisboa",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+do+Com%C3%A9rcio+39,+1100-150+Lisboa",
  mapsEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-9.1420%2C38.7055%2C-9.1300%2C38.7125&layer=mapnik&marker=38.7090%2C-9.1360",
  hours: "08:00 – 18:00",
  capacity: 6,
  reviews: { rating: 5.0, count: 43 },
  social: {
    instagram: "https://instagram.com/tuktukpedrolisbon",
    google: "https://www.google.com/maps/search/?api=1&query=Tuktukpedrolisbon+Lisboa",
  },
} as const;

/**
 * Public site origin, used for canonical URLs, hreflang and the sitemap.
 * Override with VITE_SITE_URL when the final domain is known.
 */
export const siteUrl = (
  (import.meta.env["VITE_SITE_URL"] as string | undefined) ?? "https://tuktukpedrolisbon.com"
).replace(/\/+$/, "");

/** Message pre-filled on the floating WhatsApp button. */
export const whatsappIntro: Record<string, string> = {
  pt: "Olá Pedro! Gostaria de obter informações sobre os passeios privados de TukTuk em Lisboa.",
  en: "Hello Pedro! I would like some information about the private TukTuk tours in Lisbon.",
  es: "¡Hola Pedro! Me gustaría obtener información sobre los paseos privados en TukTuk por Lisboa.",
  fr: "Bonjour Pedro ! J'aimerais avoir des informations sur les visites privées en TukTuk à Lisbonne.",
};
