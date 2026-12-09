import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { getContent } from "../i18n";
import { resolvePage } from "../i18n/paths";
import { pagePath } from "../i18n/paths";
import {
  CookieBar,
  SiteFooter,
  SiteHeader,
  WhatsAppFab,
} from "../components/site/chrome";

const FONTS =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..700;1,400..600&family=Plus+Jakarta+Sans:wght@300..700&display=swap";

function NotFoundComponent() {
  const d = getContent("pt");
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 pt-24 text-center">
      <p className="eyebrow text-azul">{d.notFound.title}</p>
      <h1 className="mt-4 font-display text-6xl text-navy">404</h1>
      <p className="mt-4 max-w-sm text-sm text-muted-foreground">{d.notFound.body}</p>
      <a
        href={pagePath("home", "pt")}
        className="mt-8 inline-flex items-center justify-center rounded-full bg-navy px-6 py-3 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-azul"
      >
        {d.notFound.cta}
      </a>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const d = getContent("pt");

  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 pt-24 text-center">
      <p className="eyebrow text-azul">500</p>
      <h1 className="mt-4 max-w-md font-display text-3xl text-navy">{d.error.title}</h1>
      <p className="mt-3 max-w-sm text-sm text-muted-foreground">{d.error.body}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="rounded-full bg-navy px-6 py-3 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-white"
        >
          {d.error.retry}
        </button>
        <a
          href="/"
          className="rounded-full border border-navy/20 px-6 py-3 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-navy"
        >
          {d.error.cta}
        </a>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0e2a4d" },
      { title: "Tuktukpedrolisbon — Lisbon Premium Private Tours" },
      {
        name: "description",
        content:
          "Private TukTuk tours in Lisbon with a certified local guide. Alfama, Mouraria and Graça.",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: FONTS },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const lang = resolvePage(pathname)?.lang ?? "pt";
  return (
    <html lang={getContent(lang).htmlLang}>
      <head>
        <HeadContent />
        <noscript>
          {/* Scroll-reveal must never hide content when JavaScript is unavailable. */}
          <style>{".reveal{opacity:1 !important;transform:none !important}"}</style>
        </noscript>
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const resolved = resolvePage(pathname);
  const lang = resolved?.lang ?? "pt";
  const page = resolved?.page ?? "home";
  const content = getContent(lang);

  useEffect(() => {
    document.documentElement.lang = content.htmlLang;
  }, [content.htmlLang]);

  return (
    <QueryClientProvider client={queryClient}>
      <SiteHeader page={page} lang={lang} />
      <main id="main">
        <Outlet />
      </main>
      <SiteFooter lang={lang} />
      <WhatsAppFab lang={lang} />
      <CookieBar lang={lang} />
    </QueryClientProvider>
  );
}
