import type { SiteLink } from "@/lib/site-nav";

/** Products shown on redesigned pages; values come from the imported storefront. */
export type CatalogProduct = {
  name: string;
  to: SiteLink["to"];
  image: string;
  /** Category or brand line shown under the name. */
  detail: string;
  sku: string;
  price: string;
  priceFrom?: boolean;
  rating?: string;
};

export const BESTSELLERS: CatalogProduct[] = [
  { name: "Gavyn Sunnies", to: "/products/gavyn-sunnies-602600", image: "/site-assets/19274f1ecef70ea7.jpg", detail: "Sunglasses", sku: "SUGAVY-2349-NIL", price: "GH₵145.00", rating: "3.8" },
  { name: "Quavo Frames", to: "/products/quavo-frames-824191", image: "/site-assets/c68bdfc5b099cee4.jpg", detail: "Frames", sku: "TEQUAV-5234-NIL", price: "GH₵185.00", rating: "4.1" },
  { name: "Test Product In Stock", to: "/products/test-product-in-stock", image: "/site-assets/1eb6aaf4b156cdd2.png", detail: "Aspen", sku: "TEST-IN-STOCK-01", price: "GH₵29.99", rating: "4.1" },
  { name: "Test Product Discounted", to: "/products/test-product-discounted", image: "/site-assets/1eb6aaf4b156cdd2.png", detail: "Aspen", sku: "TEST-DISCOUNTED-01", price: "GH₵49.99", rating: "3.8" },
  { name: "Test Product Featured", to: "/products/test-product-featured", image: "/site-assets/1eb6aaf4b156cdd2.png", detail: "Aspen", sku: "TEST-FEATURED-01", price: "GH₵29.99", rating: "4.1" },
  { name: "Test Product Alpha", to: "/products/test-product-alpha", image: "/site-assets/ed39e23d9e20c1e2.png", detail: "Test Brand", sku: "TEST-ALPHA-001", price: "GH₵29.99", rating: "4.0" },
];

export const FEATURED_PRODUCT: CatalogProduct = {
  name: "Test Product Featured", to: "/products/test-product-featured", image: "/site-assets/1eb6aaf4b156cdd2.png", detail: "Frames · Unisex · Black", sku: "TEST-FEATURED-01", price: "GH₵29.99",
};

export const SALE_PRODUCT: CatalogProduct = {
  name: "Test Product Discounted", to: "/products/test-product-discounted", image: "/site-assets/1eb6aaf4b156cdd2.png", detail: "Frames · Unisex", sku: "TEST-DISCOUNTED-01", price: "GH₵49.99", priceFrom: true,
};

/* ---------- Full store catalog (store and product pages) ---------- */

export type ProductImage = { src: string; width: number; height: number };

export type ProductVariant = {
  sku: string;
  price: number;
  /** Price before the discount, when the variant is on sale. */
  was?: number;
  /** The option value this variant has for each option label. */
  picks: Record<string, string>;
};

export type ProductReview = {
  title: string;
  author: string;
  date: string;
  rating: number;
  verified?: boolean;
  text: string;
  helpful: number;
  unhelpful: number;
};

export type Product = {
  slug: string;
  to: SiteLink["to"];
  name: string;
  category: string;
  group: string;
  brand?: string;
  summary: string;
  description: string;
  /** Gallery photos; empty when the product has no photo. */
  images: ProductImage[];
  /** Photo used on store cards. */
  cardImage?: ProductImage;
  options: { label: string; values: string[] }[];
  variants: ProductVariant[];
  /** Whether "Fit prescription lenses" is offered. */
  prescription: boolean;
  badge?: string;
  similar: string[];
  reviews: ProductReview[];
};

const CARE =
  "These lightweight frames are built for all-day wear, with flexible hinges, adjustable nose pads and temple tips that sit comfortably behind the ear. The lenses block blue light from screens and reduce glare from overhead lighting, which helps with eye strain during long working days. Each pair ships with a hard case, a microfibre cleaning cloth and a printed care guide covering cleaning, storage and adjusting the fit at home.";
const SEEDED = "Seeded test product for checking the store pages.";
const TEST_PHOTO: ProductImage = { src: "/site-assets/1eb6aaf4b156cdd2.png", width: 400, height: 400 };
const TEST_CARD: ProductImage = { src: "/site-assets/store-149cece8f6fc.png", width: 400, height: 400 };
const FRAME_SLUGS = ["test-product-low-stock", "test-product-no-image", "test-product-variants", "test-product-discounted", "test-product-long-text", "test-product-in-stock", "test-product-featured"];

function single(sku: string, price: number, picks: Record<string, string>, was?: number): { options: Product["options"]; variants: ProductVariant[] } {
  return {
    options: Object.entries(picks).map(([label, value]) => ({ label, values: [value] })),
    variants: [was === undefined ? { sku, price, picks } : { sku, price, was, picks }],
  };
}

function frame(slug: string, to: SiteLink["to"], name: string, sku: string, extra: Partial<Product> = {}, price = 29.99, was?: number): Product {
  return {
    slug, to, name,
    category: "Frames Unisex", group: "Frame", brand: "Aspen",
    summary: SEEDED,
    description: `${name} is a seeded test product. ${CARE}`,
    images: [TEST_PHOTO], cardImage: TEST_CARD,
    ...single(sku, price, { Color: "Black" }, was),
    prescription: true,
    similar: FRAME_SLUGS.filter((other) => other !== slug),
    reviews: [],
    ...extra,
  };
}

export const PRODUCTS: Product[] = [
  {
    slug: "test-product-alpha", to: "/products/test-product-alpha", name: "Test Product Alpha",
    category: "Test Category", group: "Test Group", brand: "Test Brand",
    summary: "Test product for automated testing", description: "A test product for E2E testing",
    images: [{ src: "/site-assets/ed39e23d9e20c1e2.png", width: 400, height: 400 }],
    cardImage: { src: "/site-assets/store-f7b4846de403.svg", width: 400, height: 400 },
    ...single("TEST-ALPHA-001", 29.99, {}),
    prescription: false, similar: ["test-product-beta", "quavo-frames-824191"], reviews: [],
  },
  {
    slug: "test-product-beta", to: "/products/test-product-beta", name: "Test Product Beta",
    category: "Test Category", group: "Test Group", brand: "Test Brand",
    summary: "Second test product", description: "Another test product for E2E testing",
    images: [{ src: "/site-assets/82d05019c67c07a3.png", width: 606, height: 606 }],
    cardImage: { src: "/site-assets/store-62a591d943ef.svg", width: 400, height: 400 },
    ...single("TEST-BETA-001", 49.99, {}),
    prescription: false, similar: ["test-product-alpha", "quavo-frames-824191"], reviews: [],
  },
  {
    slug: "quavo-frames-824191", to: "/products/quavo-frames-824191", name: "Quavo Frames",
    category: "Test Category", group: "Test Group",
    summary: "Lightweight blue light protection frame", description: "Lightweight blue light protection frame",
    images: [{ src: "/site-assets/c68bdfc5b099cee4.jpg", width: 860, height: 550 }],
    cardImage: { src: "/site-assets/store-b96612b138fe.jpg", width: 860, height: 550 },
    ...single("TEQUAV-5234-NIL", 185, { Colour: "Blue", Gender: "Unisex", Material: "Pc", "Lens Width": "55", "Frame Shape": "Round", "Bridge Width": "17", "Temple Length": "138", "Prescription Compatible": "Yes" }),
    prescription: false, similar: ["test-product-alpha", "test-product-beta"], reviews: [],
  },
  {
    slug: "gavyn-sunnies-602600", to: "/products/gavyn-sunnies-602600", name: "Gavyn Sunnies",
    category: "sunglasses", group: "eyewear",
    summary: "Sleek black sunglasses", description: "Sleek black sunglasses for a classic look",
    images: [{ src: "/site-assets/34da57406f416b6e.jpg", width: 600, height: 600 }],
    cardImage: { src: "/site-assets/store-ece1b139c367.jpg", width: 860, height: 550 },
    ...single("SUGAVY-2349-NIL", 145, { Colour: "Black", Gender: "Unisex", Material: "Pc", "Lens Width": "56", "Bridge Width": "19", "Temple Length": "147", "Prescription Compatible": "Yes" }),
    prescription: false, similar: [], reviews: [],
  },
  frame("test-product-in-stock", "/products/test-product-in-stock", "Test Product In Stock", "TEST-IN-STOCK-01", {
    reviews: [{ title: "Clear lenses and a comfortable fit", author: "Test C.", date: "Oct 12, 2026", rating: 5, verified: true, text: "The frames arrived quickly and the lenses are perfectly clear. I wear them all day without any discomfort.", helpful: 1, unhelpful: 1 }],
  }),
  frame("test-product-low-stock", "/products/test-product-low-stock", "Test Product Low Stock", "TEST-LOW-STOCK-01"),
  frame("test-product-no-image", "/products/test-product-no-image", "Test Product No Image", "TEST-NO-IMAGE-01", { images: [] }),
  frame("test-product-featured", "/products/test-product-featured", "Test Product Featured", "TEST-FEATURED-01", {
    badge: "Popular",
    reviews: [{ title: "A very detailed review", author: "Test C.", date: "Oct 12, 2026", rating: 4, text: "I compared these frames with several others before ordering and kept notes on fit, weight and lens clarity. I compared these frames with several others before ordering and kept notes on fit, weight and lens clarity. I compared these frames with several others before ordering and kept notes on fit, w...", helpful: 0, unhelpful: 0 }],
  }),
  frame("test-product-variants", "/products/test-product-variants", "Test Product Variants", "TEST-VARIANTS-01", {
    options: [{ label: "Size", values: ["42 18 155", "47 19 135"] }, { label: "Color", values: ["Blue", "Leopard", "Black"] }],
    variants: [
      { sku: "TEST-VARIANTS-01", price: 34.99, picks: { Size: "42 18 155", Color: "Blue" } },
      { sku: "TEST-VARIANTS-02", price: 34.99, picks: { Size: "42 18 155", Color: "Black" } },
      { sku: "TEST-VARIANTS-03", price: 39.99, picks: { Size: "47 19 135", Color: "Leopard" } },
    ],
  }),
  frame("test-product-discounted", "/products/test-product-discounted", "Test Product Discounted", "TEST-DISCOUNTED-01", {}, 39.99, 49.99),
  frame("test-product-long-text", "/products/test-product-long-text", "Test Product Long Text", "TEST-LONG-TEXT-01", {
    summary: "Lightweight blue light frames with flexible hinges, adjustable nose pads and anti-glare lenses for long screen days. Ships with a hard case, cleaning cloth and care guide, and fits most face shapes without a trip to the optician.",
    description: Array.from({ length: 8 }, () => CARE).join(" "),
  }),
];

export function getProduct(slug: string): Product {
  const product = PRODUCTS.find((item) => item.slug === slug);
  if (!product) throw new Error(`Unknown product: ${slug}`);
  return product;
}

export function formatPrice(amount: number): string {
  return `GH₵${amount.toFixed(2)}`;
}

/** Lowest variant price and the price it was discounted from, if any. */
export function startingPrice(product: Product): { price: number; was?: number } {
  const cheapest = [...product.variants].sort((a, b) => a.price - b.price)[0];
  if (!cheapest) return { price: 0 };
  return cheapest.was === undefined ? { price: cheapest.price } : { price: cheapest.price, was: cheapest.was };
}

export function discountPercent(price: number, was: number): number {
  return Math.round((1 - price / was) * 100);
}

/** The variants that agree with every option picked so far. */
export function matchingVariants(product: Product, picks: Record<string, string>): ProductVariant[] {
  return product.variants.filter((variant) => Object.entries(picks).every(([label, value]) => variant.picks[label] === value));
}

/** Picks after choosing a value; picks that no variant can combine with it are dropped. */
export function choosePick(product: Product, picks: Record<string, string>, label: string, value: string): Record<string, string> {
  const next = { ...picks, [label]: value };
  return matchingVariants(product, next).length > 0 ? next : { [label]: value };
}

export function productHead(slug: string) {
  const product = getProduct(slug);
  const title = `${product.name} — Affordables`;
  const description = `${product.name}: price, options and details at AffordablesGH.`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}

export type StoreItem = { key: string; product: Product; variant?: ProductVariant; price: number; was?: number };
export type StoreQuery = { q: string; sort: string; group: string; list: string; filters: string[] };

export const STORE_GROUPS = ["Test Group", "eyewear", "Frame"];

/** Filter groups shown in the store sidebar: categories first, then every option label. */
export function storeFilterGroups(): { label: string; values: string[] }[] {
  const groups = new Map<string, Set<string>>();
  const add = (label: string, value: string) => groups.set(label, (groups.get(label) ?? new Set()).add(value));
  for (const product of PRODUCTS) for (const option of product.options) for (const value of option.values) add(option.label, value);
  const sorted = [...groups.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([label, values]) => ({ label, values: [...values].sort() }));
  return [{ label: "Categories", values: [...new Set(PRODUCTS.map((product) => product.category))].sort((a, b) => a.localeCompare(b)) }, ...sorted];
}

function itemValues(item: StoreItem, label: string): string[] {
  if (label === "Categories") return [item.product.category];
  if (item.variant) return [item.variant.picks[label]].filter((value): value is string => value !== undefined);
  return item.product.options.find((option) => option.label === label)?.values ?? [];
}

/** The products (or single variants) the store lists for a search, group, filters and sort order. */
export function storeItems(query: StoreQuery): StoreItem[] {
  const all: StoreItem[] = PRODUCTS.flatMap((product) => {
    if (query.list === "variants") {
      return product.variants.map((variant) => ({ key: variant.sku, product, variant, price: variant.price, ...(variant.was === undefined ? {} : { was: variant.was }) }));
    }
    return [{ key: product.slug, product, ...startingPrice(product) }];
  });
  const wanted = new Map<string, string[]>();
  for (const entry of query.filters) {
    const cut = entry.indexOf(":");
    if (cut < 1) continue;
    const label = entry.slice(0, cut);
    wanted.set(label, [...(wanted.get(label) ?? []), entry.slice(cut + 1)]);
  }
  const text = query.q.trim().toLowerCase();
  const kept = all.filter((item) => {
    if (query.group !== "all" && item.product.group !== query.group) return false;
    if (text && ![item.product.name, item.product.category, item.product.group, item.product.brand ?? "", item.variant?.sku ?? ""].some((field) => field.toLowerCase().includes(text))) return false;
    return [...wanted.entries()].every(([label, values]) => itemValues(item, label).some((value) => values.includes(value)));
  });
  const byName = (a: StoreItem, b: StoreItem) => a.product.name.localeCompare(b.product.name);
  if (query.sort === "price-asc") kept.sort((a, b) => a.price - b.price);
  else if (query.sort === "price-desc") kept.sort((a, b) => b.price - a.price);
  else if (query.sort === "name-asc") kept.sort(byName);
  else if (query.sort === "name-desc") kept.sort((a, b) => byName(b, a));
  return kept;
}
