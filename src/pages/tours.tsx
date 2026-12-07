import { ArrowUpRight, Check } from "lucide-react";

import { getContent, type Lang } from "@/i18n";
import { pagePath } from "@/i18n/paths";
import { photos } from "@/lib/images";
import { PageHero } from "@/components/site/page-hero";
import {
  Eyebrow,
  Photo,
  Reveal,
  Section,
  SectionHeading,
} from "@/components/site/primitives";
import { CustomForm } from "@/components/site/forms";

/* ------------------------------------------------------------------ */
/* Tours index                                                        */
/* ------------------------------------------------------------------ */

export function ToursIndexPage({ lang }: { lang: Lang }) {
  const d = getContent(lang);

  const cards = [
    {
      key: "tourAlfama" as const,
      name: d.tours.alfama.title,
      summary: d.tours.alfama.intro,
      duration: "1h30",
      price: `150 €`,
      image: photos.tourAlfamaHero,
      alt: d.tours.alfama.imageAlt,
      featured: true,
    },
    {
      key: "tourCustom" as const,
      name: d.tours.custom.title,
      summary: d.tours.custom.intro,
      duration: d.tours.index.onRequest,
      price: d.tours.index.onRequest,
      image: photos.tourCustomHero,
      alt: d.tours.custom.imageAlt,
      featured: false,
    },
    {
      key: "tourSpecial" as const,
      name: d.tours.special.title,
      summary: d.tours.special.intro,
      duration: d.tours.index.onRequest,
      price: d.tours.index.onRequest,
      image: photos.tourSpecialHero,
      alt: d.tours.special.imageAlt,
      featured: false,
    },
  ];

  return (
    <>
      <PageHero
        kicker={d.tours.index.kicker}
        title={d.tours.index.title}
        intro={d.tours.index.intro}
        imageSrc={photos.toursHero}
        imageAlt={d.home.featured.imageAlt}
        placeholderLabel={d.common.placeholderPhoto}
      />

      <Section className="bg-white">
        <div className="grid gap-6 lg:grid-cols-3">
          {cards.map((card, index) => (
            <Reveal key={card.key} delay={index * 90}>
              <article
                className={
                  card.featured
                    ? "flex h-full flex-col overflow-hidden rounded-2xl border border-navy bg-navy text-white"
                    : "flex h-full flex-col overflow-hidden rounded-2xl border border-navy/12 bg-white"
                }
              >
                <Photo
                  src={card.image}
                  alt={card.alt}
                  label={d.common.placeholderPhoto}
                  className="h-56 w-full"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h2
                    className={
                      card.featured
                        ? "font-display text-2xl leading-tight"
                        : "font-display text-2xl leading-tight text-navy"
                    }
                  >
                    {card.name}
                  </h2>
                  <p
                    className={
                      card.featured
                        ? "mt-3 flex-1 text-[0.88rem] leading-relaxed text-white/70"
                        : "mt-3 flex-1 text-[0.88rem] leading-relaxed text-muted-foreground"
                    }
                  >
                    {card.summary}
                  </p>

                  <dl
                    className={
                      card.featured
                        ? "mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-4"
                        : "mt-6 grid grid-cols-2 gap-3 border-t border-navy/10 pt-4"
                    }
                  >
                    <div>
                      <dt className={card.featured ? "text-[0.6rem] uppercase tracking-[0.16em] text-white/40" : "text-[0.6rem] uppercase tracking-[0.16em] text-navy/40"}>
                        {d.common.duration}
                      </dt>
                      <dd className="mt-1 text-sm">{card.duration}</dd>
                    </div>
                    <div>
                      <dt className={card.featured ? "text-[0.6rem] uppercase tracking-[0.16em] text-white/40" : "text-[0.6rem] uppercase tracking-[0.16em] text-navy/40"}>
                        {d.common.price}
                      </dt>
                      <dd className="mt-1 text-sm">{card.price}</dd>
                    </div>
                  </dl>

                  <a
                    href={pagePath(card.key, lang)}
                    className={
                      card.featured
                        ? "mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-navy"
                        : "mt-6 inline-flex items-center gap-2 rounded-full border border-navy/20 px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:bg-navy hover:text-white"
                    }
                  >
                    {d.tours.index.cardCta}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <section className="relative overflow-hidden bg-azul py-20 text-white md:py-24">
        <div aria-hidden className="pattern-diag absolute inset-0 opacity-50" />
        <div className="container-x relative text-center">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-balance font-display text-[1.9rem] leading-tight sm:text-4xl">
              {d.home.finalCta.title}
            </h2>
            <a
              href={pagePath("booking", lang)}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-navy transition-transform hover:-translate-y-0.5"
            >
              {d.nav.bookNow}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Custom experiences                                                 */
/* ------------------------------------------------------------------ */

export function CustomTourPage({ lang }: { lang: Lang }) {
  const d = getContent(lang);

  return (
    <>
      <PageHero
        kicker={d.tours.custom.kicker}
        title={d.tours.custom.title}
        intro={d.tours.custom.intro}
        imageSrc={photos.tourCustomHero}
        imageAlt={d.tours.custom.imageAlt}
        placeholderLabel={d.common.placeholderPhoto}
      />

      <Section className="bg-white">
        <div className="grid gap-10 md:grid-cols-3">
          {d.tours.custom.points.map((point, index) => (
            <Reveal key={point.title} delay={index * 80}>
              <div className="border-t-2 border-navy/15 pt-4">
                <h2 className="font-display text-xl text-navy">{point.title}</h2>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-muted-foreground">
                  {point.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-mist">
        <div className="grid gap-10 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-4">
            <Eyebrow>{d.tours.custom.kicker}</Eyebrow>
            <h2 className="mt-4 text-balance font-display text-[1.8rem] leading-tight text-navy sm:text-3xl">
              {d.tours.custom.formTitle}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              {d.tours.custom.formIntro}
            </p>
          </Reveal>

          <Reveal className="md:col-span-8" delay={100}>
            <div className="rounded-2xl border border-navy/12 bg-white p-6 md:p-8">
              <CustomForm lang={lang} />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Special experiences                                                */
/* ------------------------------------------------------------------ */

export function SpecialToursPage({ lang }: { lang: Lang }) {
  const d = getContent(lang);

  return (
    <>
      <PageHero
        kicker={d.tours.special.kicker}
        title={d.tours.special.title}
        intro={d.tours.special.intro}
        imageSrc={photos.tourSpecialHero}
        imageAlt={d.tours.special.imageAlt}
        placeholderLabel={d.common.placeholderPhoto}
      />

      <Section className="bg-white">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {d.tours.special.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <article className="h-full rounded-xl border border-navy/12 bg-white p-6 transition-colors hover:border-navy/30">
                <span className="font-display text-3xl text-navy/15">0{index + 1}</span>
                <h2 className="mt-3 font-display text-xl leading-snug text-navy">{item.title}</h2>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-10 flex items-start gap-3 rounded-xl border border-navy/12 bg-mist p-5">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-azul" />
            <p className="text-[0.82rem] leading-relaxed text-muted-foreground">
              {d.tours.special.note}
            </p>
          </div>
        </Reveal>
      </Section>

      <section className="relative overflow-hidden bg-navy py-20 text-white md:py-24">
        <div aria-hidden className="pattern-diag absolute inset-0 opacity-60" />
        <div className="container-x relative text-center">
          <Reveal>
            <SectionHeading title={d.tours.special.title} tone="light" align="center" />
            <a
              href={pagePath("contact", lang)}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-navy transition-transform hover:-translate-y-0.5"
            >
              {d.tours.special.cta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
