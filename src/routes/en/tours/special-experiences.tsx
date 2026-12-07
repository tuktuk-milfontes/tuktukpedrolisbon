import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { SpecialToursPage } from "@/pages/tours";

export const Route = createFileRoute("/en/tours/special-experiences")({
  head: () => pageHead("tourSpecial", "en"),
  component: () => <SpecialToursPage lang="en" />,
});
