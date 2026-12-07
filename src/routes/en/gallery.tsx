import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { GalleryPage } from "@/pages/gallery";

export const Route = createFileRoute("/en/gallery")({
  head: () => pageHead("gallery", "en"),
  component: () => <GalleryPage lang="en" />,
});
