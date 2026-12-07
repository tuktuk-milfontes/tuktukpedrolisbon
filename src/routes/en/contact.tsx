import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { ContactPage } from "@/pages/contact";

export const Route = createFileRoute("/en/contact")({
  head: () => pageHead("contact", "en"),
  component: () => <ContactPage lang="en" />,
});
