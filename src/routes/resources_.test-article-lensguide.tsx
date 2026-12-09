import { createFileRoute } from "@tanstack/react-router";
import { ArticlePage, articleHead } from "@/components/site/article-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/resources_/test-article-lensguide")({
  head: () => articleHead("test-article-lensguide"),
  staticData: DARK_DOCUMENT,
  component: () => <ArticlePage slug="test-article-lensguide" />,
});
