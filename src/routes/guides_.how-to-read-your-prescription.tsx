import { createFileRoute } from "@tanstack/react-router";
import { GuidePage, guideHead } from "@/components/site/guide-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/guides_/how-to-read-your-prescription")({
  head: () => guideHead("how-to-read-your-prescription"),
  staticData: DARK_DOCUMENT,
  component: () => <GuidePage slug="how-to-read-your-prescription" />,
});
