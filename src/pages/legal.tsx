import { getContent, type Lang } from "@/i18n";
import { pagePath } from "@/i18n/paths";

export type LegalKind = "terms" | "privacy" | "cookies";

export function LegalPage({ lang, kind }: { lang: Lang; kind: LegalKind }) {
  const d = getContent(lang);
  const page =
    kind === "terms" ? d.legal.terms : kind === "privacy" ? d.legal.privacy : d.legal.cookiesPage;

  const year = new Date().getFullYear();
  const links: { kind: LegalKind; label: string }[] = [
    { kind: "terms", label: d.footer.legal.terms },
    { kind: "privacy", label: d.footer.legal.privacy },
    { kind: "cookies", label: d.footer.legal.cookies },
  ];

  return (
    <>
      <section className="relative overflow-hidden bg-navy pb-14 pt-[calc(68px+3.5rem)] text-white md:pb-16 md:pt-[calc(76px+4.5rem)]">
        <div aria-hidden className="pattern-diag absolute inset-0 opacity-60" />
        <div className="container-x relative">
          <p className="eyebrow text-azul-soft">{page.kicker}</p>
          <h1 className="mt-4 font-display text-[2.1rem] leading-tight sm:text-[2.75rem]">
            {page.title}
          </h1>
          <p className="mt-4 text-[0.75rem] uppercase tracking-[0.14em] text-white/45">
            {d.legal.updated}: {year}
          </p>
        </div>
      </section>

      <div className="bg-white py-16 md:py-20">
        <div className="container-x grid gap-12 md:grid-cols-12 md:gap-16">
          <article className="md:col-span-8">
            <p className="rounded-xl border border-navy/12 bg-mist p-4 text-[0.78rem] leading-relaxed text-muted-foreground">
              {d.legal.reviewNote}
            </p>

            <div className="mt-10 space-y-9">
              {page.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-display text-xl leading-snug text-navy sm:text-2xl">
                    {section.heading}
                  </h2>
                  <div className="mt-3 space-y-3">
                    {section.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 24)}
                        className="text-pretty text-[0.9rem] leading-relaxed text-muted-foreground"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </article>

          <aside className="md:col-span-4">
            <nav aria-label={d.footer.legalTitle} className="sticky top-28">
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-navy/40">
                {d.footer.legalTitle}
              </p>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.kind}>
                    <a
                      href={pagePath(link.kind, lang)}
                      aria-current={link.kind === kind ? "page" : undefined}
                      className={
                        link.kind === kind
                          ? "text-sm font-medium text-azul"
                          : "text-sm text-muted-foreground transition-colors hover:text-navy"
                      }
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={d.footer.legal.complaintsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition-colors hover:text-navy"
                  >
                    {d.footer.legal.complaints}
                  </a>
                </li>
              </ul>
            </nav>
          </aside>
        </div>
      </div>
    </>
  );
}
