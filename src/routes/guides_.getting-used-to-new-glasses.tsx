import { createFileRoute } from "@tanstack/react-router";
import { GuidePage, guideHead } from "@/components/site/guide-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/guides_/getting-used-to-new-glasses")({
  head: () => guideHead("getting-used-to-new-glasses"),
  staticData: DARK_DOCUMENT,
  component: () => <GuidePage slug="getting-used-to-new-glasses" />,
});
