import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/site/product-page";
import { productHead } from "@/lib/catalog";

export const Route = createFileRoute("/products_/test-product-discounted")({
  head: () => productHead("test-product-discounted"),
  staticData: { importedDocument: { html: { className: "dark", lang: "en", style: { colorScheme: "dark" } as CSSProperties } } },
  component: Page,
});

function Page() {
  return <ProductPage slug="test-product-discounted" />;
}
