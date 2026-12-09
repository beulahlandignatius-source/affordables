import { useMemo, useSyncExternalStore } from "react";
import { PRODUCTS, type Product, type ProductVariant } from "@/lib/catalog";
import { lensPrice, parseLens, type LensChoice } from "@/lib/lenses";

/** One cart row: a product variant, bought as a frame only or with the lenses chosen for it. */
export type CartLine = { slug: string; sku: string; quantity: number; lens?: LensChoice };
export type CartState = { lines: CartLine[]; promo?: string };

export const MAX_QUANTITY = 10;
/** Orders from this amount (after discounts) get free delivery. */
export const FREE_DELIVERY_FROM = 500;
/** Promo codes and the percentage each takes off the subtotal. */
export const PROMO_CODES: Record<string, number> = { WELCOME5: 5 };

export const EMPTY_CART: CartState = { lines: [] };

/** Pairs with different lenses or prescriptions stay on separate rows. */
export function lineKey(line: Pick<CartLine, "sku" | "lens">): string {
  return line.lens ? `${line.sku}|${JSON.stringify(line.lens)}` : line.sku;
}

function findVariant(slug: string, sku: string): { product: Product; variant: ProductVariant } | undefined {
  const product = PRODUCTS.find((item) => item.slug === slug);
  const variant = product?.variants.find((item) => item.sku === sku);
  return product && variant ? { product, variant } : undefined;
}

function clamp(quantity: number): number {
  return Math.min(MAX_QUANTITY, Math.max(1, Math.floor(quantity)));
}

function withLines(state: CartState, lines: CartLine[]): CartState {
  return state.promo === undefined ? { lines } : { lines, promo: state.promo };
}

/** Adds a line; the same variant with the same lens choice stacks onto the existing row. */
export function addLine(state: CartState, line: CartLine): CartState {
  if (!findVariant(line.slug, line.sku)) return state;
  const key = lineKey(line);
  const existing = state.lines.find((item) => lineKey(item) === key);
  if (!existing) return withLines(state, [...state.lines, { ...line, quantity: clamp(line.quantity) }]);
  return withLines(state, state.lines.map((item) => (item === existing ? { ...item, quantity: clamp(item.quantity + line.quantity) } : item)));
}

/** How many of `line.quantity` still fit before the row reaches the most one order may hold; 0 for an unknown product. */
export function roomFor(state: CartState, line: CartLine): number {
  if (!findVariant(line.slug, line.sku)) return 0;
  const key = lineKey(line);
  const have = state.lines.find((item) => lineKey(item) === key)?.quantity ?? 0;
  return Math.max(0, Math.min(clamp(line.quantity), MAX_QUANTITY - have));
}

/** Sets a row's quantity; zero or less removes the row. */
export function setLineQuantity(state: CartState, key: string, quantity: number): CartState {
  if (quantity <= 0) return removeLine(state, key);
  return withLines(state, state.lines.map((item) => (lineKey(item) === key ? { ...item, quantity: clamp(quantity) } : item)));
}

export function removeLine(state: CartState, key: string): CartState {
  return withLines(state, state.lines.filter((item) => lineKey(item) !== key));
}

/** The code as stored (upper case), or undefined when it is not a valid code. */
export function normalisePromo(code: string): string | undefined {
  const tidy = code.trim().toUpperCase();
  return PROMO_CODES[tidy] === undefined ? undefined : tidy;
}

/** `unit` is the price of one pair, lenses included. */
export type CartItem = { key: string; line: CartLine; product: Product; variant: ProductVariant; unit: number; total: number };
export type CartSummary = {
  items: CartItem[];
  /** Number of pieces, counting quantities. */
  count: number;
  subtotal: number;
  promo?: string;
  discount: number;
  total: number;
  freeDelivery: boolean;
  /** Amount still to add before delivery is free. */
  toFreeDelivery: number;
  /** 0 to 100, how far the order is towards free delivery. */
  deliveryProgress: number;
};

const money = (amount: number) => Math.round(amount * 100) / 100;

/** Prices always come from the catalog, never from what was saved in the browser. */
export function summarise(state: CartState): CartSummary {
  const items = state.lines.flatMap((line): CartItem[] => {
    const found = findVariant(line.slug, line.sku);
    if (!found) return [];
    const unit = money(found.variant.price + lensPrice(line.lens));
    return [{ key: lineKey(line), line, ...found, unit, total: money(unit * line.quantity) }];
  });
  const subtotal = money(items.reduce((sum, item) => sum + item.total, 0));
  const percent = state.promo === undefined ? 0 : PROMO_CODES[state.promo] ?? 0;
  const discount = money((subtotal * percent) / 100);
  const total = money(subtotal - discount);
  const summary: CartSummary = {
    items,
    count: items.reduce((sum, item) => sum + item.line.quantity, 0),
    subtotal,
    discount,
    total,
    freeDelivery: items.length > 0 && total >= FREE_DELIVERY_FROM,
    toFreeDelivery: money(Math.max(0, FREE_DELIVERY_FROM - total)),
    deliveryProgress: Math.min(100, Math.round((total / FREE_DELIVERY_FROM) * 100)),
  };
  if (percent > 0 && state.promo !== undefined) summary.promo = state.promo;
  return summary;
}

/** Reads a saved cart, dropping anything that is not a known product row. */
export function parseCart(raw: string | null): CartState {
  if (!raw) return EMPTY_CART;
  try {
    const saved: unknown = JSON.parse(raw);
    if (typeof saved !== "object" || saved === null) return EMPTY_CART;
    const { lines, promo } = saved as { lines?: unknown; promo?: unknown };
    let state: CartState = EMPTY_CART;
    for (const entry of Array.isArray(lines) ? lines : []) {
      if (typeof entry !== "object" || entry === null) continue;
      const { slug, sku, quantity, prescription, lens: savedLens } = entry as Record<string, unknown>;
      if (typeof slug !== "string" || typeof sku !== "string" || typeof quantity !== "number" || !Number.isFinite(quantity) || quantity < 1) continue;
      // Carts saved before lens choices existed only recorded "fit prescription lenses".
      const lens = parseLens(savedLens) ?? (prescription === true ? parseLens({ type: "single-vision", rx: { mode: "later" } }) : undefined);
      state = addLine(state, lens ? { slug, sku, quantity, lens } : { slug, sku, quantity });
    }
    const code = typeof promo === "string" ? normalisePromo(promo) : undefined;
    return code === undefined ? state : { ...state, promo: code };
  } catch {
    return EMPTY_CART;
  }
}

/* ---------- Browser store: one cart per device, shared by every page ---------- */

const STORAGE_KEY = "affordables-cart";
/** The latest "added to cart" notice: which row, and how many pieces went in (0 when the row was already full). */
export type AddedNotice = { key: string; quantity: number; id: number };
type Snapshot = { cart: CartState; open: boolean; added?: AddedNotice };
const SERVER_SNAPSHOT: Snapshot = { cart: EMPTY_CART, open: false };

let snapshot = SERVER_SNAPSHOT;
let loaded = false;
const listeners = new Set<() => void>();

function publish(next: Snapshot) {
  snapshot = next;
  for (const listener of listeners) listener();
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    snapshot = { ...snapshot, cart: parseCart(window.localStorage.getItem(STORAGE_KEY)) };
  } catch {
    /* storage blocked: the cart lives for this visit only */
  }
}

function update(change: (cart: CartState) => CartState, open = snapshot.open) {
  load();
  const cart = change(snapshot.cart);
  if (cart !== snapshot.cart) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* storage blocked */
    }
  }
  // Opening the cart panel replaces the small "added" notice.
  publish(snapshot.added && !open ? { cart, open, added: snapshot.added } : { cart, open });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) publish({ ...snapshot, cart: parseCart(event.newValue) });
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  load();
  return snapshot;
}

export const cart = {
  /** Adds to the cart and slides the cart panel open. */
  add: (line: CartLine) => update((state) => addLine(state, line), true),
  /** Adds without opening the panel; returns how many pieces went in. The caller shows the notice with `announce`. */
  addQuietly: (line: CartLine): number => {
    load();
    const room = roomFor(snapshot.cart, line);
    if (room > 0) update((state) => addLine(state, { ...line, quantity: room }));
    return room;
  },
  /** Shows the small "added to cart" notice for a row. */
  announce: (key: string, quantity: number) => publish({ cart: snapshot.cart, open: false, added: { key, quantity, id: Date.now() } }),
  dismissAdded: () => { if (snapshot.added) publish({ cart: snapshot.cart, open: snapshot.open }); },
  setQuantity: (key: string, quantity: number) => update((state) => setLineQuantity(state, key, quantity)),
  remove: (key: string) => update((state) => removeLine(state, key)),
  /** Applies a code; false when the code is not valid. */
  applyPromo: (code: string): boolean => {
    const promo = normalisePromo(code);
    if (promo === undefined) return false;
    update((state) => ({ ...state, promo }));
    return true;
  },
  removePromo: () => update((state) => ({ lines: state.lines })),
  setOpen: (open: boolean) => update((state) => state, open),
  /** Empties the cart, e.g. after an order is placed. */
  clear: () => update(() => EMPTY_CART, false),
};

/** Live cart for components; empty on the server and until the saved cart is read. */
export function useCart(): CartSummary & { open: boolean; added?: AddedNotice } {
  const current = useSyncExternalStore(subscribe, getSnapshot, () => SERVER_SNAPSHOT);
  const summary = useMemo(() => summarise(current.cart), [current.cart]);
  return current.added ? { ...summary, open: current.open, added: current.added } : { ...summary, open: current.open };
}
