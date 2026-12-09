import { ArrowUpRight } from "lucide-react";

import { getContent, type Lang } from "@/i18n";
import { pagePath } from "@/i18n/paths";
import { photos } from "@/lib/images";
import { PageHero } from "@/components/site/page-hero";
import { Eyebrow, Photo, Reveal, Section, SectionHeading } from "@/components/site/primitives";

export function AboutPage({ lang }: { lang: Lang }) {
  const d = getContent(lang);

  return (
    <>
      <PageHero
        kicker={d.about.hero.kicker}
        title={d.about.hero.title}
        intro={d.about.hero.intro}
        imageSrc={photos.aboutHero}
        imageAlt={d.about.hero.imageAlt}
        placeholderLabel={d.common.placeholderPhoto}
      />

      <Section className="bg-white">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-6">
            <Eyebrow>{d.about.story.title}</Eyebrow>
            <div className="mt-6 space-y-4">
              {d.about.story.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)} className="text-pretty leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal className="md:col-span-6" delay={100}>
            <div className="w-full overflow-hidden rounded-2xl border border-navy/12 bg-white">
              {photos.aboutStory ? (
                <img
                  src={photos.aboutStory}
                  alt={d.home.guide.imageAlt}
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
        </div>
      </Section>

      <Section className="bg-mist">
        <Reveal>
          <SectionHeading title={d.about.values.title} align="center" />
        </Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {d.about.values.items.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <div className="h-full rounded-xl border border-navy/12 bg-white p-6">
                <span className="font-display text-3xl text-navy/15">0{index + 1}</span>
                <h3 className="mt-3 font-display text-lg text-navy">{item.title}</h3>
                <p className="mt-2 text-[0.83rem] leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid gap-10 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <Eyebrow>{d.about.certification.title}</Eyebrow>
            <h2 className="mt-4 text-balance font-display text-[1.9rem] leading-tight text-navy sm:text-4xl">
              {d.about.certification.title}
            </h2>
            <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
              {d.about.certification.body}
            </p>
          </Reveal>

          <Reveal className="md:col-span-7" delay={100}>
            <div className="w-full overflow-hidden rounded-2xl border border-navy/12 bg-white">
              {photos.aboutCertification ? (
                <img
                  src={photos.aboutCertification}
                  alt="Certificado de guia local"
                  className="w-full object-contain"
                />
              ) : (
                <div className="flex h-[300px] w-full items-center justify-center bg-navy/5 text-navy/40">
                  {d.common.placeholderPhoto}
                </div>
              )}
            </div>
            <div className="mt-6 overflow-hidden rounded-2xl border border-navy/12">
              <dl className="divide-y divide-navy/10">
                {d.about.certification.items.map((item) => (
                  <div key={item.term} className="flex flex-col gap-1 bg-white px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-navy/45">
                      {item.term}
                    </dt>
                    <dd className="text-sm text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </Section>

      <section className="relative overflow-hidden bg-navy py-20 text-white md:py-24">
        <div aria-hidden className="pattern-diag absolute inset-0 opacity-60" />
        <div className="container-x relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <Reveal>
            <h2 className="max-w-xl text-balance font-display text-[1.9rem] leading-tight sm:text-4xl">
              {d.about.cta.title}
            </h2>
            <p className="mt-4 max-w-lg text-white/70">{d.about.cta.body}</p>
          </Reveal>
          <Reveal delay={80}>
            <a
              href={pagePath("tours", lang)}
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-navy transition-transform hover:-translate-y-0.5"
            >
              {d.about.cta.cta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
