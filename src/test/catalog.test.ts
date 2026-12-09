import { describe, expect, it } from "vitest";
import { choosePick, discountPercent, getProduct, matchingVariants, storeItems } from "@/lib/catalog";

const base = { q: "", sort: "default", group: "all", list: "products", filters: [] as string[] };

describe("store listing", () => {
  it("lists all 11 products, and 13 entries when listed by variants", () => {
    expect(storeItems(base)).toHaveLength(11);
    expect(storeItems({ ...base, list: "variants" })).toHaveLength(13);
  });

  it("matches the group counts shown on the store (3, 1, 7)", () => {
    expect(storeItems({ ...base, group: "Blue Light Glasses" })).toHaveLength(3);
    expect(storeItems({ ...base, group: "Sunglasses" })).toHaveLength(1);
    expect(storeItems({ ...base, group: "Optical Frames" })).toHaveLength(7);
  });

  it("filters by option value and sorts by price", () => {
    expect(storeItems({ ...base, filters: ["Frame Shape:Round"] }).map((item) => item.product.slug)).toEqual(["quavo-frames-824191"]);
    expect(storeItems({ ...base, filters: ["Color:Leopard"], list: "variants" }).map((item) => item.key)).toEqual(["ASDUOC-2105-03"]);
    expect(storeItems({ ...base, sort: "price-desc" })[0]?.product.slug).toBe("quavo-frames-824191");
  });
});

describe("product options", () => {
  const product = getProduct("test-product-variants");

  it("needs a choice before a variant is selected", () => {
    expect(matchingVariants(product, {})).toHaveLength(3);
    expect(matchingVariants(product, { Size: "42 18 155", Color: "Black" }).map((variant) => variant.sku)).toEqual(["ASDUOC-2105-02"]);
  });

  it("selects the only variant of a size and drops picks that cannot combine", () => {
    expect(matchingVariants(product, choosePick(product, { Color: "Blue" }, "Size", "47 19 135"))[0]).toMatchObject({ sku: "ASDUOC-2105-03", price: 39.99 });
  });

  it("shows the discounted product at GH₵39.99, down 20% from GH₵49.99", () => {
    const variant = getProduct("test-product-discounted").variants[0];
    expect(variant).toMatchObject({ price: 39.99, was: 49.99 });
    expect(discountPercent(39.99, 49.99)).toBe(20);
  });
});
