import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { ReviewsPage } from "@/pages/reviews";

export const Route = createFileRoute("/en/reviews")({
  head: () => pageHead("reviews", "en"),
  component: () => <ReviewsPage lang="en" />,
});
