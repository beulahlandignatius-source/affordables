import { createFileRoute } from "@tanstack/react-router";
import { GuidePage, guideHead } from "@/components/site/guide-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/guides_/delivery-pickup-and-tracking")({
  head: () => guideHead("delivery-pickup-and-tracking"),
  staticData: DARK_DOCUMENT,
  component: () => <GuidePage slug="delivery-pickup-and-tracking" />,
});
