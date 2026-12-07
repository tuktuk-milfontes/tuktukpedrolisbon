import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { FleetPage } from "@/pages/fleet";

export const Route = createFileRoute("/es/flota")({
  head: () => pageHead("fleet", "es"),
  component: () => <FleetPage lang="es" />,
});
