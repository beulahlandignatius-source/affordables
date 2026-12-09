import { createFileRoute } from "@tanstack/react-router";
import { ArticlePage, articleHead } from "@/components/site/article-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/resources_/screen-time-and-your-eyes")({
  head: () => articleHead("screen-time-and-your-eyes"),
  staticData: DARK_DOCUMENT,
  component: () => <ArticlePage slug="screen-time-and-your-eyes" />,
});
