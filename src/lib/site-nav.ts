import type { LinkProps } from "@tanstack/react-router";

export type SiteLink = { label: string; to: NonNullable<LinkProps["to"]> };

export const PRIMARY_NAV: SiteLink[] = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/store" },
  { label: "Try-on", to: "/virtual-try-on" },
  { label: "Resources", to: "/resources" },
  { label: "FAQ", to: "/frequently-asked-questions" },
  { label: "About", to: "/about-us" },
  { label: "Contact", to: "/contact-us" },
];

export const SECONDARY_NAV: SiteLink[] = [
  { label: "Promotions", to: "/promotions" },
  { label: "Order tracking", to: "/order-tracking" },
  { label: "Customer reviews", to: "/reviews" },
  { label: "Support & help", to: "/help" },
];

export const FOOTER_COLUMNS: { title: string; links: SiteLink[] }[] = [
  {
    title: "Shop",
    links: [
      { label: "All eyewear", to: "/store" },
      { label: "Promotions", to: "/promotions" },
      { label: "Virtual try-on", to: "/virtual-try-on" },
      { label: "Customer reviews", to: "/reviews" },
      { label: "Order tracking", to: "/order-tracking" },
      { label: "Find by product code", to: "/sku-lookup" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Support & help", to: "/help" },
      { label: "FAQ", to: "/frequently-asked-questions" },
      { label: "Guides", to: "/guides" },
      { label: "Using your account", to: "/guides/using-your-account" },
      { label: "Resources", to: "/resources" },
      { label: "Contact", to: "/contact-us" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", to: "/about-us" },
      { label: "Returns policy", to: "/returns-policy" },
      { label: "Warranty information", to: "/warranty" },
      { label: "Terms of service", to: "/terms" },
      { label: "Privacy policy", to: "/privacy-policy" },
      { label: "Cookie settings", to: "/cookie-settings" },
    ],
  },
];

export type SearchEntry = SiteLink & { group: "Pages" | "Products" | "Guides & articles"; hint?: string };

export const SEARCH_ENTRIES: SearchEntry[] = [
  { group: "Pages", label: "Shop all eyewear", to: "/store", hint: "Frames, sunglasses, lenses" },
  { group: "Pages", label: "Promotions", to: "/promotions", hint: "Offers and promo codes" },
  { group: "Pages", label: "Virtual try-on", to: "/virtual-try-on", hint: "See frames on your face" },
  { group: "Pages", label: "Order tracking", to: "/order-tracking", hint: "Follow a delivery" },
  { group: "Pages", label: "Find by product code", to: "/sku-lookup", hint: "Look up a frame code" },
  { group: "Pages", label: "Customer reviews", to: "/reviews" },
  { group: "Pages", label: "Cart", to: "/cart" },
  { group: "Pages", label: "Sign in or register", to: "/auth", hint: "Account" },
  { group: "Pages", label: "About us", to: "/about-us" },
  { group: "Pages", label: "Contact", to: "/contact-us" },
  { group: "Pages", label: "FAQ", to: "/frequently-asked-questions" },
  { group: "Pages", label: "Support & help", to: "/help" },
  { group: "Pages", label: "Returns policy", to: "/returns-policy" },
  { group: "Pages", label: "Warranty information", to: "/warranty" },
  { group: "Pages", label: "Terms of service", to: "/terms" },
  { group: "Pages", label: "Privacy policy", to: "/privacy-policy" },
  { group: "Pages", label: "Cookie settings", to: "/cookie-settings" },
  { group: "Products", label: "Gavyn Sunnies", to: "/products/gavyn-sunnies-602600", hint: "Sunglasses" },
  { group: "Products", label: "Quavo Frames", to: "/products/quavo-frames-824191", hint: "Frames" },
  { group: "Products", label: "Aspen Signature Browline Frame", to: "/products/test-product-featured" },
  { group: "Products", label: "Aspen Slim Rectangle Frame", to: "/products/test-product-discounted" },
  { group: "Products", label: "Aspen Oval Wire Frame", to: "/products/test-product-in-stock" },
  { group: "Products", label: "Aspen Round Metal Frame", to: "/products/test-product-low-stock" },
  { group: "Products", label: "Aspen Duo Colour Frame", to: "/products/test-product-variants" },
  { group: "Products", label: "Aura Blue Light Glasses", to: "/products/test-product-alpha" },
  { group: "Products", label: "Lumen Tortoise Glasses", to: "/products/test-product-beta" },
  { group: "Products", label: "Aspen Everyday Keyhole Frame", to: "/products/test-product-long-text" },
  { group: "Products", label: "Aspen Square Acetate Frame", to: "/products/test-product-no-image" },
  { group: "Guides & articles", label: "Resources", to: "/resources", hint: "Eyewear advice" },
  { group: "Guides & articles", label: "Guides", to: "/guides", hint: "Step-by-step help" },
  { group: "Guides & articles", label: "Using your account", to: "/guides/using-your-account" },
  { group: "Guides & articles", label: "Set up your shop e-mail", to: "/guides/mail-setup-on-your-device" },
  { group: "Guides & articles", label: "How to read your prescription", to: "/guides/how-to-read-your-prescription", hint: "Guide" },
  { group: "Guides & articles", label: "How to measure your PD", to: "/guides/how-to-measure-your-pd", hint: "Guide" },
  { group: "Guides & articles", label: "Find your frame size", to: "/guides/find-your-frame-size", hint: "Guide" },
  { group: "Guides & articles", label: "Choosing your lenses", to: "/guides/choosing-your-lenses", hint: "Guide" },
  { group: "Guides & articles", label: "Ordering prescription glasses", to: "/guides/ordering-prescription-glasses", hint: "Guide" },
  { group: "Guides & articles", label: "Caring for your glasses", to: "/guides/caring-for-your-glasses", hint: "Guide" },
  { group: "Guides & articles", label: "Getting used to new glasses", to: "/guides/getting-used-to-new-glasses", hint: "Guide" },
  { group: "Guides & articles", label: "Delivery, pick-up and tracking", to: "/guides/delivery-pickup-and-tracking", hint: "Guide" },
  { group: "Guides & articles", label: "Screen time and your eyes: what actually helps", to: "/resources/screen-time-and-your-eyes", hint: "Article" },
  { group: "Guides & articles", label: "How glasses should fit: a five-point check", to: "/resources/how-glasses-should-fit", hint: "Article" },
  { group: "Guides & articles", label: "Lens types in plain words", to: "/resources/lens-types-in-plain-words", hint: "Article" },
  { group: "Guides & articles", label: "Sunglasses that protect: UV400 and polarised explained", to: "/resources/sunglasses-uv-and-polarised", hint: "Article" },
  { group: "Guides & articles", label: "Keeping glasses clear through heat, dust and Harmattan", to: "/resources/glasses-care-in-heat-and-dust", hint: "Article" },
  { group: "Guides & articles", label: "What the three numbers on your frame mean", to: "/resources/frame-size-numbers-explained", hint: "Article" },
  { group: "Guides & articles", label: "Acetate, metal or TR90: choosing a frame material", to: "/resources/acetate-metal-or-tr90", hint: "Article" },
  { group: "Guides & articles", label: "Frames for your face shape, without the rulebook", to: "/resources/frames-for-your-face-shape", hint: "Article" },
];

export function searchSite(query: string): SearchEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return SEARCH_ENTRIES.filter((e) => e.group === "Pages").slice(0, 6);
  return SEARCH_ENTRIES.filter((e) => `${e.label} ${e.hint ?? ""} ${e.group}`.toLowerCase().includes(q)).slice(0, 12);
}

/** Pages with their own full-screen layout: the shared menu and footer stay out. */
export function isBarePath(pathname: string): boolean {
  return pathname === "/auth" || pathname.startsWith("/auth/") || pathname === "/reset-password";
}
