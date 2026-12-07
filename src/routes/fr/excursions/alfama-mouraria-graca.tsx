import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { TourDetailPage } from "@/pages/tour-detail";

export const Route = createFileRoute("/fr/excursions/alfama-mouraria-graca")({
  head: () => pageHead("tourAlfama", "fr"),
  component: () => <TourDetailPage lang="fr" />,
});
