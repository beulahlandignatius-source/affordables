import { createFileRoute } from "@tanstack/react-router";
import { ArticlePage, articleHead } from "@/components/site/article-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/resources_/how-glasses-should-fit")({
  head: () => articleHead("how-glasses-should-fit"),
  staticData: DARK_DOCUMENT,
  component: () => <ArticlePage slug="how-glasses-should-fit" />,
});
