import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/site/product-page";
import { productHead } from "@/lib/catalog";

export const Route = createFileRoute("/products_/gavyn-sunnies-602600")({
  head: () => productHead("gavyn-sunnies-602600"),
  staticData: { importedDocument: { html: { className: "dark", lang: "en", style: { colorScheme: "dark" } as CSSProperties } } },
  component: Page,
});

function Page() {
  return <ProductPage slug="gavyn-sunnies-602600" />;
}
