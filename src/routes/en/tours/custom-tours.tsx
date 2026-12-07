import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { CustomTourPage } from "@/pages/tours";

export const Route = createFileRoute("/en/tours/custom-tours")({
  head: () => pageHead("tourCustom", "en"),
  component: () => <CustomTourPage lang="en" />,
});
