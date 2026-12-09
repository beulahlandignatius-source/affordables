import { createFileRoute, redirect } from "@tanstack/react-router";

/* Earlier address of this article; kept so old links still arrive. */
export const Route = createFileRoute("/resources_/test-article-fitguide")({
  beforeLoad: () => {
    throw redirect({ to: "/resources/how-glasses-should-fit", statusCode: 301 });
  },
});
