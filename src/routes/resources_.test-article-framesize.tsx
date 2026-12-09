import { createFileRoute, redirect } from "@tanstack/react-router";

/* Earlier address of this article; kept so old links still arrive. */
export const Route = createFileRoute("/resources_/test-article-framesize")({
  beforeLoad: () => {
    throw redirect({ to: "/resources/frame-size-numbers-explained", statusCode: 301 });
  },
});
