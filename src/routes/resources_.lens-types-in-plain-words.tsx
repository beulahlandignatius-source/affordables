import { createFileRoute } from "@tanstack/react-router";
import { ArticlePage, articleHead } from "@/components/site/article-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/resources_/lens-types-in-plain-words")({
  head: () => articleHead("lens-types-in-plain-words"),
  staticData: DARK_DOCUMENT,
  component: () => <ArticlePage slug="lens-types-in-plain-words" />,
});
