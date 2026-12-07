import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { LegalPage } from "@/pages/legal";

export const Route = createFileRoute("/cookies")({
  head: () => pageHead("cookies", "pt"),
  component: () => <LegalPage lang="pt" kind="cookies" />,
});
