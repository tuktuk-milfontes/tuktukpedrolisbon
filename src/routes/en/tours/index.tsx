import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { ToursIndexPage } from "@/pages/tours";

export const Route = createFileRoute("/en/tours/")({
  head: () => pageHead("tours", "en"),
  component: () => <ToursIndexPage lang="en" />,
});
