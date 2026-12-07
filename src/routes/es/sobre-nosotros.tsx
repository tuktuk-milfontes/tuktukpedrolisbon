import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { AboutPage } from "@/pages/about";

export const Route = createFileRoute("/es/sobre-nosotros")({
  head: () => pageHead("about", "es"),
  component: () => <AboutPage lang="es" />,
});
