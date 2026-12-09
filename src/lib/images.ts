/**
 * Photograph slots.
 *
 * Every key maps to a real file in /public/images. While a value is `undefined`
 * the site renders an elegant, clearly-labelled placeholder instead of a broken
 * image — see src/components/site/photo.tsx.
 *
 * To publish a photograph: drop the file in public/images and set the path here,
 * e.g. hero: "/images/hero-alfama-tejo.jpg". Nothing else needs to change.
 */
export type PhotoSrc = string | undefined;

export const photos = {
  /* Home */
  hero: "/images/shared/hero/home-hero.webp",
  experience: "/images/shared/hero/views-01.webp",
  featured: "/images/shared/pedro/rua-lisboa.webp",
  guide: "/images/shared/pedro/pedro_junto_tuk-tuk.webp",

  /* About */
  aboutHero: "/images/shared/pedro/sentir-lisboa-pedro.webp",
  aboutStory: "/images/shared/pedro/pedro..webp",
  aboutCertification: "/images/shared/pedro/certicado.jpg",

  /* Tours */
  toursHero: undefined,
  tourAlfamaHero: undefined,
  tourCustomHero: undefined,
  tourSpecialHero: undefined,

  /* Fleet */
  fleetHero: undefined,
  fleetInterior: undefined,

  /* Gallery — "O nosso TukTuk" */
  galleryTuktuk1: undefined,
  galleryTuktuk2: undefined,
  /* Gallery — "O nosso guia" */
  galleryGuide1: undefined,
  galleryGuide2: undefined,
  /* Gallery — "Lisboa histórica" */
  galleryLisbon1: undefined,
  galleryLisbon2: undefined,
  galleryLisbon3: undefined,
  /* Gallery — "Miradouros" */
  galleryViews1: "/images/shared/galeria/views-01.webp",
  galleryViews2: undefined,
  /* Gallery — "Experiências e passageiros" */
  galleryGuests1: undefined,
  galleryGuests2: undefined,

  /* Page headers */
  pageGalleryHero: undefined,
  pageReviewsHero: undefined,
  pageBookingHero: undefined,
  pageContactHero: undefined,
} satisfies Record<string, PhotoSrc>;

export type PhotoKey = keyof typeof photos;

/**
 * Gallery layout: which photo key belongs to which category, in display order.
 * Keys must exist in `photos` above.
 */
export const galleryLayout: Record<
  string,
  { keys: PhotoKey[]; spans: ("wide" | "tall")[] }
> = {
  tuktuk: { keys: ["galleryTuktuk1", "galleryTuktuk2"], spans: ["wide", "tall"] },
  guide: { keys: ["galleryGuide1", "galleryGuide2"], spans: ["tall", "wide"] },
  lisbon: {
    keys: ["galleryLisbon1", "galleryLisbon2", "galleryLisbon3"],
    spans: ["wide", "tall", "wide"],
  },
  views: { keys: ["galleryViews1", "galleryViews2"], spans: ["wide", "wide"] },
  guests: { keys: ["galleryGuests1", "galleryGuests2"], spans: ["wide", "tall"] },
};
