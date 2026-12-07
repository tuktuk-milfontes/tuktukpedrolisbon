import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { AboutPage } from "@/pages/about";

export const Route = createFileRoute("/sobre-nos")({
  head: () => pageHead("about", "pt"),
  component: () => <AboutPage lang="pt" />,
});
