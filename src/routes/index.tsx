import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { HomePage } from "@/pages/home";

export const Route = createFileRoute("/")({
  head: () => pageHead("home", "pt"),
  component: () => <HomePage lang="pt" />,
});
