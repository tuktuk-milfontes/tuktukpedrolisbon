import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { LegalPage } from "@/pages/legal";

export const Route = createFileRoute("/fr/confidentialite")({
  head: () => pageHead("privacy", "fr"),
  component: () => <LegalPage lang="fr" kind="privacy" />,
});
