import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { LegalPage } from "@/pages/legal";

export const Route = createFileRoute("/es/terminos")({
  head: () => pageHead("terms", "es"),
  component: () => <LegalPage lang="es" kind="terms" />,
});
