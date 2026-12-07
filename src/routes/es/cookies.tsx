import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { LegalPage } from "@/pages/legal";

export const Route = createFileRoute("/es/cookies")({
  head: () => pageHead("cookies", "es"),
  component: () => <LegalPage lang="es" kind="cookies" />,
});
