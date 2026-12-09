import { createFileRoute } from "@tanstack/react-router";
import { GuidePage, guideHead } from "@/components/site/guide-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/guides_/how-to-measure-your-pd")({
  head: () => guideHead("how-to-measure-your-pd"),
  staticData: DARK_DOCUMENT,
  component: () => <GuidePage slug="how-to-measure-your-pd" />,
});
