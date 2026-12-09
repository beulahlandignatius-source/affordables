import { z } from "zod";
import { REGIONS, normaliseGps, normalisePhone } from "@/lib/checkout";
import { lookupSku } from "@/lib/catalog";
import { stageIndex, ORDER_STATUSES, type OrderStatus } from "@/lib/order-status";

/** Rules for the customer account area: what a saved address needs, how orders are grouped, small display helpers. */

/** Up to two letters for the round badge: from the name, else from the email. */
export function initials(name: string | null | undefined, email: string | null | undefined): string {
  const words = (name ?? "").trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.[0];
  if (first) return (first + (words.length > 1 ? (words.at(-1)?.[0] ?? "") : "")).toUpperCase();
  return (email ?? "").trim().slice(0, 1).toUpperCase() || "A";
}

/** "Nov 2024" for the "Member since" badge. */
export function memberSince(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
}

/** The order tabs: "Being prepared" covers preparing and packed. */
export const ORDER_FILTERS = [
  { id: "all", label: "All", statuses: ORDER_STATUSES },
  { id: "placed", label: "Placed", statuses: ["placed"] },
  { id: "preparing", label: "Being prepared", statuses: ["preparing", "packed"] },
  { id: "on_the_way", label: "On the way", statuses: ["on_the_way"] },
  { id: "delivered", label: "Delivered", statuses: ["delivered"] },
] as const;
export type OrderFilter = (typeof ORDER_FILTERS)[number]["id"];

/** An order is active until it is delivered or collected. */
export function isActiveOrder(status: OrderStatus): boolean {
  return stageIndex(status) < ORDER_STATUSES.length - 1;
}
export function orderMatches(status: OrderStatus, filter: OrderFilter): boolean {
  const statuses: readonly OrderStatus[] = ORDER_FILTERS.find((item) => item.id === filter)?.statuses ?? [];
  return statuses.includes(status);
}

/**
 * Where to send a customer after sign-in: only a page of this site, never the sign-in pages
 * themselves and never another website.
 */
export function safeNext(value: unknown): string | undefined {
  if (typeof value !== "string" || value.length > 300 || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return undefined;
  const path = value.split(/[?#]/)[0] ?? "";
  if (path === "/auth" || path.startsWith("/auth/") || path === "/reset-password") return undefined;
  return value;
}

/** The first name to greet a customer with, from their profile name or sign-in details. */
export function firstName(name: string | null | undefined): string {
  return (name ?? "").trim().split(/\s+/)[0] ?? "";
}

export const ADDRESS_LABELS = ["Home", "Office", "Family"] as const;

export const addressSchema = z.object({
  label: z.enum(ADDRESS_LABELS),
  recipient: z.string().trim().min(2, "Enter the recipient's full name.").max(80),
  phone: z.string().max(24).refine((value) => normalisePhone(value) !== undefined, "Enter a Ghana phone number, like 024 123 4567."),
  gps: z.string().max(20).refine((value) => normaliseGps(value) !== undefined, "Enter a GhanaPost GPS address like GA-183-8164."),
  street: z.string().trim().max(120),
  area: z.string().trim().min(2, "Enter the town or area.").max(80),
  region: z.enum(REGIONS, "Choose a region."),
  landmark: z.string().trim().max(160),
  isDefault: z.boolean(),
});
export type AddressInput = z.infer<typeof addressSchema>;

/** The first message per field, keyed by field name. */
export function addressErrors(input: unknown): Record<string, string> {
  const result = addressSchema.safeParse(input);
  const errors: Record<string, string> = {};
  if (result.success) return errors;
  for (const issue of result.error.issues) errors[issue.path.join(".")] ??= issue.message;
  return errors;
}

/** New passwords need 8 characters or more and must be typed the same twice. */
export function passwordProblem(password: string, again: string): string | undefined {
  if (password.length < 8) return "Use at least 8 characters.";
  if (password !== again) return "The two passwords don't match.";
  return undefined;
}

export type OrderItem = { name: string; sku: string; detail: string; lens?: string; quantity: number; total: number };

/** Reads the items saved with an order; anything that is not an item is left out. */
export function readItems(value: unknown): OrderItem[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry): OrderItem[] => {
    if (typeof entry !== "object" || entry === null) return [];
    const row = entry as Record<string, unknown>;
    const name = row["name"];
    const quantity = row["quantity"];
    const total = row["total"];
    if (typeof name !== "string" || typeof quantity !== "number" || typeof total !== "number") return [];
    const item: OrderItem = { name, quantity, total, sku: typeof row["sku"] === "string" ? row["sku"] : "", detail: typeof row["detail"] === "string" ? row["detail"] : "" };
    const lens = row["lens"];
    return [typeof lens === "string" ? { ...item, lens } : item];
  });
}

/**
 * Cart lines for buying an order again. Items the shop no longer lists and items with lenses
 * (the prescription has to be chosen again on the product page) are counted as skipped.
 */
export function reorderLines(items: OrderItem[]): { lines: { slug: string; sku: string; quantity: number }[]; skipped: number } {
  const lines = items.flatMap((item) => {
    const match = item.sku && item.lens === undefined ? lookupSku(item.sku).exact : undefined;
    return match ? [{ slug: match.product.slug, sku: match.variant.sku, quantity: item.quantity }] : [];
  });
  return { lines, skipped: items.length - lines.length };
}

/** Where an order is going, as short lines: the branch for pickup, or the delivery address. */
export function destinationLines(value: unknown, branchName: (id: string) => string | undefined): { pickup: boolean; lines: string[] } {
  const row = typeof value === "object" && value !== null ? (value as Record<string, unknown>) : {};
  const text = (key: string) => (typeof row[key] === "string" && row[key] !== "" ? [row[key]] : []);
  if (row["mode"] === "pickup") {
    const branch = typeof row["branch"] === "string" ? branchName(row["branch"]) : undefined;
    return { pickup: true, lines: branch ? [branch] : [] };
  }
  return { pickup: false, lines: [...text("gps"), ...text("town"), ...text("region"), ...text("landmark")] };
}

export const STATUS_LABELS: Record<OrderStatus, string> = { placed: "Order placed", preparing: "Being prepared", packed: "Packed", on_the_way: "On the way", delivered: "Delivered" };
export const PAYMENT_LABELS: Record<string, string> = { momo: "Mobile money", card: "Card", bank: "Bank transfer", cod: "Pay on delivery" };

/** "9 Dec 2026, 10:42" in Ghana time. */
export function formatWhen(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Africa/Accra" });
}

/** How far an order has come, as a share of the journey from 0 to 1. */
export function orderProgress(status: OrderStatus): number {
  return stageIndex(status) / (ORDER_STATUSES.length - 1);
}

/**
 * Product slugs a customer may review: every product still in the shop that arrived in a
 * delivered order, each once, most recent order first.
 */
export function reviewableSlugs(orders: readonly { status: OrderStatus; items: readonly OrderItem[] }[]): string[] {
  const slugs = orders
    .filter((order) => order.status === "delivered")
    .flatMap((order) => order.items.flatMap((item) => {
      const match = item.sku ? lookupSku(item.sku).exact : undefined;
      return match ? [match.product.slug] : [];
    }));
  return [...new Set(slugs)];
}

export const REVIEW_MAX = 1000;
export const REVIEW_SCORES = [1, 2, 3, 4, 5] as const;
export const SCORE_WORDS: Record<number, string> = { 1: "Poor", 2: "Fair", 3: "Good", 4: "Very good", 5: "Excellent" };

/** A review needs a whole score from 1 to 5; the comment is optional and at most 1,000 characters. */
export function reviewProblem(rating: number | undefined, body: string): string | undefined {
  if (rating === undefined || !Number.isInteger(rating) || rating < 1 || rating > 5) return "Choose a score from 1 to 5.";
  if (body.trim().length > REVIEW_MAX) return `Keep your comment under ${REVIEW_MAX.toLocaleString("en-GB")} characters.`;
  return undefined;
}
