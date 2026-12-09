import { createFileRoute, redirect } from "@tanstack/react-router";

/* Earlier address of this article; kept so old links still arrive. */
export const Route = createFileRoute("/resources_/test-article-search-laravel")({
  beforeLoad: () => {
    throw redirect({ to: "/resources/sunglasses-uv-and-polarised", statusCode: 301 });
  },
});
