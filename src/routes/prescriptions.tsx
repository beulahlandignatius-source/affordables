import { createFileRoute } from "@tanstack/react-router";
import { DARK_DOCUMENT, MissingPage, pageHead } from "@/components/site/page-kit";

export const Route = createFileRoute("/prescriptions")({
  head: () => ({ meta: [...pageHead("Not found — Affordables", "The page you're looking for doesn't exist or has been moved.").meta, { name: "robots", content: "noindex" }] }),
  staticData: DARK_DOCUMENT,
  component: () => <MissingPage path="/prescriptions" />,
});
