import { createFileRoute } from "@tanstack/react-router";
import { GuidePage, guideHead } from "@/components/site/guide-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/guides_/choosing-your-lenses")({
  head: () => guideHead("choosing-your-lenses"),
  staticData: DARK_DOCUMENT,
  component: () => <GuidePage slug="choosing-your-lenses" />,
});
