import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { TourDetailPage } from "@/pages/tour-detail";

export const Route = createFileRoute("/passeios/alfama-mouraria-graca")({
  head: () => pageHead("tourAlfama", "pt"),
  component: () => <TourDetailPage lang="pt" />,
});
