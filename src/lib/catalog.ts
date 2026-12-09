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
