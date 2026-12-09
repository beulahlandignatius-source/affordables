import type { CSSProperties } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, ClipboardCheck, Glasses, MapPin, ShoppingBag, Truck } from "lucide-react";
import { ItemThumb, StatusBadge, panel } from "@/components/site/account-kit";
import { DARK_DOCUMENT, pageHead, ghostButton, primaryButton } from "@/components/site/page-kit";
import { ProductCard } from "@/components/site/product-card";
import { PeekProvider } from "@/components/site/product-peek";
import { ProductRail, asStoreItem, productsBySlug, railLink } from "@/components/site/shopper";
import { ORDER_FILTERS, formatWhen, isActiveOrder, orderMatches } from "@/lib/account";
import { ordersQuery, wishlistQuery } from "@/lib/account-data";
import { useCart } from "@/lib/cart";
import { PRODUCTS, formatPrice, productPhoto } from "@/lib/catalog";
import { ORDER_STATUSES, stageIndex } from "@/lib/order-status";
import { recommendFor, useRecentlyViewed } from "@/lib/shopper";

export const Route = createFileRoute("/_authenticated/account/")({
  head: () => ({ meta: [...pageHead("For You — Affordables", "Your Affordables orders, cart, saved frames and picks for you.").meta, { name: "robots", content: "noindex" }] }),
  staticData: DARK_DOCUMENT,
  component: ForYou,
});

const STATUS_ICONS = [ClipboardCheck, Glasses, Truck, MapPin] as const;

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
      <div className="grid gap-8">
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

        <ProductRail id="saved-title" title="Saved frames" products={productsBySlug(wishlist)} action={<Link to="/account/wishlist" className={railLink}>See all <ArrowRight className="size-4" aria-hidden /></Link>} />
        <ProductRail id="recent-title" title="Recently viewed" products={productsBySlug(recent)} />

        {picks.length > 0 && (
          <section aria-labelledby="picks-title">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
              <h2 id="picks-title" className="truncate text-lg font-semibold tracking-tight text-foreground md:text-xl">Picked for you</h2>
              <Link to="/store" className={railLink}>Shop all <ArrowRight className="size-4" aria-hidden /></Link>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
              {picks.map((product) => <li key={product.slug} className="flex min-w-0"><ProductCard item={asStoreItem(product)} /></li>)}
            </ul>
          </section>
        )}
      </div>
    </PeekProvider>
  );
}
