import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Quote, Star } from "lucide-react";

import { getContent, type Lang } from "@/i18n";
import { pagePath } from "@/i18n/paths";
import { photos } from "@/lib/images";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import {
  Eyebrow,
  Lightbox,
  Marquee,
  Photo,
  Reveal,
  Section,
  SectionHeading,
  type LightboxItem,
} from "@/components/site/primitives";

export function HomePage({ lang }: { lang: Lang }) {
  const d = getContent(lang);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems: LightboxItem[] = d.gallery.categories.flatMap((category) =>
    category.items.map((item, itemIndex) => ({
      src: photos[
        `gallery${category.id.charAt(0).toUpperCase()}${category.id.slice(1)}${itemIndex + 1}` as keyof typeof photos
      ],
      alt: item.alt,
    })),
  );

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-navy text-white">
        {photos.hero ? (
          <img
            src={photos.hero}
            alt={d.home.hero.imageAlt}
            className="absolute inset-0 h-full w-full object-cover"
            loading="eager"
            decoding="async"
          />
        ) : (
          <div aria-hidden className="photo-ph absolute inset-0" />
        )}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-navy-deep/40 via-navy-deep/20 to-navy-deep/10"
        />
        <div aria-hidden className="pattern-diag absolute inset-0 opacity-20" />

        <div className="container-x relative pb-12 pt-32 md:pb-16">
          <p className="eyebrow rise rise-1 flex items-center gap-3 text-white/60">
            <span aria-hidden className="h-px w-10 bg-gold" />
            {d.home.hero.kicker}
          </p>

          <h1 className="rise rise-2 mt-6 max-w-[15ch] text-balance font-display text-[clamp(2.6rem,7.2vw,5.6rem)] leading-[0.98] tracking-[-0.02em]">
            {d.home.hero.title}
          </h1>

          <p className="rise rise-3 mt-6 max-w-xl text-pretty text-base leading-relaxed text-white/75 md:text-lg">
            {d.home.hero.subtitle}
            <span className="mt-2 block text-sm italic text-white/55">
              {d.home.hero.subtitleAlt}
            </span>
          </p>

          <div className="rise rise-4 mt-9 flex flex-wrap items-center gap-3">
            <a
              href={pagePath("booking", lang)}
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-navy transition-transform hover:-translate-y-0.5"
            >
              {d.common.bookTour}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={pagePath("tours", lang)}
              className="inline-flex items-center gap-2 rounded-full border border-white/35 px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/10"
            >
              {d.common.discoverTours}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-white/15 pt-6">
            {d.badges.map((badge) => (
              <li
                key={badge}
                className="flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.12em] text-white/60"
              >
                <Check className="h-3.5 w-3.5 text-gold" strokeWidth={2.5} />
                {badge}
              </li>
            ))}
          </ul>

          {!photos.hero ? (
            <p className="mt-5 text-[0.65rem] uppercase tracking-[0.2em] text-white/30">
              {d.common.placeholderPhoto}
            </p>
          ) : null}
        </div>
      </section>

      <Marquee words={d.home.marquee} />

      {/* ---------------- Experience ---------------- */}
      <Section className="bg-white">
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-6">
            <Eyebrow>{d.home.experience.kicker}</Eyebrow>
            <h2 className="mt-4 text-balance text-[2rem] leading-[1.08] text-navy sm:text-4xl md:text-[2.9rem]">
              {d.home.experience.title}
            </h2>
            <div className="mt-6 space-y-4">
              {d.home.experience.body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="text-pretty leading-relaxed text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {d.home.experience.points.map((point) => (
                <li key={point.title} className="border-t border-navy/12 pt-3">
                  <p className="font-display text-lg text-navy">{point.title}</p>
                  <p className="mt-1 text-[0.8rem] leading-snug text-muted-foreground">
                    {point.text}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="md:col-span-6" delay={120}>
            <Photo
              src={photos.experience}
              alt={d.home.experience.imageAlt}
              label={d.common.placeholderPhoto}
              arch
              className="h-[320px] w-full sm:h-[420px] md:h-[480px]"
              imgClassName="object-contain"
            />
          </Reveal>
        </div>
      </Section>

      {/* ---------------- Featured tour ---------------- */}
      <Section className="bg-mist">
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <div className="w-full overflow-hidden rounded-2xl border border-navy/12 bg-white">
              {photos.featured ? (
                <img
                  src={photos.featured}
                  alt={d.home.featured.imageAlt}
                  className="w-full object-contain"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-[300px] w-full items-center justify-center bg-navy/5 text-navy/40">
                  {d.common.placeholderPhoto}
                </div>
              )}
            </div>
          </Reveal>

          <Reveal className="md:col-span-7" delay={100}>
            <Eyebrow>{d.home.featured.kicker}</Eyebrow>
            <h2 className="mt-4 font-display text-[2rem] leading-tight text-navy sm:text-4xl">
              {d.home.featured.title}
            </h2>
            <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
              {d.home.featured.body}
            </p>

            <div className="mt-7 flex items-end gap-3">
              <span className="font-display text-5xl leading-none text-navy">
                {d.home.featured.price}
                <span className="ml-1 text-2xl">{d.home.featured.currency}</span>
              </span>
              <span className="pb-1.5 text-[0.72rem] uppercase tracking-[0.14em] text-muted-foreground">
                {d.home.featured.priceNote}
              </span>
            </div>

            <dl className="mt-8 grid gap-x-8 gap-y-4 border-t border-navy/12 pt-6 sm:grid-cols-2">
              {d.home.featured.facts.map((fact) => (
                <div key={fact.term}>
                  <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-navy/45">
                    {fact.term}
                  </dt>
                  <dd className="mt-1 text-sm text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <a
              href={pagePath("tourAlfama", lang)}
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-azul"
            >
              {d.common.discover}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </Section>

      {/* ---------------- Why ---------------- */}
      <Section className="bg-white">
        <Reveal>
          <SectionHeading kicker={d.home.why.kicker} title={d.home.why.title} align="center" />
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {d.home.why.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <article
                className={cn(
                  "group flex h-full flex-col justify-between rounded-xl border p-6 transition-all duration-300 hover:-translate-y-1",
                  index === 0
                    ? "border-navy bg-navy text-white"
                    : "border-navy/12 bg-white text-navy hover:border-navy/30",
                )}
              >
                <div>
                  <span
                    className={cn(
                      "font-display text-4xl",
                      index === 0 ? "text-white/25" : "text-navy/15",
                    )}
                  >
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 font-display text-xl leading-snug">{item.title}</h3>
                  <p
                    className={cn(
                      "mt-3 text-[0.85rem] leading-relaxed",
                      index === 0 ? "text-white/70" : "text-muted-foreground",
                    )}
                  >
                    {item.text}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------------- Guide ---------------- */}
      <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
        <div aria-hidden className="pattern-diag absolute inset-0 opacity-60" />
        <div className="container-x relative grid items-center gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <div className="w-full overflow-hidden rounded-2xl border border-white/20 bg-navy/10">
              {photos.guide ? (
                <img
                  src={photos.guide}
                  alt={d.home.guide.imageAlt}
                  className="w-full object-contain"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-[300px] w-full items-center justify-center text-white/40">
                  {d.common.placeholderPhoto}
                </div>
              )}
            </div>
          </Reveal>

          <Reveal className="md:col-span-7" delay={100}>
            <Eyebrow className="text-azul-soft">{d.home.guide.kicker}</Eyebrow>
            <h2 className="mt-4 font-display text-[2rem] leading-tight sm:text-4xl md:text-[2.9rem]">
              {d.home.guide.title}
            </h2>
            <div className="mt-6 space-y-4">
              {d.home.guide.body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="text-pretty leading-relaxed text-white/70"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-white/15 pt-6">
              <div>
                <p className="text-[0.65rem] uppercase tracking-[0.16em] text-white/40">
                  {d.home.guide.langsLabel}
                </p>
                <p className="mt-1 text-sm text-white/85">{d.common.allLanguages}</p>
              </div>
              <div>
                <p className="text-[0.65rem] uppercase tracking-[0.16em] text-white/40">
                  {d.labels.rnaat}
                </p>
                <p className="mt-1 text-sm text-white/85">{site.certification[lang]}</p>
              </div>
            </div>
            <a
              href={pagePath("about", lang)}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/10"
            >
              {d.home.guide.cta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* ---------------- Reviews ---------------- */}
      <Section className="bg-sand">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-6">
            <Eyebrow>{d.home.reviews.kicker}</Eyebrow>
            <h2 className="mt-4 text-balance font-display text-[2rem] leading-[1.1] text-navy sm:text-4xl md:text-[2.6rem]">
              {d.home.reviews.title}
            </h2>
            <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
              {d.home.reviews.body}
            </p>
            <p className="mt-6 max-w-md text-[0.72rem] leading-relaxed text-muted-foreground/80">
              {d.home.reviews.note}
            </p>
            <a
              href={site.social.google}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-navy/20 px-6 py-3 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:bg-navy hover:text-white"
            >
              {d.home.reviews.cta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>

          <Reveal className="md:col-span-6" delay={100}>
            <div className="rounded-2xl border border-navy/12 bg-white p-8 text-center shadow-sm md:p-10">
              <Quote aria-hidden className="mx-auto h-7 w-7 text-gold" />
              <p className="mt-4 font-display text-6xl leading-none text-navy">
                {site.reviews.rating.toFixed(1).replace(".", ",")}
              </p>
              <div className="mt-3 flex justify-center gap-1" aria-hidden>
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                {site.reviews.count} {d.reviews.panel.countLabel.toLowerCase()}
              </p>
              <p className="mt-1 text-[0.7rem] uppercase tracking-[0.14em] text-navy/40">
                {d.reviews.panel.platformValue}
              </p>
              <p className="mt-5 border-t border-navy/10 pt-4 text-[0.68rem] uppercase tracking-[0.12em] text-navy/40">
                {d.labels.reviewsNote}
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ---------------- Gallery ---------------- */}
      <Section className="bg-white">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <Eyebrow>{d.home.gallery.kicker}</Eyebrow>
            <h2 className="mt-4 font-display text-[2rem] leading-tight text-navy sm:text-4xl">
              {d.home.gallery.title}
            </h2>
            <p className="mt-3 max-w-lg text-pretty leading-relaxed text-muted-foreground">
              {d.home.gallery.body}
            </p>
          </Reveal>
          <Reveal delay={80}>
            <a
              href={pagePath("gallery", lang)}
              className="inline-flex items-center gap-2 rounded-full border border-navy/20 px-6 py-3 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:bg-navy hover:text-white"
            >
              {d.home.gallery.cta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.slice(0, 6).map((item, index) => (
            <Reveal key={item.alt} delay={index * 60}>
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="group block w-full overflow-hidden rounded-lg text-left"
                aria-label={item.alt}
              >
                <Photo
                  src={item.src}
                  alt={item.alt}
                  label={d.common.placeholderPhoto}
                  className={cn(
                    "w-full transition-transform duration-500 group-hover:scale-[1.03]",
                    index % 5 === 0 ? "h-64" : "h-52",
                  )}
                />
              </button>
            </Reveal>
          ))}
        </div>

        <Lightbox
          items={galleryItems}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
          label={d.nav.close}
        />
      </Section>

      {/* ---------------- Final CTA ---------------- */}
      <section className="relative overflow-hidden bg-azul py-24 text-white md:py-32">
        <div aria-hidden className="pattern-diag absolute inset-0 opacity-50" />
        <div className="container-x relative text-center">
          <Reveal>
            <h2 className="mx-auto max-w-3xl text-balance font-display text-[2.1rem] leading-[1.1] sm:text-5xl">
              {d.home.finalCta.title}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-pretty leading-relaxed text-white/75">
              {d.home.finalCta.body}
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a
                href={pagePath("booking", lang)}
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-navy transition-transform hover:-translate-y-0.5"
              >
                {d.home.finalCta.cta}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={pagePath("contact", lang)}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/10"
              >
                {d.home.finalCta.secondary}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
