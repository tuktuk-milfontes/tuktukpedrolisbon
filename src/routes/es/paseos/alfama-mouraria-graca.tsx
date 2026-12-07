import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { TourDetailPage } from "@/pages/tour-detail";

export const Route = createFileRoute("/es/paseos/alfama-mouraria-graca")({
  head: () => pageHead("tourAlfama", "es"),
  component: () => <TourDetailPage lang="es" />,
});
