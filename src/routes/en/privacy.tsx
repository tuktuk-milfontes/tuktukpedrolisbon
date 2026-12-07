import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { LegalPage } from "@/pages/legal";

export const Route = createFileRoute("/en/privacy")({
  head: () => pageHead("privacy", "en"),
  component: () => <LegalPage lang="en" kind="privacy" />,
});
