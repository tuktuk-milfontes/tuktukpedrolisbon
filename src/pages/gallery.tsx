import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";

import { getContent, type Lang } from "@/i18n";
import { pagePath } from "@/i18n/paths";
import { galleryLayout, photos } from "@/lib/images";
import { cn } from "@/lib/utils";
import { PageHero } from "@/components/site/page-hero";
import {
  Lightbox,
  Photo,
  Reveal,
  Section,
  type LightboxItem,
} from "@/components/site/primitives";

export function GalleryPage({ lang }: { lang: Lang }) {
  const d = getContent(lang);
  const [index, setIndex] = useState<number | null>(null);

  // Flatten every category into one list so the lightbox can page through all.
  const flat: LightboxItem[] = d.gallery.categories.flatMap((category) =>
    category.items.map((item, itemIndex) => {
      const layout = galleryLayout[category.id];
      const key = layout?.keys[itemIndex];
      return {
        src: key ? photos[key] : undefined,
        alt: item.alt,
      };
    }),
  );

  let offset = 0;

  return (
    <>
      <PageHero
        kicker={d.gallery.hero.kicker}
        title={d.gallery.hero.title}
        intro={d.gallery.hero.intro}
        imageSrc={photos.pageGalleryHero}
        imageAlt={d.gallery.hero.title}
        placeholderLabel={d.common.placeholderPhoto}
      />

      {d.gallery.categories.map((category) => {
        const start = offset;
        offset += category.items.length;
        const spans = galleryLayout[category.id]?.spans ?? [];

        return (
          <Section key={category.id} className="border-b border-navy/8 bg-white last:border-0">
            <Reveal>
              <div className="flex items-end justify-between gap-4">
                <h2 className="font-display text-2xl text-navy sm:text-3xl">{category.label}</h2>
                <span className="text-[0.68rem] uppercase tracking-[0.16em] text-navy/35">
                  {String(category.items.length).padStart(2, "0")}
                </span>
              </div>
            </Reveal>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {category.items.map((item, itemIndex) => {
                const layout = galleryLayout[category.id];
                const key = layout?.keys[itemIndex];
                const span = spans[itemIndex] ?? "wide";
                return (
                  <Reveal key={item.alt} delay={itemIndex * 70}>
                    <button
                      type="button"
                      onClick={() => setIndex(start + itemIndex)}
                      aria-label={item.alt}
                      className="group block w-full overflow-hidden rounded-lg"
                    >
                      <Photo
                        src={key ? photos[key] : undefined}
                        alt={item.alt}
                        label={d.common.placeholderPhoto}
                        className={cn(
                          "w-full transition-transform duration-500 group-hover:scale-[1.03]",
                          span === "tall" ? "h-80" : "h-60",
                        )}
                      />
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </Section>
        );
      })}

      <Section className="bg-mist">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-navy/12 bg-white p-8 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-white">
                <Play className="h-4 w-4" />
              </span>
              <div>
                <h2 className="font-display text-xl text-navy">{d.gallery.videoTitle}</h2>
                <p className="mt-1 text-[0.85rem] text-muted-foreground">{d.gallery.videoBody}</p>
              </div>
            </div>
            <a
              href={pagePath("booking", lang)}
              className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-azul"
            >
              {d.gallery.cta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <Reveal>
          <p className="mt-6 text-[0.72rem] leading-relaxed text-muted-foreground">
            {d.gallery.note}
          </p>
        </Reveal>
      </Section>

      <Lightbox
        items={flat}
        index={index}
        onClose={() => setIndex(null)}
        onNavigate={setIndex}
        label={d.nav.close}
      />
    </>
  );
}
