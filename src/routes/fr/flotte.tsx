import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { FleetPage } from "@/pages/fleet";

export const Route = createFileRoute("/fr/flotte")({
  head: () => pageHead("fleet", "fr"),
  component: () => <FleetPage lang="fr" />,
});
