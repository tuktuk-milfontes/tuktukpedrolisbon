import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { SpecialToursPage } from "@/pages/tours";

export const Route = createFileRoute("/passeios/experiencias-especiais")({
  head: () => pageHead("tourSpecial", "pt"),
  component: () => <SpecialToursPage lang="pt" />,
});
