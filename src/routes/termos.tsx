import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { LegalPage } from "@/pages/legal";

export const Route = createFileRoute("/termos")({
  head: () => pageHead("terms", "pt"),
  component: () => <LegalPage lang="pt" kind="terms" />,
});
