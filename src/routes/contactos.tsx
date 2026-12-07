import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { ContactPage } from "@/pages/contact";

export const Route = createFileRoute("/contactos")({
  head: () => pageHead("contact", "pt"),
  component: () => <ContactPage lang="pt" />,
});
