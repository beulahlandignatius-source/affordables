import { createFileRoute } from "@tanstack/react-router";
import { ArticlePage, articleHead } from "@/components/site/article-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/resources_/test-article-fitguide")({
  head: () => articleHead("test-article-fitguide"),
  staticData: DARK_DOCUMENT,
  component: () => <ArticlePage slug="test-article-fitguide" />,
});
