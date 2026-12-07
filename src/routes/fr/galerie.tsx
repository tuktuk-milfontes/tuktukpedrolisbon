import { createFileRoute } from "@tanstack/react-router";

import { pageHead } from "@/lib/seo";
import { GalleryPage } from "@/pages/gallery";

export const Route = createFileRoute("/fr/galerie")({
  head: () => pageHead("gallery", "fr"),
  component: () => <GalleryPage lang="fr" />,
});
