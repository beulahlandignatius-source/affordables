import { useSyncExternalStore } from "react";
import type { Product } from "@/lib/catalog";

/** What a shopper looked at on this device, and what to suggest next. Shared by the shop, product pages and the account. */

export const RECENT_LIMIT = 12;

/** Puts a product at the front of the recently viewed list, once, keeping the newest few. */
export function pushRecent(list: readonly string[], slug: string, limit = RECENT_LIMIT): string[] {
  return [slug, ...list.filter((item) => item !== slug)].slice(0, limit);
}

/**
 * Products to suggest: never ones the shopper already viewed or saved (`seeds`); products that share a
 * category or group with those come first, then the rest in shop order.
 */
export function recommendFor(products: readonly Product[], seeds: readonly string[], limit: number): Product[] {
  const seen = products.filter((product) => seeds.includes(product.slug));
  const liked = new Set(seen.flatMap((product) => [product.category, product.group]));
  const rest = products.filter((product) => !seeds.includes(product.slug));
  const close = rest.filter((product) => liked.has(product.category) || liked.has(product.group));
  return [...close, ...rest.filter((product) => !close.includes(product))].slice(0, limit);
}

const STORAGE_KEY = "agh-recently-viewed";
const EMPTY: string[] = [];
let recent: string[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (Array.isArray(saved)) recent = saved.filter((item): item is string => typeof item === "string").slice(0, RECENT_LIMIT);
  } catch {
    /* storage blocked or unreadable: start empty */
  }
}

/** Remembers that the shopper opened a product. */
export function recordView(slug: string): void {
  load();
  if (recent[0] === slug) return;
  recent = pushRecent(recent, slug);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(recent));
  } catch {
    /* storage blocked */
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Product slugs the shopper opened on this device, newest first; empty on the server. */
export function useRecentlyViewed(): string[] {
  return useSyncExternalStore(subscribe, () => { load(); return recent; }, () => EMPTY);
}
