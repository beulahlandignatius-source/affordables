import { describe, expect, it } from "vitest";
import { EMPTY_CART, FREE_DELIVERY_FROM, MAX_QUANTITY, addLine, normalisePromo, parseCart, removeLine, setLineQuantity, summarise, type CartLine } from "@/lib/cart";

const quavo: CartLine = { slug: "quavo-frames-824191", sku: "TEQUAV-5234-NIL", quantity: 1, prescription: false }; // GH₵185.00
const gavyn: CartLine = { slug: "gavyn-sunnies-602600", sku: "SUGAVY-2349-NIL", quantity: 1, prescription: false }; // GH₵145.00
const oval: CartLine = { slug: "test-product-in-stock", sku: "ASOVAL-2101-BLK", quantity: 1, prescription: false }; // GH₵29.99

describe("cart rows", () => {
  it("stacks the same product onto one row and counts every piece", () => {
    const state = addLine(addLine(EMPTY_CART, quavo), { ...quavo, quantity: 2 });
    expect(state.lines).toHaveLength(1);
    expect(summarise(state).count).toBe(3);
    expect(summarise(state).subtotal).toBe(555);
  });

  it("keeps prescription and non-prescription pairs on separate rows", () => {
    const state = addLine(addLine(EMPTY_CART, oval), { ...oval, prescription: true });
    expect(summarise(state).items.map((item) => item.key)).toEqual(["ASOVAL-2101-BLK", "ASOVAL-2101-BLK:rx"]);
  });

  it(`never lets a row go above ${MAX_QUANTITY} and removes it at zero`, () => {
    const full = setLineQuantity(addLine(EMPTY_CART, quavo), "TEQUAV-5234-NIL", 99);
    expect(full.lines[0]?.quantity).toBe(MAX_QUANTITY);
    expect(setLineQuantity(full, "TEQUAV-5234-NIL", 0).lines).toHaveLength(0);
    expect(removeLine(full, "TEQUAV-5234-NIL").lines).toHaveLength(0);
  });

  it("ignores products that are not in the shop", () => {
    expect(addLine(EMPTY_CART, { ...quavo, sku: "NOPE" })).toBe(EMPTY_CART);
  });
});

describe("cart totals", () => {
  it("takes 5% off with WELCOME5, in any letter case", () => {
    expect(normalisePromo(" welcome5 ")).toBe("WELCOME5");
    const summary = summarise({ ...addLine(addLine(EMPTY_CART, quavo), gavyn), promo: "WELCOME5" });
    expect(summary.subtotal).toBe(330);
    expect(summary.discount).toBe(16.5);
    expect(summary.total).toBe(313.5);
  });

  it("rejects unknown codes", () => {
    expect(normalisePromo("FREESTUFF")).toBeUndefined();
    expect(summarise({ ...addLine(EMPTY_CART, quavo), promo: "FREESTUFF" }).discount).toBe(0);
  });

  it("shows how much is left before delivery is free", () => {
    const below = summarise(addLine(EMPTY_CART, quavo));
    expect(below.freeDelivery).toBe(false);
    expect(below.toFreeDelivery).toBe(FREE_DELIVERY_FROM - 185);
    const above = summarise(addLine(EMPTY_CART, { ...quavo, quantity: 3 }));
    expect(above.freeDelivery).toBe(true);
    expect(above.toFreeDelivery).toBe(0);
    expect(above.deliveryProgress).toBe(100);
    expect(summarise(EMPTY_CART).freeDelivery).toBe(false);
  });
});

describe("saved cart", () => {
  it("reads back what was saved and drops anything broken", () => {
    const saved = JSON.stringify({ lines: [quavo, { slug: "x", sku: "y", quantity: 1 }, { ...gavyn, quantity: -4 }, "junk"], promo: "welcome5" });
    const state = parseCart(saved);
    expect(state.lines).toEqual([quavo]);
    expect(state.promo).toBe("WELCOME5");
    expect(parseCart("not json")).toBe(EMPTY_CART);
    expect(parseCart(null)).toBe(EMPTY_CART);
  });
});
