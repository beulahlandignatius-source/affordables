import { describe, expect, it } from "vitest";
import { buildOrder, checkoutErrors, checkoutSchema, deliveryFee, makeReference, normaliseGps, normalisePhone, regionFee } from "@/lib/checkout";
import { addLine, EMPTY_CART, summarise } from "@/lib/cart";

const quavo = { slug: "quavo-frames-824191", sku: "TEQUAV-5234-NIL", quantity: 1 }; // GH₵185.00
const base = {
  name: "Ama Mensah", email: "Ama@Example.com", phone: "+233 24 123 4567",
  fulfilment: { mode: "delivery", region: "Ashanti", gps: "ak-039-5028", town: "Adum", landmark: "" },
  payment: { method: "cod" },
  cart: { lines: [quavo] },
};

describe("addresses and phone numbers", () => {
  it("accepts GhanaPost GPS addresses in any letter case", () => {
    expect(normaliseGps(" ga-183-8164 ")).toBe("GA-183-8164");
    expect(normaliseGps("GA1838164")).toBeUndefined();
    expect(normaliseGps("12 Oxford Street")).toBeUndefined();
  });

  it("accepts Ghana mobile numbers with or without +233", () => {
    expect(normalisePhone("+233 24 123 4567")).toBe("0241234567");
    expect(normalisePhone("024-123-4567")).toBe("0241234567");
    expect(normalisePhone("12345")).toBeUndefined();
  });
});

describe("delivery fee", () => {
  const small = summarise(addLine(EMPTY_CART, quavo));
  const large = summarise(addLine(EMPTY_CART, { ...quavo, quantity: 3 }));

  it("charges by region below the free-delivery amount", () => {
    expect([regionFee("Greater Accra"), regionFee("Ashanti"), regionFee("Volta")]).toEqual([20, 30, 40]);
    expect(deliveryFee(small, { mode: "delivery", region: "Greater Accra" })).toBe(20);
  });

  it("is free for branch pickup and for orders of GH₵500 and above", () => {
    expect(deliveryFee(small, { mode: "pickup" })).toBe(0);
    expect(deliveryFee(large, { mode: "delivery", region: "Volta" })).toBe(0);
  });
});

describe("placing an order", () => {
  it("prices the order from the catalog, whatever the browser sent", () => {
    const input = checkoutSchema.parse({ ...base, cart: { lines: [{ ...quavo, price: 1, total: 1 }], promo: "welcome5" } });
    const order = buildOrder(input, "AGH-TEST22", "2026-12-09T10:00:00.000Z");
    expect(order?.subtotal).toBe(185);
    expect(order?.discount).toBe(9.25);
    expect(order?.deliveryFee).toBe(30);
    expect(order?.total).toBe(205.75);
    expect(order?.email).toBe("ama@example.com");
    expect(order?.phone).toBe("0241234567");
    expect(order?.destination).toMatchObject({ gps: "AK-039-5028" });
  });

  it("includes lens prices and refuses a cart with nothing we sell", () => {
    const withLens = checkoutSchema.parse({ ...base, fulfilment: { mode: "pickup", branch: "osu" }, cart: { lines: [{ slug: "test-product-in-stock", sku: "ASOVAL-2101-BLK", quantity: 2, lens: { type: "bifocal", rx: { mode: "later" } } }] } });
    const order = buildOrder(withLens, "AGH-TEST22", "2026-12-09T10:00:00.000Z");
    expect(order?.total).toBe(499.98);
    expect(order?.items[0]?.lens).toBe("Bifocal lenses");
    expect(buildOrder(checkoutSchema.parse({ ...base, cart: { lines: [{ slug: "x", sku: "y", quantity: 1 }] } }), "AGH-TEST22", "")).toBeUndefined();
  });

  it("reports what is missing, field by field", () => {
    const errors = checkoutErrors({ ...base, name: "", email: "nope", fulfilment: { mode: "delivery", region: "", gps: "somewhere", town: "", landmark: "" }, payment: { method: "momo", network: "mtn", number: "1" } });
    expect(Object.keys(errors).sort()).toEqual(["email", "fulfilment.gps", "fulfilment.region", "fulfilment.town", "name", "payment.number"]);
    expect(checkoutErrors(base)).toEqual({});
  });

  it("makes order numbers like AGH-7K3M9P", () => {
    expect(makeReference(new Uint8Array([0, 1, 2, 3, 4, 5]))).toBe("AGH-ABCDEF");
    expect(makeReference(new Uint8Array([255, 31, 32, 7, 8, 9]))).toMatch(/^AGH-[A-HJ-NP-Z2-9]{6}$/);
  });
});
