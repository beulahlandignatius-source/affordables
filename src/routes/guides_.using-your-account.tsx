import { createFileRoute } from "@tanstack/react-router";
import { GuidePage, guideHead } from "@/components/site/guide-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/guides_/using-your-account")({
  head: () => guideHead("using-your-account"),
  staticData: DARK_DOCUMENT,
  component: () => <GuidePage slug="using-your-account" />,
});
