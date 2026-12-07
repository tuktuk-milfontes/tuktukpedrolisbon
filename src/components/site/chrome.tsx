import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { site, whatsappIntro } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { langs, getContent, type Lang } from "@/i18n";
import { navPages, pagePath, paths, type NavPageKey, type PageKey } from "@/i18n/paths";

/* ------------------------------------------------------------------ */
/* Logo                                                                */
/* ------------------------------------------------------------------ */

function Wordmark({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className="flex flex-col leading-none">
      <span
        className={cn(
          "font-display text-[1.35rem] tracking-tight",
          tone === "light" ? "text-white" : "text-navy",
        )}
      >
        Tuktukpedro<span className="italic">lisbon</span>
      </span>
      <span
        className={cn(
          "mt-1 text-[0.5rem] font-semibold uppercase tracking-[0.34em]",
          tone === "light" ? "text-white/60" : "text-navy/50",
        )}
      >
        Premium Private Tours
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Language switcher                                                   */
/* ------------------------------------------------------------------ */

export function LanguageSwitcher({
  page,
  lang,
  tone = "dark",
  className,
}: {
  page: PageKey;
  lang: Lang;
  tone?: "dark" | "light";
  className?: string;
}) {
  const d = getContent(lang);
  return (
    <nav aria-label={d.nav.language} className={cn("flex items-center gap-1", className)}>
      {langs.map((code) => {
        const active = code === lang;
        return (
          <a
            key={code}
            href={paths[code][page]}
            hrefLang={code}
            aria-current={active ? "true" : undefined}
            className={cn(
              "rounded-full px-2 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] transition-colors",
              active
                ? tone === "light"
                  ? "bg-white text-navy"
                  : "bg-navy text-white"
                : tone === "light"
                  ? "text-white/60 hover:text-white"
                  : "text-navy/50 hover:text-navy",
            )}
          >
            {getContent(code).langShort}
          </a>
        );
      })}
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                             */
/* ------------------------------------------------------------------ */

export function SiteHeader({ page, lang }: { page: PageKey; lang: Lang }) {
  const d = getContent(lang);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const overHero = page === "home";
  const solid = !overHero || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const tone: "dark" | "light" = solid ? "dark" : "light";

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy focus:px-5 focus:py-2 focus:text-sm focus:text-white"
      >
        {d.common.skipToContent}
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          solid
            ? "border-b border-navy/10 bg-white/95 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-navy-deep/55 to-transparent",
        )}
      >
        <div className="container-x flex h-[68px] items-center justify-between gap-6 md:h-[76px]">
          <a href={pagePath("home", lang)} aria-label={site.brand} className="shrink-0">
            <Wordmark tone={tone} />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {navPages.map((item) => (
              <a
                key={item}
                href={pagePath(item, lang)}
                aria-current={item === page ? "page" : undefined}
                className={cn(
                  "relative text-[0.82rem] font-medium tracking-wide transition-colors",
                  tone === "light" ? "text-white/80 hover:text-white" : "text-navy/70 hover:text-navy",
                  item === page && (tone === "light" ? "text-white" : "text-navy"),
                )}
              >
                {d.nav[item]}
                {item === page ? (
                  <span
                    aria-hidden
                    className="absolute -bottom-1.5 left-0 h-px w-full bg-gold"
                  />
                ) : null}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:gap-4">
            <LanguageSwitcher
              page={page}
              lang={lang}
              tone={tone}
              className="hidden sm:flex"
            />
            <a
              href={pagePath("booking", lang)}
              className={cn(
                "hidden items-center gap-1.5 rounded-full px-5 py-2.5 text-[0.74rem] font-semibold uppercase tracking-[0.14em] transition-all sm:inline-flex",
                solid
                  ? "bg-navy text-white hover:bg-azul"
                  : "bg-white text-navy hover:bg-white/90",
              )}
            >
              {d.nav.bookNow}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={d.nav.menu}
              aria-expanded={open}
              className={cn(
                "rounded-full border p-2.5 transition-colors lg:hidden",
                tone === "light"
                  ? "border-white/30 text-white hover:bg-white/10"
                  : "border-navy/15 text-navy hover:bg-navy/5",
              )}
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile panel */}
      <div
        className={cn(
          "fixed inset-0 z-[60] lg:hidden",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!open}
      >
        <div
          className={cn(
            "absolute inset-0 bg-navy-deep/60 backdrop-blur-sm transition-opacity duration-300",
            open ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setOpen(false)}
        />
        <div
          className={cn(
            "absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col bg-white transition-transform duration-300 ease-out",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex items-center justify-between border-b border-navy/10 px-6 py-5">
            <Wordmark />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={d.nav.close}
              className="rounded-full border border-navy/15 p-2 text-navy"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-6">
            <ul className="flex flex-col divide-y divide-navy/8">
              {(["home", ...navPages] as NavPageKey[]).map((item) => (
                <li key={item}>
                  <a
                    href={pagePath(item, lang)}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center justify-between py-3.5 font-display text-xl",
                      item === page ? "text-azul" : "text-navy",
                    )}
                  >
                    {d.nav[item]}
                    <ArrowUpRight className="h-4 w-4 opacity-40" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <LanguageSwitcher page={page} lang={lang} />
            </div>
          </nav>

          <div className="border-t border-navy/10 px-6 py-5">
            <a
              href={pagePath("booking", lang)}
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white"
            >
              {d.nav.bookNow}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={site.phoneHref}
              className="mt-3 flex items-center justify-center gap-2 text-sm text-navy/70"
            >
              <Phone className="h-4 w-4" />
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Footer                                                             */
/* ------------------------------------------------------------------ */

export function SiteFooter({ lang }: { lang: Lang }) {
  const d = getContent(lang);
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div aria-hidden className="pattern-diag absolute inset-0 opacity-70" />
      <div className="container-x relative py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Wordmark tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
              {d.footer.tagline}
            </p>
            <p className="mt-6 text-[0.72rem] uppercase tracking-[0.18em] text-white/45">
              {site.rnaat}
              <br />
              {site.certification[lang]}
            </p>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/45">
              {d.footer.navTitle}
            </h2>
            <ul className="mt-5 space-y-2.5">
              {(["home", ...navPages] as NavPageKey[]).map((item) => (
                <li key={item}>
                  <a
                    href={pagePath(item, lang)}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {d.nav[item]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/45">
              {d.footer.legalTitle}
            </h2>
            <ul className="mt-5 space-y-2.5">
              <li>
                <a
                  href={pagePath("terms", lang)}
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {d.footer.legal.terms}
                </a>
              </li>
              <li>
                <a
                  href={pagePath("privacy", lang)}
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {d.footer.legal.privacy}
                </a>
              </li>
              <li>
                <a
                  href={pagePath("cookies", lang)}
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {d.footer.legal.cookies}
                </a>
              </li>
              <li>
                <a
                  href={d.footer.legal.complaintsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {d.footer.legal.complaints}
                </a>
              </li>
            </ul>

            <h2 className="mt-8 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/45">
              {d.footer.socialTitle}
            </h2>
            <ul className="mt-5 space-y-2.5">
              <li>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={site.social.google}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  Google Business Profile
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/45">
              {d.footer.contactTitle}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>
                <a href={site.phoneHref} className="transition-colors hover:text-white">
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl(whatsappIntro[lang] ?? whatsappIntro["pt"]!)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-white">
                  {site.email}
                </a>
              </li>
              <li className="text-white/55">{site.address.full}</li>
              <li className="text-white/55">{d.common.hoursValue}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[0.72rem] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.brand} — {site.concept}. {d.footer.rights}
          </p>
          <p>
            {site.operator} · {site.rnaat}
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/* WhatsApp floating button                                           */
/* ------------------------------------------------------------------ */

export function WhatsAppFab({ lang }: { lang: Lang }) {
  const d = getContent(lang);
  return (
    <a
      href={whatsappUrl(whatsappIntro[lang] ?? whatsappIntro["pt"]!)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={d.common.whatsapp}
      className="fixed bottom-5 right-5 z-[70] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-navy/25 transition-transform hover:scale-105 focus-visible:scale-105"
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7 fill-current">
        <path d="M17.5 14.4c-.3-.2-1.7-.9-2-1-.3-.1-.5-.2-.7.1-.2.3-.7 1-.9 1.2-.2.2-.4.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.4.5-.6.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.7-1.6-.9-2.1-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.8 3.3.7.5-.1 1.6-.6 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3z" />
        <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
      </svg>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Cookie consent                                                     */
/* ------------------------------------------------------------------ */

const CONSENT_KEY = "tuktuk-cookie-consent";

export function CookieBar({ lang }: { lang: Lang }) {
  const d = getContent(lang);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(CONSENT_KEY)) setVisible(true);
    } catch {
      /* storage blocked — do not nag the visitor */
    }
  }, []);

  const decide = (value: "accepted" | "rejected") => {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label={d.cookies.title}
      className="fixed bottom-4 left-4 z-[75] w-[calc(100%-2rem)] max-w-md rounded-xl border border-navy/10 bg-white p-5 shadow-xl shadow-navy/10"
    >
      <p className="text-sm font-semibold text-navy">{d.cookies.title}</p>
      <p className="mt-2 text-[0.82rem] leading-relaxed text-muted-foreground">
        {d.cookies.body}{" "}
        <a href={pagePath("cookies", lang)} className="underline underline-offset-2">
          {d.cookies.link}
        </a>
      </p>
      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => decide("accepted")}
          className="flex-1 rounded-full bg-navy px-4 py-2 text-[0.74rem] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-azul"
        >
          {d.cookies.accept}
        </button>
        <button
          type="button"
          onClick={() => decide("rejected")}
          className="flex-1 rounded-full border border-navy/20 px-4 py-2 text-[0.74rem] font-semibold uppercase tracking-[0.12em] text-navy transition-colors hover:bg-navy/5"
        >
          {d.cookies.reject}
        </button>
      </div>
    </div>
  );
}
