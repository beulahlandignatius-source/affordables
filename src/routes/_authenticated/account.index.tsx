import { useState, type CSSProperties } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Check, ClipboardCheck, Copy, Glasses, MapPin, ShoppingBag, Tag, Truck } from "lucide-react";
import { ItemThumb, StatusBadge, panel } from "@/components/site/account-kit";
import { DARK_DOCUMENT, pageHead, ghostButton, primaryButton } from "@/components/site/page-kit";
import { ProductCard } from "@/components/site/product-card";
import { PeekProvider } from "@/components/site/product-peek";
import { ProductRail, asStoreItem, productsBySlug, railLink } from "@/components/site/shopper";
import { ORDER_FILTERS, formatWhen, isActiveOrder, orderMatches } from "@/lib/account";
import { ordersQuery, wishlistQuery } from "@/lib/account-data";
import { FREE_DELIVERY_FROM, PROMO_CODES, cart, useCart } from "@/lib/cart";
import { HOT_SELLING, PRODUCTS, STORE_GROUPS, discountPercent, formatPrice, productPhoto, startingPrice } from "@/lib/catalog";
import { ORDER_STATUSES, stageIndex } from "@/lib/order-status";
import { recommendFor, useRecentlyViewed } from "@/lib/shopper";

export const Route = createFileRoute("/_authenticated/account/")({
  head: () => ({ meta: [...pageHead("For You — Affordables", "Your Affordables orders, cart, saved frames and picks for you.").meta, { name: "robots", content: "noindex" }] }),
  staticData: DARK_DOCUMENT,
  component: ForYou,
});

const STATUS_ICONS = [ClipboardCheck, Glasses, Truck, MapPin] as const;

const [OFFER_CODE, OFFER_PERCENT] = Object.entries(PROMO_CODES)[0] ?? [];
const ON_OFFER = PRODUCTS.filter((product) => startingPrice(product).was !== undefined);
const firstPhoto = (slugOrGroup: (product: (typeof PRODUCTS)[number]) => boolean) => {
  const product = PRODUCTS.find(slugOrGroup);
  return product?.cardImage ?? product?.images[0];
};
const CATEGORY_TILES = [
  ...STORE_GROUPS.filter((group) => PRODUCTS.some((product) => product.group === group)).map((group) => ({ label: group, group, image: firstPhoto((product) => product.group === group) })),
  { label: "Best sellers", group: "all", image: firstPhoto((product) => product.slug === HOT_SELLING[0]) },
];

/** The shop's current code, with one tap to put it on the cart. Shows only what the shop really offers. */
function OfferBanner() {
  const bag = useCart();
  const [copied, setCopied] = useState(false);
  if (!OFFER_CODE || OFFER_PERCENT === undefined) return null;
  const applied = bag.promo === OFFER_CODE;
  const copy = async () => {
    try { await navigator.clipboard.writeText(OFFER_CODE); setCopied(true); } catch { setCopied(false); }
  };
  return (
    <section aria-labelledby="offer-title" data-deep="" className="relative grid gap-5 overflow-hidden rounded-[1.75rem] bg-panel p-5 text-panel-foreground md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:p-7">
      <span aria-hidden className="pointer-events-none absolute -left-20 -top-20 size-72 rounded-full bg-gold/20 blur-3xl" />
      <div className="relative min-w-0">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-panel"><Tag className="size-3.5" aria-hidden /> This season</p>
        <h2 id="offer-title" className="mt-3 text-3xl font-black uppercase leading-[0.95] tracking-[-0.03em] md:text-5xl">{OFFER_PERCENT}% off <span className="text-gold">everything</span></h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-panel-foreground/75">Use your code at checkout. Orders from {formatPrice(FREE_DELIVERY_FROM)} are delivered free.</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button type="button" onClick={() => void copy()} aria-label={`Copy code ${OFFER_CODE}`} className="inline-flex h-11 items-center gap-2 rounded-full border border-dashed border-gold/70 px-4 text-sm font-bold tracking-[0.12em] text-gold transition-colors hover:bg-gold/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            {OFFER_CODE} {copied ? <Check className="anim-pop size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
          </button>
          {applied
            ? <span className="inline-flex h-11 items-center gap-2 rounded-full bg-panel-foreground/10 px-4 text-sm font-semibold"><Check className="size-4 text-gold" aria-hidden /> On your cart</span>
            : <button type="button" onClick={() => cart.applyPromo(OFFER_CODE)} className="inline-flex h-11 items-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-panel transition-transform hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none">Apply to my cart</button>}
          <Link to="/promotions" className="inline-flex h-11 items-center gap-1 px-2 text-sm font-semibold text-panel-foreground/85 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring">All offers <ArrowRight className="size-4" aria-hidden /></Link>
        </div>
        <p role="status" className="sr-only">{copied ? "Code copied" : applied ? "Code applied to your cart" : ""}</p>
      </div>
      {ON_OFFER.length > 0 && (
        <ul className="relative flex gap-3">
          {ON_OFFER.slice(0, 3).map((product, index) => {
            const { price, was } = startingPrice(product);
            const image = product.cardImage ?? product.images[0];
            return (
              <li key={product.slug} style={{ "--i": index } as CSSProperties} className="anim-rise w-24 shrink-0 md:w-32">
                <Link to={product.to} className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  <span className="relative block aspect-square overflow-hidden rounded-2xl bg-muted">
                    {image && <img src={image.src} alt={product.name} width={image.width} height={image.height} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />}
                    {was !== undefined && <span className="absolute left-1.5 top-1.5 rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold text-panel">-{discountPercent(price, was)}%</span>}
                  </span>
                  <span className="mt-1.5 block text-sm font-bold tabular-nums">{formatPrice(price)}</span>
                  {was !== undefined && <span className="block text-xs text-panel-foreground/60 line-through">{formatPrice(was)}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

/** Round category shortcuts into the shop, each with a real product photo. */
function Categories() {
  return (
    <section aria-labelledby="categories-title" className="min-w-0">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
        <h2 id="categories-title" className="truncate text-lg font-semibold tracking-tight text-foreground md:text-xl">Shop by category</h2>
        <Link to="/store" className={railLink}>Shop all <ArrowRight className="size-4" aria-hidden /></Link>
      </div>
      <ul className="-mx-5 mt-4 flex gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:px-0">
        {CATEGORY_TILES.map((tile, index) => (
          <li key={tile.label} style={{ "--i": index } as CSSProperties} className="anim-rise w-28 shrink-0 md:w-auto">
            <Link to="/store" search={tile.group === "all" ? {} : { group: tile.group }} className="group grid justify-items-center gap-2 rounded-3xl text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:justify-items-start md:gap-3 md:border md:border-border md:bg-card md:p-2 md:text-left md:transition-colors md:hover:border-foreground/25">
              <span className="block size-20 overflow-hidden rounded-full border border-border bg-muted md:size-14 md:rounded-2xl">
                {tile.image && <img src={tile.image.src} alt="" width={160} height={160} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none" />}
              </span>
              <span className="text-xs font-semibold leading-tight text-foreground md:text-sm">{tile.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The signed-in shopper's own shop page: where their orders are, what is in the cart, what they saved and looked at, and what to see next. */
function ForYou() {
  const { data: orders } = useSuspenseQuery(ordersQuery);
  const { data: wishlist } = useSuspenseQuery(wishlistQuery);
  const bag = useCart();
  const recent = useRecentlyViewed();
  const active = orders.find((order) => isActiveOrder(order.status));
  const picks = recommendFor(PRODUCTS, [...recent, ...wishlist], 8);

  return (
    <PeekProvider>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
        <OfferBanner />
        <section aria-labelledby="orders-title" className={panel}>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <h2 id="orders-title" className="truncate text-lg font-semibold tracking-tight text-foreground md:text-xl">My orders</h2>
            <Link to="/account/orders" className={railLink}>See all <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <ul className="mt-4 grid grid-cols-4 gap-2">
            {ORDER_FILTERS.slice(1).map((filter, index) => {
              const Icon = STATUS_ICONS[index] ?? Truck;
              const count = orders.filter((order) => orderMatches(order.status, filter.id)).length;
              return (
                <li key={filter.id} className="min-w-0">
                  <Link to="/account/orders" search={{ show: filter.id }} className="grid justify-items-center gap-2 rounded-2xl px-1 py-3 text-center transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">
                    <span className="relative grid size-11 place-items-center rounded-full bg-muted text-tint">
                      <Icon className="size-5" aria-hidden />
                      {count > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] font-bold tabular-nums text-panel">{count}</span>}
                    </span>
                    <span className="text-xs font-medium leading-tight text-foreground">{filter.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {active ? (
            <div className="mt-4 rounded-2xl border border-border p-4">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">{active.reference}</p>
                  <p className="text-xs text-muted-foreground">{formatWhen(active.placedAt)}</p>
                </div>
                <StatusBadge status={active.status} />
              </div>
              <div aria-hidden className="mt-4 grid grid-cols-5 gap-1.5">
                {ORDER_STATUSES.map((status, index) => <span key={status} style={{ "--i": index } as CSSProperties} className={`anim-rise h-1.5 rounded-full ${index <= stageIndex(active.status) ? "bg-gold" : "bg-muted"}`} />)}
              </div>
              <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <ul className="flex min-w-0 gap-2 overflow-hidden">
                  {active.items.slice(0, 4).map((item, index) => <li key={`${item.sku}-${index}`}><ItemThumb sku={item.sku} name={item.name} /></li>)}
                </ul>
                <Link to="/account/orders" search={{ open: active.reference }} className={`${primaryButton} h-11`}>Follow order <ArrowRight className="size-4" aria-hidden /></Link>
              </div>
            </div>
          ) : orders.length === 0 ? (
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">No orders yet. When you check out while signed in, your order lands here and you can follow it step by step.</p>
          ) : null}
        </section>

        {bag.count > 0 && (
          <section aria-labelledby="cart-title" className={`${panel} grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center`}>
            <div className="min-w-0">
              <h2 id="cart-title" className="text-lg font-semibold tracking-tight text-foreground md:text-xl">Still in your cart</h2>
              <p className="mt-1 text-sm text-muted-foreground">{bag.count} {bag.count === 1 ? "item" : "items"} · {formatPrice(bag.subtotal)}</p>
              <ul className="mt-3 flex gap-2 overflow-hidden">
                {bag.items.slice(0, 5).map((item) => {
                  const photo = productPhoto(item.product, item.variant.picks);
                  return <li key={item.key} className="size-14 shrink-0 overflow-hidden rounded-2xl bg-muted">{photo && <img src={photo.src} alt={item.product.name} width={112} height={112} loading="lazy" decoding="async" className="size-full object-cover" />}</li>;
                })}
              </ul>
            </div>
            <div className="flex gap-2">
              <Link to="/cart" className={`${ghostButton} h-11 grow`}><ShoppingBag className="size-4" aria-hidden /> View cart</Link>
              <Link to="/checkout" className={`${primaryButton} h-11 grow`}>Checkout <ArrowRight className="size-4" aria-hidden /></Link>
            </div>
          </section>
        )}

        <Categories />
        <ProductRail id="offers-title" title="On offer now" products={ON_OFFER.length > 3 ? ON_OFFER : []} action={<Link to="/promotions" className={railLink}>See offers <ArrowRight className="size-4" aria-hidden /></Link>} />
        <ProductRail id="saved-title" title="Saved frames" products={productsBySlug(wishlist)} action={<Link to="/account/wishlist" className={railLink}>See all <ArrowRight className="size-4" aria-hidden /></Link>} />
        <ProductRail id="recent-title" title="Recently viewed" products={productsBySlug(recent)} />

        {picks.length > 0 && (
          <section aria-labelledby="picks-title">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
              <h2 id="picks-title" className="truncate text-lg font-semibold tracking-tight text-foreground md:text-xl">Picked for you</h2>
              <Link to="/store" className={railLink}>Shop all <ArrowRight className="size-4" aria-hidden /></Link>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
              {picks.map((product) => <li key={product.slug} className="flex min-w-0"><ProductCard item={asStoreItem(product)} /></li>)}
            </ul>
          </section>
        )}
      </div>
    </PeekProvider>
  );
}
