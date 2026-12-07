import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { ToursIndexPage } from "@/pages/tours";

export const Route = createFileRoute("/es/paseos/")({
  head: () => pageHead("tours", "es"),
  component: () => <ToursIndexPage lang="es" />,
});
