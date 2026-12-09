import { createFileRoute } from "@tanstack/react-router";
import { ArticlePage, articleHead } from "@/components/site/article-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/resources_/frames-for-your-face-shape")({
  head: () => articleHead("frames-for-your-face-shape"),
  staticData: DARK_DOCUMENT,
  component: () => <ArticlePage slug="frames-for-your-face-shape" />,
});
