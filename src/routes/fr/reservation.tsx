import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { BookingPage } from "@/pages/booking";

export const Route = createFileRoute("/fr/reservation")({
  head: () => pageHead("booking", "fr"),
  component: () => <BookingPage lang="fr" />,
});
