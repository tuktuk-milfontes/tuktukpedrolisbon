import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { ToursIndexPage } from "@/pages/tours";

export const Route = createFileRoute("/fr/excursions/")({
  head: () => pageHead("tours", "fr"),
  component: () => <ToursIndexPage lang="fr" />,
});
