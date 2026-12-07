import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ImageIcon, X } from "lucide-react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Reveal on scroll                                                     */
/* ------------------------------------------------------------------ */

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "header" | "figure";
  delay?: number;
};

/**
 * Fades content in when it enters the viewport. A safety timer reveals
 * everything after 1.6s so content can never stay invisible if the observer
 * never fires (old browsers, unexpected layout).
 */
export function Reveal({ children, className, as = "div", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const Tag = as as "div";

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      node.classList.add("is-visible");
      return;
    }

    const reveal = () => node.classList.add("is-visible");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal();
            observer.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    observer.observe(node);
    const safety = window.setTimeout(reveal, 1600);

    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      className={cn("reveal", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export function Section({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("py-20 md:py-28", className)}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("eyebrow flex items-center gap-3 text-azul", className)}>
      <span aria-hidden className="h-px w-8 bg-current opacity-40" />
      {children}
    </p>
  );
}

export function SectionHeading({
  kicker,
  title,
  body,
  align = "left",
  tone = "dark",
  className,
}: {
  kicker?: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {kicker ? (
        <Eyebrow className={cn(tone === "light" && "text-azul-soft")}>{kicker}</Eyebrow>
      ) : null}
      <h2
        className={cn(
          "mt-4 text-balance text-[2rem] leading-[1.1] sm:text-4xl md:text-[2.75rem]",
          tone === "light" ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>
      {body ? (
        <p
          className={cn(
            "mt-5 text-pretty text-base leading-relaxed md:text-lg",
            tone === "light" ? "text-white/75" : "text-muted-foreground",
          )}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Photo with placeholder                                              */
/* ------------------------------------------------------------------ */

type PhotoProps = {
  src?: string | undefined;
  alt: string;
  /** Localised "placeholder" label, shown only while no photo is supplied. */
  label: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  arch?: boolean;
  /** Small caption under the placeholder, e.g. what photo is needed. */
  hint?: string;
};

/**
 * Renders the real photograph when available, otherwise a labelled placeholder
 * built from CSS — never a broken image, never someone else's tuk-tuk passed
 * off as the operator's vehicle.
 */
export function Photo({
  src,
  alt,
  label,
  className,
  imgClassName,
  priority = false,
  arch = false,
  hint,
}: PhotoProps) {
  if (src) {
    return (
      <div className={cn("overflow-hidden", arch && "arch", className)}>
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={cn("h-full w-full object-cover", imgClassName)}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${alt} — ${label}`}
      className={cn(
        "photo-ph relative flex items-center justify-center overflow-hidden",
        arch && "arch",
        className,
      )}
    >
      <div
        aria-hidden
        className="pattern-diag absolute inset-0 opacity-60"
      />
      <div aria-hidden className="absolute inset-3 rounded-[inherit] border border-white/15" />
      <div className="relative z-10 flex max-w-[75%] flex-col items-center gap-2 px-4 text-center">
        <ImageIcon aria-hidden className="h-6 w-6 text-white/45" strokeWidth={1.4} />
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-white/70">
          {label}
        </p>
        {hint ? (
          <p className="text-[0.7rem] leading-snug text-white/45">{hint}</p>
        ) : null}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Marquee                                                             */
/* ------------------------------------------------------------------ */

export function Marquee({
  words,
  className,
}: {
  words: readonly string[];
  className?: string;
}) {
  const row = [...words, ...words];
  return (
    <div
      className={cn(
        "relative overflow-hidden border-y border-navy/10 bg-white py-5",
        className,
      )}
      aria-hidden
    >
      <div className="marquee-track items-center">
        {row.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="flex items-center whitespace-nowrap font-display text-2xl italic text-navy/70 md:text-3xl"
          >
            {word}
            <span className="mx-6 text-gold md:mx-9">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Lightbox                                                            */
/* ------------------------------------------------------------------ */

export type LightboxItem = { src?: string | undefined; alt: string };

export function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
  label,
}: {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onNavigate: (next: number) => void;
  label: string;
}) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (index === null) return;
    setLoaded(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNavigate((index + 1) % items.length);
      if (event.key === "ArrowLeft") onNavigate((index - 1 + items.length) % items.length);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [index, items.length, onClose, onNavigate]);

  if (index === null) return null;
  const current = items[index];
  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-deep/95 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={label}
        className="absolute right-4 top-4 z-10 rounded-full border border-white/25 p-2 text-white transition-colors hover:bg-white/10"
      >
        <X className="h-5 w-5" />
      </button>

      <button
        type="button"
        aria-label="Anterior"
        onClick={(event) => {
          event.stopPropagation();
          onNavigate((index - 1 + items.length) % items.length);
        }}
        className="absolute left-2 z-10 rounded-full border border-white/25 p-3 text-white transition-colors hover:bg-white/10 md:left-6"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <figure
        className="flex max-h-[86vh] w-full max-w-5xl flex-col items-center gap-3"
        onClick={(event) => event.stopPropagation()}
      >
        {current.src ? (
          <img
            src={current.src}
            alt={current.alt}
            onLoad={() => setLoaded(true)}
            className={cn(
              "max-h-[76vh] w-auto max-w-full object-contain transition-opacity duration-300",
              loaded ? "opacity-100" : "opacity-0",
            )}
          />
        ) : (
          <Photo
            alt={current.alt}
            label={label}
            className="h-[52vh] w-full max-w-3xl"
          />
        )}
        <figcaption className="text-center text-sm text-white/70">{current.alt}</figcaption>
      </figure>

      <button
        type="button"
        aria-label="Seguinte"
        onClick={(event) => {
          event.stopPropagation();
          onNavigate((index + 1) % items.length);
        }}
        className="absolute right-2 z-10 rounded-full border border-white/25 p-3 text-white transition-colors hover:bg-white/10 md:right-6"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
