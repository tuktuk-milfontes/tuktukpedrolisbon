import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { ReviewsPage } from "@/pages/reviews";

export const Route = createFileRoute("/fr/avis")({
  head: () => pageHead("reviews", "fr"),
  component: () => <ReviewsPage lang="fr" />,
});
