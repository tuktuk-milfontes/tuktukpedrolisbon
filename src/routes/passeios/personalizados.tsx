import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { CustomTourPage } from "@/pages/tours";

export const Route = createFileRoute("/passeios/personalizados")({
  head: () => pageHead("tourCustom", "pt"),
  component: () => <CustomTourPage lang="pt" />,
});
