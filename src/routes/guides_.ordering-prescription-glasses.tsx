import { createFileRoute } from "@tanstack/react-router";
import { GuidePage, guideHead } from "@/components/site/guide-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/guides_/ordering-prescription-glasses")({
  head: () => guideHead("ordering-prescription-glasses"),
  staticData: DARK_DOCUMENT,
  component: () => <GuidePage slug="ordering-prescription-glasses" />,
});
