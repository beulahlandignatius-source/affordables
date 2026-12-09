import { createFileRoute } from "@tanstack/react-router";
import { ArticlePage, articleHead } from "@/components/site/article-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/resources_/frame-size-numbers-explained")({
  head: () => articleHead("frame-size-numbers-explained"),
  staticData: DARK_DOCUMENT,
  component: () => <ArticlePage slug="frame-size-numbers-explained" />,
});
