import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { GalleryPage } from "@/pages/gallery";

export const Route = createFileRoute("/galeria")({
  head: () => pageHead("gallery", "pt"),
  component: () => <GalleryPage lang="pt" />,
});
