import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { BookingPage } from "@/pages/booking";

export const Route = createFileRoute("/reservas")({
  head: () => pageHead("booking", "pt"),
  component: () => <BookingPage lang="pt" />,
});
