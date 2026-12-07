import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { HomePage } from "@/pages/home";

export const Route = createFileRoute("/fr/")({
  head: () => pageHead("home", "fr"),
  component: () => <HomePage lang="fr" />,
});
