import { createFileRoute, redirect } from "@tanstack/react-router";

/* Earlier address of this article; kept so old links still arrive. */
export const Route = createFileRoute("/resources_/test-article-framematerial")({
  beforeLoad: () => {
    throw redirect({ to: "/resources/acetate-metal-or-tr90", statusCode: 301 });
  },
});
