import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { LegalPage } from "@/pages/legal";

export const Route = createFileRoute("/privacidade")({
  head: () => pageHead("privacy", "pt"),
  component: () => <LegalPage lang="pt" kind="privacy" />,
});
