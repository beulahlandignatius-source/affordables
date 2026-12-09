import { createFileRoute } from "@tanstack/react-router";
import { GuidePage, guideHead } from "@/components/site/guide-page";
import { DARK_DOCUMENT } from "@/components/site/page-kit";

export const Route = createFileRoute("/guides_/mail-setup-on-your-device")({
  head: () => guideHead("mail-setup-on-your-device"),
  staticData: DARK_DOCUMENT,
  component: () => <GuidePage slug="mail-setup-on-your-device" />,
});
