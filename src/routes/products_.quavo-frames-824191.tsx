import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ProductPage } from "@/components/site/product-page";
import { productHead } from "@/lib/catalog";

export const Route = createFileRoute("/products_/quavo-frames-824191")({
  head: () => productHead("quavo-frames-824191"),
  staticData: { importedDocument: { html: { className: "dark", lang: "en", style: { colorScheme: "dark" } as CSSProperties } } },
  component: Page,
});

function Page() {
  return <ProductPage slug="quavo-frames-824191" />;
}
