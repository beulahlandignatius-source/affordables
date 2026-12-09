import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Heart, ImageOff, ShoppingBag, Truck } from "lucide-react";
import { usePeek } from "@/components/site/product-peek";
import { SaveButton } from "@/components/site/save-button";
import { firstName, isActiveOrder } from "@/lib/account";
import { ordersQuery, wishlistQuery } from "@/lib/account-data";
import { useSession } from "@/lib/auth-session";
import { cart, useCart } from "@/lib/cart";
import { PRODUCTS, discountPercent, formatPrice, startingPrice, type Product, type StoreItem } from "@/lib/catalog";
import { useRecentlyViewed } from "@/lib/shopper";

/** Pieces that tie the shopper's own things (orders, saved frames, cart, recently viewed) into the shop pages. */

export function productsBySlug(slugs: readonly string[]): Product[] {
  return slugs.flatMap((slug) => PRODUCTS.filter((product) => product.slug === slug));
}

/** A product as the shop's tile expects it, at its starting price. */
export function asStoreItem(product: Product): StoreItem {
  const { price, was } = startingPrice(product);
  return was === undefined ? { key: product.slug, product, price } : { key: product.slug, product, price, was };
}

/** The name to greet the signed-in customer with, or nothing when we don't know it. */
export function useShopperName(): string {
  const { user } = useSession();
  const meta = user?.user_metadata ?? {};
  const name: unknown = meta["full_name"] ?? meta["name"];
  return firstName(typeof name === "string" ? name : "");
}

/** Small product tile for side-scrolling rows: photo with a save heart, name and price. */
function MiniTile({ product }: { product: Product }) {
  const { price, was } = startingPrice(product);
  const image = product.cardImage ?? product.images[0];
  const peek = usePeek(product);
  return (
    <article className="group relative w-36 shrink-0 snap-start sm:w-44">
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-border bg-muted">
        {image ? <img src={image.src} alt="" width={image.width} height={image.height} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none" /> : <span className="grid size-full place-items-center text-muted-foreground"><ImageOff className="size-6" aria-hidden /></span>}
        {was !== undefined && <span className="absolute left-2 top-2 rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold text-panel">-{discountPercent(price, was)}%</span>}
        <SaveButton product={product} className="absolute right-2 top-2" />
      </div>
      <h3 className="mt-2 line-clamp-1 text-sm font-medium text-foreground"><Link to={product.to} onClick={peek} className="outline-hidden after:absolute after:inset-0 after:z-1 focus-visible:underline">{product.name}</Link></h3>
      <p className="text-sm font-bold tracking-tight text-foreground">{formatPrice(price)}{was !== undefined && <span className="ml-2 text-xs font-normal text-muted-foreground line-through">{formatPrice(was)}</span>}</p>
    </article>
  );
}

/** A titled row of products that scrolls sideways. Renders nothing without products. */
export function ProductRail({ id, title, products, action }: { id: string; title: string; products: Product[]; action?: ReactNode }) {
  if (products.length === 0) return null;
  return (
    <section aria-labelledby={id} className="min-w-0">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
        <h2 id={id} className="truncate text-lg font-semibold tracking-tight text-foreground md:text-xl">{title}</h2>
        {action}
      </div>
      <div className="-mx-5 mt-4 flex snap-x gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 md:-mx-8 md:scroll-px-8 md:px-8">
        {products.map((product) => <MiniTile key={product.slug} product={product} />)}
      </div>
    </section>
  );
}

export const railLink = "inline-flex h-9 shrink-0 items-center gap-1 rounded-full px-1 text-sm font-semibold text-tint underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring";

const shortcut = "inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/**
 * On the shop front: a signed-in customer is greeted with shortcuts to their order on the way, saved
 * frames and cart; anyone who has looked at products gets them back in a row. Nothing for a first visit.
 */
export function ShopperStrip() {
  const { user } = useSession();
  const name = useShopperName();
  const orders = useQuery({ ...ordersQuery, enabled: user !== null });
  const saved = useQuery({ ...wishlistQuery, enabled: user !== null });
  const bag = useCart();
  const viewed = productsBySlug(useRecentlyViewed());
  const active = user ? (orders.data ?? []).filter((order) => isActiveOrder(order.status)).length : 0;
  const savedCount = user ? (saved.data ?? []).length : 0;
  if (!user && viewed.length === 0) return null;
  return (
    <div className="grid gap-5">
      {user && (
        <section aria-label="Your shopping" className="grid gap-3 rounded-[1.75rem] border border-border bg-card p-4 md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-6 md:p-5">
          <p className="text-base font-semibold tracking-tight text-foreground">{name ? `Welcome back, ${name}` : "Welcome back"}</p>
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:justify-end md:px-0">
            <Link to="/account/orders" className={shortcut}><Truck className="size-4 text-tint" aria-hidden /> {active > 0 ? `${active} ${active === 1 ? "order" : "orders"} in progress` : "My orders"}</Link>
            <Link to="/account/wishlist" className={shortcut}><Heart className="size-4 text-tint" aria-hidden /> {savedCount > 0 ? `${savedCount} saved` : "Saved frames"}</Link>
            {bag.count > 0 && <button type="button" onClick={() => cart.setOpen(true)} className={shortcut}><ShoppingBag className="size-4 text-tint" aria-hidden /> {bag.count} in cart</button>}
            <Link to="/account" className={shortcut}>For you <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
        </section>
      )}
      <ProductRail id="recent-title" title="Recently viewed" products={viewed} />
    </div>
  );
}
