import { site, siteUrl } from "./site";
import { getContent, type Lang } from "@/i18n";
import { pagePath, type PageKey } from "@/i18n/paths";

const ogLocale: Record<Lang, string> = {
  pt: "pt_PT",
  en: "en_GB",
  es: "es_ES",
  fr: "fr_FR",
};

const hreflang: Record<Lang, string> = {
  pt: "pt-PT",
  en: "en",
  es: "es",
  fr: "fr",
};

/** Absolute URL for a page in a given language. */
export const absoluteUrl = (page: PageKey, lang: Lang): string =>
  `${siteUrl}${pagePath(page, lang)}`;

/** hreflang alternates for one page across all four languages. */
const alternates = (page: PageKey) => [
  ...(Object.keys(hreflang) as Lang[]).map((lang) => ({
    rel: "alternate",
    hrefLang: hreflang[lang],
    href: absoluteUrl(page, lang),
  })),
  { rel: "alternate", hrefLang: "x-default", href: absoluteUrl(page, "pt") },
];

const travelAgencyLd = () => ({
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${siteUrl}/#organization`,
  name: site.brand,
  alternateName: site.concept,
  description:
    "Private TukTuk tours in Lisbon with a certified local guide. Alfama, Mouraria and Graça.",
  url: siteUrl,
  telephone: site.phoneDisplay,
  email: site.email,
  founder: { "@type": "Person", name: site.operator },
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: site.address.postal,
    addressLocality: site.address.city,
    addressCountry: "PT",
  },
  knowsLanguage: ["pt-PT", "en", "es", "fr"],
  areaServed: { "@type": "City", name: "Lisboa" },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "08:00",
    closes: "18:00",
  },
  sameAs: [site.social.instagram, site.instagramUrl],
});

const touristTripLd = (lang: Lang, name: string, description: string) => ({
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  name,
  description,
  touristType: "Private tour",
  provider: { "@id": `${siteUrl}/#organization` },
  itinerary: {
    "@type": "ItemList",
    itemListElement: ["Alfama", "Mouraria", "Graça"].map((place, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: { "@type": "TouristAttraction", name: place },
    })),
  },
  offers: {
    "@type": "Offer",
    price: "150",
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
    url: absoluteUrl("tourAlfama", lang),
  },
});

/**
 * Head payload for a page: unique title/description, canonical, hreflang
 * alternates and JSON-LD. Ratings are intentionally never emitted here.
 */
export const pageHead = (page: PageKey, lang: Lang) => {
  const content = getContent(lang);
  const meta = content.seo[page];
  const url = absoluteUrl(page, lang);

  const scripts: Record<string, unknown>[] = [travelAgencyLd() as unknown as Record<string, unknown>];
  if (page === "tourAlfama") {
    scripts.push(
      touristTripLd(
        lang,
        content.tours.alfama.title,
        content.seo.tourAlfama.description,
      ) as unknown as Record<string, unknown>,
    );
  }

  return {
    meta: [
      { title: meta.title },
      { name: "description", content: meta.description },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: meta.title },
      { property: "og:description", content: meta.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:site_name", content: `${site.brand} — ${site.concept}` },
      { property: "og:locale", content: ogLocale[lang] },
      { property: "og:image", content: `${siteUrl}/images/shared/pedro/pedro_junto_tuk-tuk.webp` },
      { property: "og:image:alt", content: `${site.brand} — ${site.concept}` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: meta.title },
      { name: "twitter:description", content: meta.description },
      { name: "twitter:image", content: `${siteUrl}/images/shared/pedro/pedro_junto_tuk-tuk.webp` },
    ],
    links: [{ rel: "canonical", href: url }, ...alternates(page)],
    // JSON-LD goes through `scripts`: TanStack Start dropped the `script:ld+json` meta key.
    scripts: scripts.map((json) => ({
      type: "application/ld+json",
      children: JSON.stringify(json),
    })),
  };
};
