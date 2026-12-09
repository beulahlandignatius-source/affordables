import { createFileRoute, redirect } from "@tanstack/react-router";

/* Earlier address of this article; kept so old links still arrive. */
export const Route = createFileRoute("/resources_/test-article-faceshape")({
  beforeLoad: () => {
    throw redirect({ to: "/resources/frames-for-your-face-shape", statusCode: 301 });
  },
});
