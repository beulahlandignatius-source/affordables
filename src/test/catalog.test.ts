import { describe, expect, it } from "vitest";
import { HOT_SELLING, PRODUCTS, STORE_GROUPS, choosePick, discountPercent, getProduct, lookupSku, matchingVariants, storeItems } from "@/lib/catalog";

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

describe("shop wording", () => {
  it("shows no product name, label, code or picture that says \"test\"", () => {
    for (const product of PRODUCTS) {
      const shown = [product.name, product.category, product.group, product.brand ?? "", product.summary, product.description, ...product.images.map((image) => image.src), product.cardImage?.src ?? "", ...product.variants.map((variant) => variant.sku), ...product.reviews.map((review) => review.author)];
      for (const text of shown) expect(text.toLowerCase()).not.toContain("test");
    }
    for (const group of STORE_GROUPS) expect(group.toLowerCase()).not.toContain("test");
  });

  it("ranks six existing products as hot selling", () => {
    expect(HOT_SELLING.map((slug) => getProduct(slug).slug)).toHaveLength(6);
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

describe("product code lookup", () => {
  it("finds the exact colour and size whatever the spacing, dashes or letter case", () => {
    const found = lookupSku(" asduoc 2105-03 ").exact;
    expect(found?.product.slug).toBe("test-product-variants");
    expect(found?.variant).toMatchObject({ price: 39.99, picks: { Color: "Leopard" } });
    expect(lookupSku("ASDUOC-2105-03").close.map((item) => item.variant.sku)).toEqual(["ASDUOC-2105-01", "ASDUOC-2105-02"]);
    expect(lookupSku("SUGAVY-2349-NIL").close).toEqual([]);
  });

  it("offers close matches for part of a code and nothing for an unknown one", () => {
    const part = lookupSku("ASDUOC");
    expect(part.exact).toBeUndefined();
    expect(part.close.map((item) => item.variant.sku)).toEqual(["ASDUOC-2105-01", "ASDUOC-2105-02", "ASDUOC-2105-03"]);
    expect(lookupSku("ZZZ-0000")).toEqual({ close: [] });
    expect(lookupSku("AS")).toEqual({ close: [] });
    expect(lookupSku("  ")).toEqual({ close: [] });
  });
});
