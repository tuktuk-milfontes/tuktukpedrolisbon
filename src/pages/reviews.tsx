import { ArrowUpRight, Quote, Star } from "lucide-react";

import { getContent, type Lang } from "@/i18n";
import { pagePath } from "@/i18n/paths";
import { photos } from "@/lib/images";
import { site } from "@/lib/site";
import { PageHero } from "@/components/site/page-hero";
import { Eyebrow, Reveal, Section } from "@/components/site/primitives";

export function ReviewsPage({ lang }: { lang: Lang }) {
  const d = getContent(lang);

  return (
    <>
      <PageHero
        kicker={d.reviews.hero.kicker}
        title={d.reviews.hero.title}
        intro={d.reviews.hero.intro}
        imageSrc={photos.pageReviewsHero}
        imageAlt={d.reviews.hero.title}
        placeholderLabel={d.common.placeholderPhoto}
      />

      <Section className="bg-white">
        <div className="grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <div className="flex h-full flex-col justify-center rounded-2xl border border-navy/12 bg-sand p-8 md:p-10">
              <Quote aria-hidden className="h-8 w-8 text-gold" />
              <p className="mt-5 font-display text-[4rem] leading-none text-navy md:text-[5rem]">
                {site.reviews.rating.toFixed(1).replace(".", ",")}
              </p>
              <div className="mt-4 flex gap-1.5" aria-hidden>
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-5 w-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-5 text-sm text-muted-foreground">
                {d.reviews.panel.ratingLabel} · {site.reviews.count}{" "}
                {d.reviews.panel.countLabel.toLowerCase()}
              </p>
              <p className="mt-6 border-t border-navy/10 pt-4 text-[0.7rem] uppercase tracking-[0.12em] text-navy/40">
                {d.labels.reviewsNote}
              </p>
            </div>
          </Reveal>

          <Reveal className="md:col-span-5" delay={100}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-navy/12 bg-white p-8">
              <div>
                <Eyebrow>{d.reviews.panel.platformLabel}</Eyebrow>
                <p className="mt-3 font-display text-2xl text-navy">
                  {d.reviews.panel.platformValue}
                </p>
                <p className="mt-4 text-[0.85rem] leading-relaxed text-muted-foreground">
                  {d.reviews.policy.body[0]}
                </p>
              </div>
              <a
                href={site.social.google}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-azul"
              >
                {d.reviews.panel.cta}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-mist">
        <div className="grid gap-10 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-4">
            <Eyebrow>{d.reviews.policy.title}</Eyebrow>
            <h2 className="mt-4 text-balance font-display text-[1.8rem] leading-tight text-navy sm:text-3xl">
              {d.reviews.policy.title}
            </h2>
          </Reveal>
          <Reveal className="md:col-span-8" delay={100}>
            <div className="space-y-4">
              {d.reviews.policy.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-pretty leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <section className="relative overflow-hidden bg-azul py-20 text-white md:py-24">
        <div aria-hidden className="pattern-diag absolute inset-0 opacity-50" />
        <div className="container-x relative text-center">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-balance font-display text-[1.9rem] leading-tight sm:text-4xl">
              {d.reviews.cta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-white/75">{d.reviews.cta.body}</p>
            <a
              href={pagePath("booking", lang)}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-navy transition-transform hover:-translate-y-0.5"
            >
              {d.reviews.cta.cta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
