import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { BookingPage } from "@/pages/booking";

export const Route = createFileRoute("/en/booking")({
  head: () => pageHead("booking", "en"),
  component: () => <BookingPage lang="en" />,
});
