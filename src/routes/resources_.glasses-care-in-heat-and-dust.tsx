import { createFileRoute } from "@tanstack/react-router";
import { ArticlePage, articleHead } from "@/components/site/article-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/resources_/glasses-care-in-heat-and-dust")({
  head: () => articleHead("glasses-care-in-heat-and-dust"),
  staticData: DARK_DOCUMENT,
  component: () => <ArticlePage slug="glasses-care-in-heat-and-dust" />,
});
