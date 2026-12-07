import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { FleetPage } from "@/pages/fleet";

export const Route = createFileRoute("/en/fleet")({
  head: () => pageHead("fleet", "en"),
  component: () => <FleetPage lang="en" />,
});
