import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { LegalPage } from "@/pages/legal";

export const Route = createFileRoute("/es/privacidad")({
  head: () => pageHead("privacy", "es"),
  component: () => <LegalPage lang="es" kind="privacy" />,
});
