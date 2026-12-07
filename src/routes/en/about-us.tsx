import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { AboutPage } from "@/pages/about";

export const Route = createFileRoute("/en/about-us")({
  head: () => pageHead("about", "en"),
  component: () => <AboutPage lang="en" />,
});
