import { Photo } from "./primitives";
import { cn } from "@/lib/utils";

/**
 * Header band for interior pages: navy panel on the left, arched photograph
 * on the right. Falls back to a labelled placeholder until real photos exist.
 */
export function PageHero({
  kicker,
  title,
  intro,
  imageSrc,
  imageAlt,
  placeholderLabel,
  className,
}: {
  kicker: string;
  title: string;
  intro?: string;
  imageSrc?: string | undefined;
  imageAlt: string;
  placeholderLabel: string;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden bg-navy pt-[68px] text-white md:pt-[76px]", className)}>
      <div aria-hidden className="pattern-diag absolute inset-0 opacity-60" />
      <div
        aria-hidden
        className="absolute -right-32 -top-24 h-[420px] w-[420px] rounded-full bg-azul/25 blur-3xl"
      />

      <div className="container-x relative grid items-center gap-10 py-14 md:grid-cols-12 md:gap-14 md:py-20">
        <div className="md:col-span-6 rise rise-1">
          <p className="eyebrow flex items-center gap-3 text-azul-soft">
            <span aria-hidden className="h-px w-8 bg-current opacity-40" />
            {kicker}
          </p>
          <h1 className="mt-5 text-balance text-[2.15rem] leading-[1.06] sm:text-[2.75rem] md:text-[3.1rem]">
            {title}
          </h1>
          {intro ? (
            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-white/70">
              {intro}
            </p>
          ) : null}
        </div>

        <div className="md:col-span-6 rise rise-2">
          <Photo
            src={imageSrc}
            alt={imageAlt}
            label={placeholderLabel}
            arch
            priority
            className="h-[240px] w-full sm:h-[320px] md:h-[380px]"
          />
        </div>
      </div>
    </section>
  );
}
