import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { TourDetailPage } from "@/pages/tour-detail";

export const Route = createFileRoute("/en/tours/alfama-mouraria-graca")({
  head: () => pageHead("tourAlfama", "en"),
  component: () => <TourDetailPage lang="en" />,
});
