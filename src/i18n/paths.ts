import type { Lang } from "./index";

/**
 * Every page of the site, keyed by a stable name.
 * Portuguese lives at the root; other languages are prefixed.
 */
export type PageKey =
  | "home"
  | "about"
  | "tours"
  | "tourAlfama"
  | "tourCustom"
  | "tourSpecial"
  | "fleet"
  | "gallery"
  | "reviews"
  | "booking"
  | "contact"
  | "terms"
  | "privacy"
  | "cookies";

/** Translated URL for each page, per language. Trailing slash kept for clean canonicals. */
export const paths: Record<Lang, Record<PageKey, string>> = {
  pt: {
    home: "/",
    about: "/sobre-nos/",
    tours: "/passeios/",
    tourAlfama: "/passeios/alfama-mouraria-graca/",
    tourCustom: "/passeios/personalizados/",
    tourSpecial: "/passeios/experiencias-especiais/",
    fleet: "/frota/",
    gallery: "/galeria/",
    reviews: "/avaliacoes/",
    booking: "/reservas/",
    contact: "/contactos/",
    terms: "/termos/",
    privacy: "/privacidade/",
    cookies: "/cookies/",
  },
  en: {
    home: "/en/",
    about: "/en/about-us/",
    tours: "/en/tours/",
    tourAlfama: "/en/tours/alfama-mouraria-graca/",
    tourCustom: "/en/tours/custom-tours/",
    tourSpecial: "/en/tours/special-experiences/",
    fleet: "/en/fleet/",
    gallery: "/en/gallery/",
    reviews: "/en/reviews/",
    booking: "/en/booking/",
    contact: "/en/contact/",
    terms: "/en/terms/",
    privacy: "/en/privacy/",
    cookies: "/en/cookies/",
  },
  es: {
    home: "/es/",
    about: "/es/sobre-nosotros/",
    tours: "/es/paseos/",
    tourAlfama: "/es/paseos/alfama-mouraria-graca/",
    tourCustom: "/es/paseos/personalizados/",
    tourSpecial: "/es/paseos/experiencias-especiales/",
    fleet: "/es/flota/",
    gallery: "/es/galeria/",
    reviews: "/es/resenas/",
    booking: "/es/reservas/",
    contact: "/es/contacto/",
    terms: "/es/terminos/",
    privacy: "/es/privacidad/",
    cookies: "/es/cookies/",
  },
  fr: {
    home: "/fr/",
    about: "/fr/a-propos/",
    tours: "/fr/excursions/",
    tourAlfama: "/fr/excursions/alfama-mouraria-graca/",
    tourCustom: "/fr/excursions/sur-mesure/",
    tourSpecial: "/fr/excursions/experiences-speciales/",
    fleet: "/fr/flotte/",
    gallery: "/fr/galerie/",
    reviews: "/fr/avis/",
    booking: "/fr/reservation/",
    contact: "/fr/contact/",
    terms: "/fr/conditions/",
    privacy: "/fr/confidentialite/",
    cookies: "/fr/cookies/",
  },
};

export const pagePath = (page: PageKey, lang: Lang): string => paths[lang][page];

/** All pages, in navigation order. */
export const allPages: readonly PageKey[] = [
  "home",
  "about",
  "tours",
  "tourAlfama",
  "tourCustom",
  "tourSpecial",
  "fleet",
  "gallery",
  "reviews",
  "booking",
  "contact",
  "terms",
  "privacy",
  "cookies",
];

/** Pages that appear in the main navigation (tours sub-pages are reached from the index). */
export type NavPageKey = Extract<
  PageKey,
  "home" | "about" | "tours" | "fleet" | "gallery" | "reviews" | "booking" | "contact"
>;

/** Main navigation, without the home entry (the logo links there). */
export const navPages: readonly Exclude<NavPageKey, "home">[] = [
  "about",
  "tours",
  "fleet",
  "gallery",
  "reviews",
  "booking",
  "contact",
];

/** Resolves a URL path back to its page key and language. */
export const resolvePage = (
  pathname: string,
): { page: PageKey; lang: Lang } | undefined => {
  const normalised = pathname.endsWith("/") || pathname === "" ? pathname : `${pathname}/`;
  for (const lang of Object.keys(paths) as Lang[]) {
    for (const page of allPages) {
      if (paths[lang][page] === normalised) return { page, lang };
    }
  }
  return undefined;
};
