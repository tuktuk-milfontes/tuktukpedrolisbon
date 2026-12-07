import { ArrowUpRight, Banknote, CreditCard, Info } from "lucide-react";

import { getContent, type Lang } from "@/i18n";
import { pagePath } from "@/i18n/paths";
import { photos } from "@/lib/images";
import { PageHero } from "@/components/site/page-hero";
import { Reveal, Section } from "@/components/site/primitives";
import { BookingForm } from "@/components/site/forms";

export function BookingPage({ lang }: { lang: Lang }) {
  const d = getContent(lang);

  return (
    <>
      <PageHero
        kicker={d.booking.hero.kicker}
        title={d.booking.hero.title}
        intro={d.booking.hero.intro}
        imageSrc={photos.pageBookingHero}
        imageAlt={d.booking.hero.title}
        placeholderLabel={d.common.placeholderPhoto}
      />

      <Section className="bg-white">
        <div className="grid gap-10 md:grid-cols-12 md:gap-14">
          <Reveal className="md:col-span-7">
            <h2 className="font-display text-2xl text-navy sm:text-3xl">
              {d.booking.form.title}
            </h2>
            <p className="mt-3 text-[0.88rem] text-muted-foreground">{d.booking.form.intro}</p>
            <div className="mt-8">
              <BookingForm lang={lang} />
            </div>
          </Reveal>

          <Reveal className="md:col-span-5" delay={120}>
            <aside className="space-y-5">
              <div className="rounded-2xl border border-navy/12 bg-mist p-6">
                <h2 className="font-display text-xl text-navy">{d.booking.conditions.title}</h2>
                <dl className="mt-5 space-y-4">
                  {d.booking.conditions.items.map((item) => (
                    <div key={item.title}>
                      <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-navy/45">
                        {item.title}
                      </dt>
                      <dd className="mt-1 text-[0.85rem] leading-relaxed text-muted-foreground">
                        {item.text}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-2xl border border-navy/12 bg-white p-6">
                <h2 className="flex items-center gap-2 font-display text-xl text-navy">
                  <CreditCard className="h-4 w-4 text-azul" />
                  {d.booking.payment.title}
                </h2>
                <ul className="mt-4 grid gap-2">
                  {d.booking.payment.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-[0.85rem] text-ink">
                      <Banknote className="h-3.5 w-3.5 text-azul/70" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[0.75rem] leading-relaxed text-muted-foreground">
                  {d.booking.payment.note}
                </p>
              </div>

              <div className="rounded-2xl border border-navy/12 bg-sand p-6">
                <h2 className="font-display text-xl text-navy">{d.booking.children.title}</h2>
                <p className="mt-3 text-[0.85rem] leading-relaxed text-muted-foreground">
                  {d.booking.children.body}
                </p>
              </div>

              <div className="flex items-start gap-2 rounded-xl border border-navy/10 p-4">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy/35" />
                <p className="text-[0.72rem] leading-relaxed text-muted-foreground">
                  {d.booking.images}
                </p>
              </div>
            </aside>
          </Reveal>
        </div>
      </Section>

      <section className="relative overflow-hidden bg-navy py-16 text-white md:py-20">
        <div aria-hidden className="pattern-diag absolute inset-0 opacity-60" />
        <div className="container-x relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <Reveal>
            <h2 className="max-w-lg text-balance font-display text-[1.6rem] leading-tight sm:text-3xl">
              {d.home.guide.title}
            </h2>
            <p className="mt-3 max-w-md text-[0.9rem] text-white/70">{d.home.finalCta.body}</p>
          </Reveal>
          <Reveal delay={80}>
            <a
              href={pagePath("contact", lang)}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/10"
            >
              {d.nav.contact}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
