import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { HomePage } from "@/pages/home";

export const Route = createFileRoute("/es/")({
  head: () => pageHead("home", "es"),
  component: () => <HomePage lang="es" />,
});
