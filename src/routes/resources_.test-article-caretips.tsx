import { createFileRoute, redirect } from "@tanstack/react-router";

/* Earlier address of this article; kept so old links still arrive. */
export const Route = createFileRoute("/resources_/test-article-caretips")({
  beforeLoad: () => {
    throw redirect({ to: "/resources/glasses-care-in-heat-and-dust", statusCode: 301 });
  },
});
