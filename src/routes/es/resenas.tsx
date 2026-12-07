import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { ReviewsPage } from "@/pages/reviews";

export const Route = createFileRoute("/es/resenas")({
  head: () => pageHead("reviews", "es"),
  component: () => <ReviewsPage lang="es" />,
});
