import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { ContactPage } from "@/pages/contact";

export const Route = createFileRoute("/es/contacto")({
  head: () => pageHead("contact", "es"),
  component: () => <ContactPage lang="es" />,
});
