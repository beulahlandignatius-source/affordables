import { createFileRoute } from "@tanstack/react-router";
import { ArticlePage, articleHead } from "@/components/site/article-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/resources_/sunglasses-uv-and-polarised")({
  head: () => articleHead("sunglasses-uv-and-polarised"),
  staticData: DARK_DOCUMENT,
  component: () => <ArticlePage slug="sunglasses-uv-and-polarised" />,
});
