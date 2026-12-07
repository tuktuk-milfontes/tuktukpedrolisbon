import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { ToursIndexPage } from "@/pages/tours";

export const Route = createFileRoute("/passeios/")({
  head: () => pageHead("tours", "pt"),
  component: () => <ToursIndexPage lang="pt" />,
});
