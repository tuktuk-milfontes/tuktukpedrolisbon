import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { GalleryPage } from "@/pages/gallery";

export const Route = createFileRoute("/es/galeria")({
  head: () => pageHead("gallery", "es"),
  component: () => <GalleryPage lang="es" />,
});
