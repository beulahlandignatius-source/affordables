import { createFileRoute } from "@tanstack/react-router";
import { GuidePage, guideHead } from "@/components/site/guide-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/guides_/caring-for-your-glasses")({
  head: () => guideHead("caring-for-your-glasses"),
  staticData: DARK_DOCUMENT,
  component: () => <GuidePage slug="caring-for-your-glasses" />,
});
