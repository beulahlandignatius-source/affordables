import { describe, expect, it } from "vitest";
import { addressErrors, destinationLines, initials, isActiveOrder, orderMatches, orderProgress, passwordProblem, readItems, reorderLines, reviewProblem, reviewableSlugs, safeNext } from "@/lib/account";
import { PRODUCTS } from "@/lib/catalog";
import { pushRecent, recommendFor } from "@/lib/shopper";

const address = { label: "Home", recipient: "Ama Mensah", phone: "024 123 4567", gps: "ga-183-9022", street: "", area: "East Legon", region: "Greater Accra", landmark: "", isDefault: false };

describe("account rules", () => {
  it("makes initials from the name, else the email", () => {
    expect(initials("ama serwaa mensah", "x@y.com")).toBe("AM");
    expect(initials("Kofi", "x@y.com")).toBe("K");
    expect(initials("", "zed@y.com")).toBe("Z");
  });

  it("treats an order as active until it is delivered", () => {
    expect(isActiveOrder("on_the_way")).toBe(true);
    expect(isActiveOrder("delivered")).toBe(false);
    expect(orderMatches("packed", "preparing")).toBe(true);
    expect(orderMatches("packed", "delivered")).toBe(false);
    expect(orderMatches("on_the_way", "on_the_way")).toBe(true);
    expect(orderMatches("delivered", "delivered")).toBe(true);
    expect(orderMatches("delivered", "all")).toBe(true);
  });

  it("accepts a complete Ghana address", () => {
    expect(addressErrors(address)).toEqual({});
  });

  it("rejects a bad GPS code, phone and missing region", () => {
    const errors = addressErrors({ ...address, gps: "East Legon", phone: "12345", region: "" });
    expect(Object.keys(errors).sort()).toEqual(["gps", "phone", "region"]);
  });

  it("needs 8 characters and matching passwords", () => {
    expect(passwordProblem("short", "short")).toBeDefined();
    expect(passwordProblem("longenough", "different1")).toBeDefined();
    expect(passwordProblem("longenough", "longenough")).toBeUndefined();
  });

  it("reads saved order items and skips anything else", () => {
    expect(readItems([{ name: "Frame", sku: "A1", detail: "Color: Black", quantity: 2, total: 80, lens: "Single vision" }, "junk", { name: "No total" }])).toEqual([
      { name: "Frame", sku: "A1", detail: "Color: Black", quantity: 2, total: 80, lens: "Single vision" },
    ]);
    expect(readItems(null)).toEqual([]);
  });

  it("describes where an order goes", () => {
    expect(destinationLines({ mode: "pickup", branch: "osu" }, (id) => (id === "osu" ? "Osu branch" : undefined))).toEqual({ pickup: true, lines: ["Osu branch"] });
    expect(destinationLines({ mode: "delivery", gps: "GA-183-9022", town: "Osu", region: "Greater Accra", landmark: "" }, () => undefined)).toEqual({ pickup: false, lines: ["GA-183-9022", "Osu", "Greater Accra"] });
  });
});

describe("shopping stays connected to the account", () => {
  it("returns a shopper only to a page of this site after sign-in", () => {
    expect(safeNext("/store?f=Sunglasses")).toBe("/store?f=Sunglasses");
    expect(safeNext("/account/wishlist")).toBe("/account/wishlist");
    expect(safeNext("https://evil.example")).toBeUndefined();
    expect(safeNext("//evil.example")).toBeUndefined();
    expect(safeNext("/auth")).toBeUndefined();
    expect(safeNext("/auth?next=/auth")).toBeUndefined();
    expect(safeNext(undefined)).toBeUndefined();
  });

  it("keeps recently viewed newest first, once each, up to the limit", () => {
    expect(pushRecent(["a", "b"], "c")).toEqual(["c", "a", "b"]);
    expect(pushRecent(["a", "b", "c"], "b")).toEqual(["b", "a", "c"]);
    expect(pushRecent(["a", "b", "c"], "d", 3)).toEqual(["d", "a", "b"]);
  });

  it("never recommends what the shopper already viewed or saved, and puts similar frames first", () => {
    const seed = PRODUCTS[0]!;
    const picks = recommendFor(PRODUCTS, [seed.slug], 4);
    expect(picks.length).toBeLessThanOrEqual(4);
    expect(picks.map((product) => product.slug)).not.toContain(seed.slug);
    const similar = PRODUCTS.filter((product) => product.slug !== seed.slug && (product.category === seed.category || product.group === seed.group));
    if (similar.length > 0) expect(similar).toContain(picks[0]);
  });

  it("buys an order again without lens items or unknown codes", () => {
    const product = PRODUCTS.find((entry) => entry.variants.length > 0)!;
    const sku = product.variants[0]!.sku;
    const result = reorderLines([
      { name: product.name, sku, detail: "", quantity: 2, total: 0 },
      { name: product.name, sku, detail: "", lens: "Single vision", quantity: 1, total: 0 },
      { name: "Gone", sku: "NOPE-000", detail: "", quantity: 1, total: 0 },
    ]);
    expect(result.lines).toEqual([{ slug: product.slug, sku, quantity: 2 }]);
    expect(result.skipped).toBe(2);
  });
});

describe("reviews and order progress", () => {
  const sku = PRODUCTS[0]?.variants[0]?.sku ?? "";
  const slug = PRODUCTS[0]?.slug ?? "";
  const item = { name: "Frame", sku, detail: "", quantity: 1, total: 10 };

  it("lets a customer review only products from delivered orders, each once", () => {
    expect(reviewableSlugs([{ status: "on_the_way", items: [item] }])).toEqual([]);
    expect(reviewableSlugs([{ status: "delivered", items: [item, item] }, { status: "delivered", items: [item] }])).toEqual([slug]);
    expect(reviewableSlugs([{ status: "delivered", items: [{ ...item, sku: "NOT-A-CODE" }] }])).toEqual([]);
  });

  it("needs a whole score from 1 to 5 and a comment of at most 1,000 characters", () => {
    expect(reviewProblem(undefined, "")).toBeDefined();
    expect(reviewProblem(0, "")).toBeDefined();
    expect(reviewProblem(6, "")).toBeDefined();
    expect(reviewProblem(4.5, "")).toBeDefined();
    expect(reviewProblem(5, "")).toBeUndefined();
    expect(reviewProblem(3, "x".repeat(1000))).toBeUndefined();
    expect(reviewProblem(3, "x".repeat(1001))).toBeDefined();
  });

  it("shows order progress from nothing at placed to full at delivered", () => {
    expect(orderProgress("placed")).toBe(0);
    expect(orderProgress("packed")).toBe(0.5);
    expect(orderProgress("delivered")).toBe(1);
  });
});
