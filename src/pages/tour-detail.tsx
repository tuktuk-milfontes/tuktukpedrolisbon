import { ArrowUpRight, Check, X } from "lucide-react";

import { getContent, type Lang } from "@/i18n";
import { pagePath } from "@/i18n/paths";
import { photos } from "@/lib/images";
import { PageHero } from "@/components/site/page-hero";
import { Eyebrow, Photo, Reveal, Section } from "@/components/site/primitives";

export function TourDetailPage({ lang }: { lang: Lang }) {
  const d = getContent(lang);
  const tour = d.tours.alfama;

  return (
    <>
      <PageHero
        kicker={tour.kicker}
        title={tour.title}
        intro={tour.intro}
        imageSrc={photos.tourAlfamaHero}
        imageAlt={tour.imageAlt}
        placeholderLabel={d.common.placeholderPhoto}
      />

      {/* Price + facts */}
      <section className="border-b border-navy/10 bg-white">
        <div className="container-x grid gap-8 py-10 md:grid-cols-12 md:py-12">
          <div className="md:col-span-4">
            <p className="text-[0.65rem] uppercase tracking-[0.18em] text-navy/45">
              {d.common.price}
            </p>
            <p className="mt-2 font-display text-5xl leading-none text-navy">
              {tour.price}
              <span className="ml-1 text-2xl">{tour.currency}</span>
            </p>
            <p className="mt-3 max-w-[22ch] text-[0.75rem] leading-relaxed text-muted-foreground">
              {tour.priceNote}
            </p>
          </div>

          <dl className="grid gap-x-8 gap-y-4 md:col-span-8 md:grid-cols-3">
            {tour.facts.map((fact) => (
              <div key={fact.term}>
                <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-navy/40">
                  {fact.term}
                </dt>
                <dd className="mt-1 text-sm text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Overview */}
      <Section className="bg-white">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-7">
            <Eyebrow>{tour.overview.title}</Eyebrow>
            <h2 className="mt-4 text-balance font-display text-[1.9rem] leading-tight text-navy sm:text-4xl">
              {tour.title}
            </h2>
            <div className="mt-6 space-y-4">
              {tour.overview.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-pretty leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal className="md:col-span-5" delay={100}>
            <Photo
              src={photos.featured}
              alt={tour.imageAlt}
              label={d.common.placeholderPhoto}
              arch
              className="h-[320px] w-full sm:h-[400px]"
            />
          </Reveal>
        </div>
      </Section>

      {/* Itinerary */}
      <Section className="bg-mist">
        <Reveal>
          <Eyebrow>{tour.itinerary.title}</Eyebrow>
          <h2 className="mt-4 font-display text-[1.9rem] leading-tight text-navy sm:text-4xl">
            {tour.itinerary.title}
          </h2>
        </Reveal>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tour.itinerary.stops.map((stop, index) => (
            <Reveal key={stop.name} delay={index * 80}>
              <li className="h-full rounded-xl border border-navy/12 bg-white p-5">
                <span className="font-display text-2xl text-navy/20">0{index + 1}</span>
                <h3 className="mt-2 font-display text-lg text-navy">{stop.name}</h3>
                <p className="mt-1.5 text-[0.82rem] leading-relaxed text-muted-foreground">
                  {stop.text}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>

        <Reveal>
          <p className="mt-6 max-w-2xl text-[0.75rem] leading-relaxed text-muted-foreground/85">
            {tour.itinerary.note}
          </p>
        </Reveal>
      </Section>

      {/* Included / not included */}
      <Section className="bg-white">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <Reveal>
            <h2 className="font-display text-2xl text-navy">{tour.included.title}</h2>
            <ul className="mt-5 space-y-3">
              {tour.included.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.88rem] text-ink">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-azul" strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={100}>
            <h2 className="font-display text-2xl text-navy">{tour.notIncluded.title}</h2>
            <ul className="mt-5 space-y-3">
              {tour.notIncluded.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.88rem] text-muted-foreground">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-navy/30" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-navy py-20 text-white md:py-28">
        <div aria-hidden className="pattern-diag absolute inset-0 opacity-60" />
        <div className="container-x relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <Reveal>
            <h2 className="max-w-xl text-balance font-display text-[1.9rem] leading-tight sm:text-4xl">
              {d.home.finalCta.title}
            </h2>
            <p className="mt-4 max-w-lg text-white/70">{d.home.finalCta.body}</p>
          </Reveal>
          <Reveal delay={80}>
            <div className="flex flex-wrap gap-3">
              <a
                href={pagePath("booking", lang)}
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-navy transition-transform hover:-translate-y-0.5"
              >
                {tour.cta}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={pagePath("contact", lang)}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/10"
              >
                {d.nav.contact}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
