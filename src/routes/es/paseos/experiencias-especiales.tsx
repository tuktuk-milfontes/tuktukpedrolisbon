import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { SpecialToursPage } from "@/pages/tours";

export const Route = createFileRoute("/es/paseos/experiencias-especiales")({
  head: () => pageHead("tourSpecial", "es"),
  component: () => <SpecialToursPage lang="es" />,
});
