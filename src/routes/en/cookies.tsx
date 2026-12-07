import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { LegalPage } from "@/pages/legal";

export const Route = createFileRoute("/en/cookies")({
  head: () => pageHead("cookies", "en"),
  component: () => <LegalPage lang="en" kind="cookies" />,
});
