import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { CustomTourPage } from "@/pages/tours";

export const Route = createFileRoute("/es/paseos/personalizados")({
  head: () => pageHead("tourCustom", "es"),
  component: () => <CustomTourPage lang="es" />,
});
