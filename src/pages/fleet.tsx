import { ArrowUpRight, Check } from "lucide-react";

import { getContent, type Lang } from "@/i18n";
import { pagePath } from "@/i18n/paths";
import { photos } from "@/lib/images";
import { PageHero } from "@/components/site/page-hero";
import { Eyebrow, Photo, Reveal, Section } from "@/components/site/primitives";

export function FleetPage({ lang }: { lang: Lang }) {
  const d = getContent(lang);

  return (
    <>
      <PageHero
        kicker={d.fleet.hero.kicker}
        title={d.fleet.hero.title}
        intro={d.fleet.hero.intro}
        imageSrc={photos.fleetHero}
        imageAlt={d.fleet.hero.imageAlt}
        placeholderLabel={d.common.placeholderPhoto}
      />

      <Section className="bg-white">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <Eyebrow>{d.fleet.specs.title}</Eyebrow>
            <h2 className="mt-4 font-display text-[1.9rem] leading-tight text-navy sm:text-4xl">
              {d.fleet.specs.title}
            </h2>
            <div className="mt-6 overflow-hidden rounded-2xl border border-navy/12">
              <dl className="divide-y divide-navy/10">
                {d.fleet.specs.items.map((item) => (
                  <div key={item.term} className="flex items-center justify-between gap-4 bg-white px-5 py-3.5">
                    <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-navy/45">
                      {item.term}
                    </dt>
                    <dd className="text-right text-sm text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal className="md:col-span-7" delay={100}>
            <Photo
              src={photos.fleetInterior}
              alt={d.fleet.comfort.imageAlt}
              label={d.common.placeholderPhoto}
              arch
              className="h-[340px] w-full sm:h-[460px]"
            />
          </Reveal>
        </div>
      </Section>

      <Section className="bg-mist">
        <div className="grid gap-10 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <Eyebrow>{d.fleet.comfort.kicker}</Eyebrow>
            <h2 className="mt-4 text-balance font-display text-[1.9rem] leading-tight text-navy sm:text-4xl">
              {d.fleet.comfort.title}
            </h2>
            <div className="mt-5 space-y-4">
              {d.fleet.comfort.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-pretty leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal className="md:col-span-7" delay={100}>
            <ul className="grid gap-4 sm:grid-cols-3">
              {d.fleet.comfort.items.map((item) => (
                <li key={item.title} className="rounded-xl border border-navy/12 bg-white p-5">
                  <Check className="h-4 w-4 text-azul" strokeWidth={2.5} />
                  <h3 className="mt-3 font-display text-lg text-navy">{item.title}</h3>
                  <p className="mt-1.5 text-[0.82rem] leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-6 rounded-xl border border-navy/12 bg-white p-5">
              <h3 className="font-display text-lg text-navy">{d.fleet.maintenance.title}</h3>
              <p className="mt-2 text-[0.85rem] leading-relaxed text-muted-foreground">
                {d.fleet.maintenance.body}
              </p>
              <p className="mt-3 text-[0.7rem] uppercase tracking-[0.12em] text-navy/40">
                {d.fleet.maintenance.note}
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <section className="relative overflow-hidden bg-navy py-20 text-white md:py-24">
        <div aria-hidden className="pattern-diag absolute inset-0 opacity-60" />
        <div className="container-x relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <Reveal>
            <h2 className="max-w-xl text-balance font-display text-[1.9rem] leading-tight sm:text-4xl">
              {d.fleet.cta.title}
            </h2>
            <p className="mt-4 max-w-lg text-white/70">{d.fleet.cta.body}</p>
          </Reveal>
          <Reveal delay={80}>
            <a
              href={pagePath("booking", lang)}
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-navy transition-transform hover:-translate-y-0.5"
            >
              {d.fleet.cta.cta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
