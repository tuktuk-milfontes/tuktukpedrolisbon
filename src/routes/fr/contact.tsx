import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { ContactPage } from "@/pages/contact";

export const Route = createFileRoute("/fr/contact")({
  head: () => pageHead("contact", "fr"),
  component: () => <ContactPage lang="fr" />,
});
