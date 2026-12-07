import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { HomePage } from "@/pages/home";

export const Route = createFileRoute("/en/")({
  head: () => pageHead("home", "en"),
  component: () => <HomePage lang="en" />,
});
