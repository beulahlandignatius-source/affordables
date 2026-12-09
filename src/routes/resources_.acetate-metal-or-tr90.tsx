import { createFileRoute } from "@tanstack/react-router";
import { ArticlePage, articleHead } from "@/components/site/article-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/resources_/acetate-metal-or-tr90")({
  head: () => articleHead("acetate-metal-or-tr90"),
  staticData: DARK_DOCUMENT,
  component: () => <ArticlePage slug="acetate-metal-or-tr90" />,
});
