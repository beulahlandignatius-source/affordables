import { z } from "zod";
import { parseCart, summarise, type CartState, type CartSummary } from "@/lib/cart";
import { formatPrice } from "@/lib/catalog";
import { lensInfo, prescriptionLabel } from "@/lib/lenses";

/** Checkout rules shared by the checkout page and the server: where we deliver, what it costs, how to pay. */

export const REGIONS = ["Greater Accra", "Ashanti", "Central", "Eastern", "Western", "Western North", "Volta", "Oti", "Bono", "Bono East", "Ahafo", "Northern", "Savannah", "North East", "Upper East", "Upper West"] as const;
export type Region = (typeof REGIONS)[number];

/** Delivery fee per region for orders below the free-delivery amount. */
const REGION_FEES: Partial<Record<Region, number>> = { "Greater Accra": 20, Ashanti: 30 };
const OTHER_REGION_FEE = 40;
export function regionFee(region: Region): number {
  return REGION_FEES[region] ?? OTHER_REGION_FEE;
}

export const BRANCHES = [
  { id: "osu", name: "Osu branch", city: "Accra" },
  { id: "east-legon", name: "East Legon branch", city: "Accra" },
  { id: "kumasi", name: "Kumasi branch", city: "Kumasi" },
] as const;
export type BranchId = (typeof BRANCHES)[number]["id"];

export const MOMO_NETWORKS = [
  { id: "mtn", name: "MTN MoMo" },
  { id: "telecel", name: "Telecel Cash" },
  { id: "airteltigo", name: "AirtelTigo Money" },
] as const;

export const PAYMENT_METHODS = [
  { id: "momo", name: "Mobile money", text: "MTN MoMo, Telecel Cash or AirtelTigo Money." },
  { id: "card", name: "Card", text: "Visa or Mastercard, through a secure payment link." },
  { id: "bank", name: "Bank transfer", text: "Transfer from your bank; we ship once it arrives." },
  { id: "cod", name: "Pay on delivery", text: "Pay when your order arrives or when you collect it." },
] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number]["id"];

/** GhanaPost GPS digital address, e.g. GA-183-8164. */
const GPS_PATTERN = /^[A-Z]{2}-\d{3,4}-\d{4}$/;
export function normaliseGps(value: string): string | undefined {
  const tidy = value.trim().toUpperCase().replace(/\s+/g, "");
  return GPS_PATTERN.test(tidy) ? tidy : undefined;
}

/** A Ghana mobile number as 0XXXXXXXXX; accepts +233 and spaces or dashes. */
export function normalisePhone(value: string): string | undefined {
  const digits = value.replace(/[\s\-().]/g, "").replace(/^\+?233/, "0");
  return /^0[235]\d{8}$/.test(digits) ? digits : undefined;
}

const phone = (message: string) => z.string().max(24).refine((value) => normalisePhone(value) !== undefined, message);

const delivery = z.object({
  mode: z.literal("delivery"),
  region: z.enum(REGIONS, "Choose your region."),
  gps: z.string().max(20).refine((value) => normaliseGps(value) !== undefined, "Enter a GhanaPost GPS address like GA-183-8164."),
  town: z.string().trim().min(2, "Enter your town or area.").max(80),
  landmark: z.string().trim().max(160),
});
const pickup = z.object({
  mode: z.literal("pickup"),
  branch: z.enum(BRANCHES.map((branch) => branch.id) as [BranchId, ...BranchId[]], "Choose a branch."),
});

const payment = z.discriminatedUnion("method", [
  z.object({ method: z.literal("momo"), network: z.enum(MOMO_NETWORKS.map((network) => network.id) as ["mtn", "telecel", "airteltigo"], "Choose your network."), number: phone("Enter the mobile money number to charge.") }),
  z.object({ method: z.literal("card") }),
  z.object({ method: z.literal("bank") }),
  z.object({ method: z.literal("cod") }),
]);

export const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(80),
  email: z.string().trim().max(254).pipe(z.email("Enter a valid email address.")),
  phone: phone("Enter a Ghana phone number, like 024 123 4567."),
  fulfilment: z.discriminatedUnion("mode", [delivery, pickup]),
  payment,
  /** The cart as saved on the device; the server re-reads every price from the catalog. */
  cart: z.object({ lines: z.array(z.unknown()).min(1, "Your cart is empty.").max(30), promo: z.string().max(20).optional() }),
});
export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type Fulfilment = CheckoutInput["fulfilment"];

/** Field errors keyed by dotted path, e.g. `fulfilment.gps`; the first message per field wins. */
export function checkoutErrors(input: unknown): Record<string, string> {
  const result = checkoutSchema.safeParse(input);
  const errors: Record<string, string> = {};
  if (result.success) return errors;
  for (const issue of result.error.issues) {
    const key = issue.path.join(".");
    errors[key] ??= issue.message;
  }
  return errors;
}

/** Delivery is free for pickup and for orders that reach the free-delivery amount. */
export function deliveryFee(summary: CartSummary, fulfilment: { mode: "pickup" } | { mode: "delivery"; region: Region }): number {
  if (fulfilment.mode === "pickup" || summary.freeDelivery) return 0;
  return regionFee(fulfilment.region);
}

export type PlacedItem = { name: string; sku: string; detail: string; lens?: string; prescription?: string; quantity: number; unit: number; total: number };
export type PlacedOrder = {
  reference: string;
  placedAt: string;
  name: string;
  email: string;
  phone: string;
  destination: { mode: "delivery"; region: Region; gps: string; town: string; landmark: string } | { mode: "pickup"; branch: BranchId };
  payment: { method: PaymentMethod; network?: string; number?: string };
  items: PlacedItem[];
  promo?: string;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
};

/** Prices an order from the catalog; undefined when nothing in the cart is a product we sell. */
export function buildOrder(input: CheckoutInput, reference: string, placedAt: string): PlacedOrder | undefined {
  const state: CartState = parseCart(JSON.stringify(input.cart));
  const summary = summarise(state);
  if (summary.items.length === 0) return undefined;
  const fee = deliveryFee(summary, input.fulfilment);
  const order: PlacedOrder = {
    reference,
    placedAt,
    name: input.name,
    email: input.email.toLowerCase(),
    phone: normalisePhone(input.phone) ?? input.phone,
    destination: input.fulfilment.mode === "pickup"
      ? { mode: "pickup", branch: input.fulfilment.branch }
      : { mode: "delivery", region: input.fulfilment.region, gps: normaliseGps(input.fulfilment.gps) ?? input.fulfilment.gps, town: input.fulfilment.town, landmark: input.fulfilment.landmark },
    payment: input.payment.method === "momo"
      ? { method: "momo", network: input.payment.network, number: normalisePhone(input.payment.number) ?? input.payment.number }
      : { method: input.payment.method },
    items: summary.items.map((item) => {
      const picks = Object.entries(item.variant.picks).filter(([label]) => /colou?r|size/i.test(label)).map(([label, value]) => `${label}: ${value}`).join(" · ");
      const line: PlacedItem = { name: item.product.name, sku: item.variant.sku, detail: picks || item.product.group, quantity: item.line.quantity, unit: item.unit, total: item.total };
      if (item.line.lens) {
        line.lens = `${lensInfo(item.line.lens.type)?.name ?? "Prescription"} lenses`;
        line.prescription = prescriptionLabel(item.line.lens.rx);
      }
      return line;
    }),
    subtotal: summary.subtotal,
    discount: summary.discount,
    deliveryFee: fee,
    total: Math.round((summary.total + fee) * 100) / 100,
  };
  if (summary.promo) order.promo = summary.promo;
  return order;
}

export function paymentLabel(payment: PlacedOrder["payment"]): string {
  if (payment.method === "momo") return `${MOMO_NETWORKS.find((network) => network.id === payment.network)?.name ?? "Mobile money"} · ${payment.number ?? ""}`.trim();
  return PAYMENT_METHODS.find((method) => method.id === payment.method)?.name ?? "Payment";
}

/** What the shopper should expect next for the way they chose to pay. */
export function paymentNextStep(order: PlacedOrder): string {
  const collect = order.destination.mode === "pickup";
  switch (order.payment.method) {
    case "momo": return `We will send a mobile money payment request for ${formatPrice(order.total)} to ${order.payment.number ?? "your number"}. Your order is prepared as soon as it is approved.`;
    case "card": return `We will email a secure card payment link for ${formatPrice(order.total)} to ${order.email}.`;
    case "bank": return `We will email our bank details to ${order.email}. Your order is prepared once the transfer of ${formatPrice(order.total)} arrives.`;
    case "cod": return collect ? `Pay ${formatPrice(order.total)} when you collect your order at the branch.` : `Pay ${formatPrice(order.total)} when your order is delivered.`;
  }
}

export function destinationLines(order: PlacedOrder): string[] {
  if (order.destination.mode === "pickup") {
    const branch = BRANCHES.find((item) => item.id === (order.destination as { branch: BranchId }).branch);
    return [`Pickup at ${branch?.name ?? "branch"}`, branch?.city ?? ""].filter(Boolean);
  }
  const { gps, town, region, landmark } = order.destination;
  return [gps, `${town}, ${region}`, landmark].filter(Boolean);
}

/** Order numbers look like AGH-7K3M9P; letters and digits that are easy to tell apart. */
const REFERENCE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function makeReference(randomBytes: Uint8Array): string {
  return `AGH-${Array.from(randomBytes.slice(0, 6), (byte) => REFERENCE_ALPHABET[byte % REFERENCE_ALPHABET.length]).join("")}`;
}

/* ---------- Orders placed from this device (for the confirmation page and invoice) ---------- */

const PLACED_KEY = "affordables-orders";

export function readPlacedOrders(): PlacedOrder[] {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(PLACED_KEY) ?? "[]");
    return Array.isArray(saved) ? (saved as PlacedOrder[]).filter((order) => typeof order?.reference === "string" && Array.isArray(order.items)) : [];
  } catch {
    return [];
  }
}

export function rememberPlacedOrder(order: PlacedOrder) {
  try {
    window.localStorage.setItem(PLACED_KEY, JSON.stringify([order, ...readPlacedOrders().filter((item) => item.reference !== order.reference)].slice(0, 10)));
  } catch {
    /* storage blocked: the confirmation page falls back to order tracking */
  }
}
