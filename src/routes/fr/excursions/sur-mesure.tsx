import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { CustomTourPage } from "@/pages/tours";

export const Route = createFileRoute("/fr/excursions/sur-mesure")({
  head: () => pageHead("tourCustom", "fr"),
  component: () => <CustomTourPage lang="fr" />,
});
