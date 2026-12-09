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
  { name: "Aspen Oval Wire Frame", to: "/products/test-product-in-stock", image: "/site-assets/shop-oval.jpg", detail: "Aspen", sku: "ASOVAL-2101-BLK", price: "GH₵29.99", rating: "4.1" },
  { name: "Aspen Slim Rectangle Frame", to: "/products/test-product-discounted", image: "/site-assets/shop-slim.jpg", detail: "Aspen", sku: "ASSLIM-2106-BLK", price: "GH₵49.99", rating: "3.8" },
  { name: "Aspen Signature Browline Frame", to: "/products/test-product-featured", image: "/site-assets/shop-signature.jpg", detail: "Aspen", sku: "ASSIGN-2104-BLK", price: "GH₵29.99", rating: "4.1" },
  { name: "Aura Blue Light Glasses", to: "/products/test-product-alpha", image: "/site-assets/shop-aura.jpg", detail: "Affordables", sku: "AFAURA-1001-CLR", price: "GH₵29.99", rating: "4.0" },
];

export const FEATURED_PRODUCT: CatalogProduct = {
  name: "Aspen Signature Browline Frame", to: "/products/test-product-featured", image: "/site-assets/shop-signature.jpg", detail: "Frames · Unisex · Black", sku: "ASSIGN-2104-BLK", price: "GH₵29.99",
};

export const SALE_PRODUCT: CatalogProduct = {
  name: "Aspen Slim Rectangle Frame", to: "/products/test-product-discounted", image: "/site-assets/shop-slim.jpg", detail: "Frames · Unisex", sku: "ASSLIM-2106-BLK", price: "GH₵49.99", priceFrom: true,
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
  /** The photo of each colour, by colour name; each one is also in `images`. */
  colourPhotos?: Record<string, ProductImage>;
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
const FRAME_SUMMARY = "Lightweight blue light frame with flexible hinges, adjustable nose pads and anti-glare lenses.";
const FRAME_SLUGS = ["test-product-low-stock", "test-product-no-image", "test-product-variants", "test-product-discounted", "test-product-long-text", "test-product-in-stock", "test-product-featured"];

function photo(name: string): ProductImage {
  return { src: `/site-assets/shop-${name}.jpg`, width: 1024, height: 1024 };
}

/** Extra studio photos (other angles, worn, other colours) kept as hosted files. */
const SHOTS = import.meta.glob<{ url: string }>("../assets/products/*.webp.asset.json", { eager: true, import: "default" });

function shot(name: string): ProductImage {
  const pointer = SHOTS[`../assets/products/${name}.webp.asset.json`];
  if (!pointer) throw new Error(`Missing product photo: ${name}`);
  return { src: pointer.url, width: 1024, height: 1024 };
}

/** Option labels that hold the frame colour (the source data spells it both ways). */
export const COLOUR_LABELS = ["Colour", "Color"];

/** Paint for each colour's round swatch. */
export const SWATCHES: Record<string, string> = {
  Black: "#1b1b1d", Blue: "#2f5fa8", Clear: "#e6ebf0", Gold: "#d4af6a", Grey: "#8a8f96", Honey: "#c98a35", Leopard: "#b07a3c",
  Navy: "#1f2f5c", Olive: "#56602f", Rose: "#e6a4b0", "Rose Gold": "#d9a08c", Silver: "#b9bec5", Smoke: "#70757b", Tortoise: "#7a4a22",
};

/** Gallery for a product: main photo, a second angle, worn by a person, then one photo per other colour. */
function gallery(key: string, main: ProductImage, angle: "front" | "side", colours: string[]): Pick<Product, "images" | "colourPhotos"> {
  const [first, ...others] = colours;
  const extra = others.map((name): [string, ProductImage] => [name, shot(`${key}-${name.toLowerCase().replace(/\s/g, "")}`)]);
  return {
    images: [main, shot(`${key}-${angle}`), shot(`${key}-worn`), ...extra.map(([, image]) => image)],
    colourPhotos: Object.fromEntries(first === undefined ? extra : [[first, main], ...extra]),
  };
}

/** One variant per colour: the first keeps `sku`, the others swap its last part for their own code. Other details are the same for all. */
function colourways(sku: string, price: number, label: string, colours: [name: string, code: string][], facts: Record<string, string> = {}, was?: number): { options: Product["options"]; variants: ProductVariant[] } {
  return {
    options: [{ label, values: colours.map(([name]) => name) }, ...Object.entries(facts).map(([fact, value]) => ({ label: fact, values: [value] }))],
    variants: colours.map(([name, code], index) => {
      const picks = { [label]: name, ...facts };
      const own = index === 0 ? sku : sku.replace(/[^-]+$/, code);
      return was === undefined ? { sku: own, price, picks } : { sku: own, price, was, picks };
    }),
  };
}

function single(sku: string, price: number, picks: Record<string, string>, was?: number): { options: Product["options"]; variants: ProductVariant[] } {
  return {
    options: Object.entries(picks).map(([label, value]) => ({ label, values: [value] })),
    variants: [was === undefined ? { sku, price, picks } : { sku, price, was, picks }],
  };
}

function frame(slug: string, to: SiteLink["to"], name: string, sku: string, key: string, colours: [name: string, code: string][], extra: Partial<Product> = {}, price = 29.99, was?: number): Product {
  const image = photo(key);
  return {
    slug, to, name,
    category: "Unisex Frames", group: "Optical Frames", brand: "Aspen",
    summary: FRAME_SUMMARY,
    description: `${name} is a lightweight everyday frame. ${CARE}`,
    ...gallery(key, image, "front", colours.map(([colour]) => colour)), cardImage: image,
    ...colourways(sku, price, "Color", colours, {}, was),
    prescription: true,
    similar: FRAME_SLUGS.filter((other) => other !== slug),
    reviews: [],
    ...extra,
  };
}

export const PRODUCTS: Product[] = [
  {
    slug: "test-product-alpha", to: "/products/test-product-alpha", name: "Aura Blue Light Glasses",
    category: "Blue Light", group: "Blue Light Glasses", brand: "Affordables",
    summary: "Clear-frame blue light glasses for screen days", description: "Clear acetate glasses with blue light filtering lenses for long days at a screen.",
    ...gallery("aura", photo("aura"), "front", ["Clear", "Rose", "Smoke"]), cardImage: photo("aura"),
    ...colourways("AFAURA-1001-CLR", 29.99, "Colour", [["Clear", "CLR"], ["Rose", "RSE"], ["Smoke", "SMK"]]),
    prescription: false, similar: ["test-product-beta", "quavo-frames-824191"], reviews: [],
  },
  {
    slug: "test-product-beta", to: "/products/test-product-beta", name: "Lumen Tortoise Glasses",
    category: "Blue Light", group: "Blue Light Glasses", brand: "Affordables",
    summary: "Tortoiseshell blue light glasses", description: "Tortoiseshell acetate glasses with blue light filtering lenses.",
    ...gallery("lumen", photo("lumen"), "front", ["Tortoise", "Black", "Honey"]), cardImage: photo("lumen"),
    ...colourways("AFLUME-1002-TRT", 49.99, "Colour", [["Tortoise", "TRT"], ["Black", "BLK"], ["Honey", "HNY"]]),
    prescription: false, similar: ["test-product-alpha", "quavo-frames-824191"], reviews: [],
  },
  {
    slug: "quavo-frames-824191", to: "/products/quavo-frames-824191", name: "Quavo Frames",
    category: "Blue Light", group: "Blue Light Glasses",
    summary: "Lightweight blue light protection frame", description: "Lightweight blue light protection frame",
    ...gallery("quavo", { src: "/site-assets/c68bdfc5b099cee4.jpg", width: 860, height: 550 }, "side", ["Blue", "Black", "Clear"]),
    cardImage: { src: "/site-assets/store-b96612b138fe.jpg", width: 860, height: 550 },
    ...colourways("TEQUAV-5234-NIL", 185, "Colour", [["Blue", "NIL"], ["Black", "BLK"], ["Clear", "CLR"]], { Gender: "Unisex", Material: "Pc", "Lens Width": "55", "Frame Shape": "Round", "Bridge Width": "17", "Temple Length": "138", "Prescription Compatible": "Yes" }),
    prescription: false, similar: ["test-product-alpha", "test-product-beta"], reviews: [],
  },
  {
    slug: "gavyn-sunnies-602600", to: "/products/gavyn-sunnies-602600", name: "Gavyn Sunnies",
    category: "Sunglasses", group: "Sunglasses",
    summary: "Sleek black sunglasses", description: "Sleek black sunglasses for a classic look",
    ...gallery("gavyn", { src: "/site-assets/34da57406f416b6e.jpg", width: 600, height: 600 }, "side", ["Black", "Tortoise", "Olive"]),
    cardImage: { src: "/site-assets/store-ece1b139c367.jpg", width: 860, height: 550 },
    ...colourways("SUGAVY-2349-NIL", 145, "Colour", [["Black", "NIL"], ["Tortoise", "TRT"], ["Olive", "OLV"]], { Gender: "Unisex", Material: "Pc", "Lens Width": "56", "Bridge Width": "19", "Temple Length": "147", "Prescription Compatible": "Yes" }),
    prescription: false, similar: [], reviews: [],
  },
  frame("test-product-in-stock", "/products/test-product-in-stock", "Aspen Oval Wire Frame", "ASOVAL-2101-BLK", "oval", [["Black", "BLK"], ["Gold", "GLD"], ["Silver", "SLV"]], {
    reviews: [{ title: "Clear lenses and a comfortable fit", author: "Ama C.", date: "Oct 12, 2026", rating: 5, verified: true, text: "The frames arrived quickly and the lenses are perfectly clear. I wear them all day without any discomfort.", helpful: 1, unhelpful: 1 }],
  }),
  frame("test-product-low-stock", "/products/test-product-low-stock", "Aspen Round Metal Frame", "ASROUN-2102-BLK", "round", [["Black", "BLK"], ["Gold", "GLD"], ["Rose Gold", "RSG"]]),
  frame("test-product-no-image", "/products/test-product-no-image", "Aspen Square Acetate Frame", "ASSQUA-2103-BLK", "square", [["Black", "BLK"], ["Tortoise", "TRT"], ["Clear", "CLR"]]),
  frame("test-product-featured", "/products/test-product-featured", "Aspen Signature Browline Frame", "ASSIGN-2104-BLK", "signature", [["Black", "BLK"], ["Tortoise", "TRT"], ["Navy", "NVY"]], {
    badge: "Popular",
    reviews: [{ title: "A very detailed review", author: "Ama C.", date: "Oct 12, 2026", rating: 4, text: "I compared these frames with several others before ordering and kept notes on fit, weight and lens clarity. I compared these frames with several others before ordering and kept notes on fit, weight and lens clarity. I compared these frames with several others before ordering and kept notes on fit, w...", helpful: 0, unhelpful: 0 }],
  }),
  frame("test-product-variants", "/products/test-product-variants", "Aspen Duo Colour Frame", "ASDUOC-2105-01", "duo", [["Blue", "01"], ["Leopard", "03"], ["Black", "02"]], {
    options: [{ label: "Size", values: ["42 18 155", "47 19 135"] }, { label: "Color", values: ["Blue", "Leopard", "Black"] }],
    variants: [
      { sku: "ASDUOC-2105-01", price: 34.99, picks: { Size: "42 18 155", Color: "Blue" } },
      { sku: "ASDUOC-2105-02", price: 34.99, picks: { Size: "42 18 155", Color: "Black" } },
      { sku: "ASDUOC-2105-03", price: 39.99, picks: { Size: "47 19 135", Color: "Leopard" } },
    ],
  }),
  frame("test-product-discounted", "/products/test-product-discounted", "Aspen Slim Rectangle Frame", "ASSLIM-2106-BLK", "slim", [["Black", "BLK"], ["Gold", "GLD"], ["Silver", "SLV"]], {}, 39.99, 49.99),
  frame("test-product-long-text", "/products/test-product-long-text", "Aspen Everyday Keyhole Frame", "ASEVER-2107-BLK", "everyday", [["Black", "BLK"], ["Tortoise", "TRT"], ["Grey", "GRY"]], {
    summary: "Lightweight blue light frames with flexible hinges, adjustable nose pads and anti-glare lenses for long screen days. Ships with a hard case, cleaning cloth and care guide, and fits most face shapes without a trip to the optician.",
    description: Array.from({ length: 8 }, () => CARE).join(" "),
  }),
];

export function getProduct(slug: string): Product {
  const product = PRODUCTS.find((item) => item.slug === slug);
  if (!product) throw new Error(`Unknown product: ${slug}`);
  return product;
}

/** The option that holds a product's colours, when it has one. */
export function colourOption(product: Product): Product["options"][number] | undefined {
  return product.options.find((option) => COLOUR_LABELS.includes(option.label));
}

/** The photo to show for a product; with a colour among the picks, that colour's own photo. */
export function productPhoto(product: Product, picks: Record<string, string> = {}): ProductImage | undefined {
  const colour = COLOUR_LABELS.map((label) => picks[label]).find((value) => value !== undefined);
  return (colour === undefined ? undefined : product.colourPhotos?.[colour]) ?? product.cardImage ?? product.images[0];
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
export type StoreQuery = { q: string; sort: string; group: string; list: string; filters: string[]; /** A `PRICE_BANDS` id; anything else means every price. */ price?: string };

/** Price ranges offered in the shop's filter panel, in GH₵; `max` is not included in the range. */
export const PRICE_BANDS: { id: string; label: string; min: number; max: number }[] = [
  { id: "under-50", label: "Under GH₵50", min: 0, max: 50 },
  { id: "50-150", label: "GH₵50 – GH₵150", min: 50, max: 150 },
  { id: "over-150", label: "Over GH₵150", min: 150, max: Infinity },
];

export const SORT_CHOICES = [
  { id: "default", label: "Recommended" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "name-asc", label: "Name: A to Z" },
];

/** Filter panel groups and the option labels each one reads (the source data spells colour both ways). */
const FACETS: { label: string; keys: string[] }[] = [
  { label: "Colour", keys: COLOUR_LABELS },
  { label: "Frame shape", keys: ["Frame Shape"] },
  { label: "Gender", keys: ["Gender"] },
  { label: "Material", keys: ["Material"] },
];

/** The filter panel's groups with the values the catalog actually has; groups with no value are left out. */
export function shopFacets(): { label: string; values: string[] }[] {
  return FACETS.map(({ label, keys }) => ({
    label,
    values: [...new Set(PRODUCTS.flatMap((product) => product.options.filter((option) => keys.includes(option.label)).flatMap((option) => option.values)))].sort(),
  })).filter((facet) => facet.values.length > 0);
}

/** Products in the shop's "Hot Selling" row, in rank order (the source site's bestsellers). */
export const HOT_SELLING = ["gavyn-sunnies-602600", "quavo-frames-824191", "test-product-in-stock", "test-product-discounted", "test-product-featured", "test-product-alpha"];

export const STORE_GROUPS = ["Blue Light Glasses", "Sunglasses", "Optical Frames"];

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
  const keys = FACETS.find((facet) => facet.label === label)?.keys ?? [label];
  if (item.variant) return keys.map((key) => item.variant?.picks[key]).filter((value): value is string => value !== undefined);
  return item.product.options.filter((option) => keys.includes(option.label)).flatMap((option) => option.values);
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
  const band = PRICE_BANDS.find((entry) => entry.id === query.price);
  const kept = all.filter((item) => {
    if (band && (item.price < band.min || item.price >= band.max)) return false;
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

/* ---------- Product code lookup ---------- */

export type SkuMatch = { product: Product; variant: ProductVariant };

/** A product code as compared: capitals and digits only, so spaces, dashes and letter case never matter. */
export function normaliseSku(code: string): string {
  return code.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

/** The item with exactly this code plus its other colours and sizes; without one, items whose code contains what was typed (from 3 characters). */
export function lookupSku(code: string): { exact?: SkuMatch; close: SkuMatch[] } {
  const wanted = normaliseSku(code);
  if (!wanted) return { close: [] };
  const all: SkuMatch[] = PRODUCTS.flatMap((product) => product.variants.map((variant) => ({ product, variant })));
  const exact = all.find((item) => normaliseSku(item.variant.sku) === wanted);
  if (exact) return { exact, close: all.filter((item) => item.product === exact.product && item !== exact) };
  return { close: wanted.length < 3 ? [] : all.filter((item) => normaliseSku(item.variant.sku).includes(wanted)).slice(0, 6) };
}
