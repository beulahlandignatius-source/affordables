import { createFileRoute, redirect } from "@tanstack/react-router";

/* Earlier address of this article; kept so old links still arrive. */
export const Route = createFileRoute("/resources_/test-article-eyehealth")({
  beforeLoad: () => {
    throw redirect({ to: "/resources/screen-time-and-your-eyes", statusCode: 301 });
  },
});
