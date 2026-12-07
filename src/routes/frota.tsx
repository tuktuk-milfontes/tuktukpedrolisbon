import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { FleetPage } from "@/pages/fleet";

export const Route = createFileRoute("/frota")({
  head: () => pageHead("fleet", "pt"),
  component: () => <FleetPage lang="pt" />,
});
