import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { SpecialToursPage } from "@/pages/tours";

export const Route = createFileRoute("/fr/excursions/experiences-speciales")({
  head: () => pageHead("tourSpecial", "fr"),
  component: () => <SpecialToursPage lang="fr" />,
});
