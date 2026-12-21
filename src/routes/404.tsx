import { createFileRoute } from "@tanstack/react-router";

import { NotFoundPage } from "@/components/site/NotFoundPage";
import { translations } from "@/i18n/translations";

const META = translations.it.notFound;

export const Route = createFileRoute("/404")({
  head: () => ({
    meta: [
      { title: META.metaTitle },
      { name: "description", content: META.description },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: NotFoundPage,
});
