import { createFileRoute, redirect } from "@tanstack/react-router";

/* Earlier address of this article; kept so old links still arrive. */
export const Route = createFileRoute("/resources_/test-article-lensguide")({
  beforeLoad: () => {
    throw redirect({ to: "/resources/lens-types-in-plain-words", statusCode: 301 });
  },
});
