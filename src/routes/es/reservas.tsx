import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { BookingPage } from "@/pages/booking";

export const Route = createFileRoute("/es/reservas")({
  head: () => pageHead("booking", "es"),
  component: () => <BookingPage lang="es" />,
});
