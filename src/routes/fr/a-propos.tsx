import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { AboutPage } from "@/pages/about";

export const Route = createFileRoute("/fr/a-propos")({
  head: () => pageHead("about", "fr"),
  component: () => <AboutPage lang="fr" />,
});
