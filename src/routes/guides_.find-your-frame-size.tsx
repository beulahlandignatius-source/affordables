import { createFileRoute } from "@tanstack/react-router";
import { GuidePage, guideHead } from "@/components/site/guide-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/guides_/find-your-frame-size")({
  head: () => guideHead("find-your-frame-size"),
  staticData: DARK_DOCUMENT,
  component: () => <GuidePage slug="find-your-frame-size" />,
});
