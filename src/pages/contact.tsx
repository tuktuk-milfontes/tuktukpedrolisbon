import {
  ArrowUpRight,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { getContent, type Lang } from "@/i18n";
import { pagePath } from "@/i18n/paths";
import { photos } from "@/lib/images";
import { site, whatsappIntro } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { PageHero } from "@/components/site/page-hero";
import { Reveal, Section } from "@/components/site/primitives";
import { ContactForm } from "@/components/site/forms";

export function ContactPage({ lang }: { lang: Lang }) {
  const d = getContent(lang);

  const cards = [
    {
      icon: Phone,
      title: d.contact.cards.phoneTitle,
      value: site.phoneDisplay,
      href: site.phoneHref,
      external: false,
    },
    {
      icon: MessageCircle,
      title: d.contact.cards.whatsappTitle,
      value: d.contact.cards.whatsappText,
      href: whatsappUrl(whatsappIntro[lang] ?? whatsappIntro["pt"]!),
      external: true,
    },
    {
      icon: Mail,
      title: d.contact.cards.emailTitle,
      value: site.email,
      href: `mailto:${site.email}`,
      external: false,
    },
    {
      icon: Instagram,
      title: d.contact.cards.instagramTitle,
      value: site.instagramHandle,
      href: site.instagramUrl,
      external: true,
    },
    {
      icon: MapPin,
      title: d.contact.cards.addressTitle,
      value: site.address.full,
      href: site.mapsUrl,
      external: true,
    },
    {
      icon: Clock,
      title: d.contact.cards.hoursTitle,
      value: d.common.hoursValue,
      href: undefined,
      external: false,
    },
  ];

  return (
    <>
      <PageHero
        kicker={d.contact.hero.kicker}
        title={d.contact.hero.title}
        intro={d.contact.hero.intro}
        imageSrc={photos.pageContactHero}
        imageAlt={d.contact.hero.title}
        placeholderLabel={d.common.placeholderPhoto}
      />

      <Section className="bg-white">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, index) => {
            const Icon = card.icon;
            const content = (
              <>
                <Icon className="h-5 w-5 text-azul" strokeWidth={1.6} />
                <h2 className="mt-4 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-navy/45">
                  {card.title}
                </h2>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-ink">{card.value}</p>
              </>
            );
            return (
              <Reveal key={card.title} delay={index * 60}>
                {card.href ? (
                  <a
                    href={card.href}
                    target={card.external ? "_blank" : undefined}
                    rel={card.external ? "noopener noreferrer" : undefined}
                    className="flex h-full flex-col rounded-xl border border-navy/12 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-navy/30"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="flex h-full flex-col rounded-xl border border-navy/12 bg-white p-6">
                    {content}
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section className="bg-mist">
        <div className="grid gap-10 md:grid-cols-12 md:gap-14">
          <Reveal className="md:col-span-5">
            <h2 className="font-display text-[1.9rem] leading-tight text-navy sm:text-3xl">
              {d.contact.map.title}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              {d.contact.map.body}
            </p>
            <p className="mt-6 text-sm font-medium text-ink">{site.address.full}</p>
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-navy/20 px-6 py-3 text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-navy transition-colors hover:bg-navy hover:text-white"
            >
              {d.common.seeOnMap}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>

          <Reveal className="md:col-span-7" delay={100}>
            <div className="overflow-hidden rounded-2xl border border-navy/12 bg-white">
              <iframe
                title={d.contact.map.title}
                src={site.mapsEmbedUrl}
                className="h-[320px] w-full border-0 md:h-[400px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid gap-10 md:grid-cols-12 md:gap-14">
          <Reveal className="md:col-span-4">
            <h2 className="font-display text-[1.9rem] leading-tight text-navy sm:text-3xl">
              {d.contact.form.title}
            </h2>
            <p className="mt-4 text-[0.88rem] leading-relaxed text-muted-foreground">
              {d.contact.form.intro}
            </p>
            <a
              href={pagePath("booking", lang)}
              className="mt-6 inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-azul"
            >
              {d.contact.cta.cta}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Reveal>

          <Reveal className="md:col-span-8" delay={100}>
            <div className="rounded-2xl border border-navy/12 bg-white p-6 md:p-8">
              <ContactForm lang={lang} />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
