import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { ReviewsPage } from "@/pages/reviews";

export const Route = createFileRoute("/avaliacoes")({
  head: () => pageHead("reviews", "pt"),
  component: () => <ReviewsPage lang="pt" />,
});
