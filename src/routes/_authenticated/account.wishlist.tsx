import { Link, createFileRoute } from "@tanstack/react-router";
import { Heart, ImageOff, ShoppingCart, Trash2 } from "lucide-react";
import { EmptyState, problemBox } from "@/components/site/account-kit";
import { DARK_DOCUMENT, pageHead, ghostButton, primaryButton } from "@/components/site/page-kit";
import { useWishlist } from "@/hooks/use-wishlist";
import { addToCart } from "@/lib/fly";
import { PRODUCTS, discountPercent, formatPrice, startingPrice } from "@/lib/catalog";

export const Route = createFileRoute("/_authenticated/account/wishlist")({
  head: () => ({ meta: [...pageHead("My Wishlist — Affordables", "Frames you saved to your Affordables account.").meta, { name: "robots", content: "noindex" }] }),
  staticData: DARK_DOCUMENT,
  component: Wishlist,
});

function Wishlist() {
  const wishlist = useWishlist();
  const products = wishlist.slugs.flatMap((slug) => PRODUCTS.filter((product) => product.slug === slug));

  if (products.length === 0) {
    return <EmptyState icon={<Heart className="size-5" aria-hidden />} title="No saved frames yet" text="Tap “Add to Wishlist” on any frame to keep it here for later."><Link to="/store" className={`${primaryButton} h-11`}>Browse frames</Link></EmptyState>;
  }
  return (
    <div className="grid gap-5">
      {wishlist.failed && <p role="alert" className={problemBox}>We couldn't update your saved frames. Please try again.</p>}
      <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3">
        {products.map((product) => {
          const { price, was } = startingPrice(product);
          const first = product.variants.length === 1 ? product.variants[0] : undefined;
          const image = product.cardImage ?? product.images[0];
          return (
            <li key={product.slug} className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-border bg-card">
              <Link to={product.to} className="relative m-1.5 block aspect-square overflow-hidden rounded-[1.15rem] bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                {image ? <img src={image.src} alt={product.name} width={image.width} height={image.height} loading="lazy" decoding="async" className="size-full object-cover" /> : <span className="grid size-full place-items-center text-muted-foreground"><ImageOff className="size-7" aria-hidden /></span>}
                {was !== undefined && <span className="absolute left-2 top-2 rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold text-panel">-{discountPercent(price, was)}%</span>}
              </Link>
              <div className="flex grow flex-col gap-1 px-3 pb-3 pt-2 sm:px-4 sm:pb-4">
                <h2 className="line-clamp-2 text-sm font-medium leading-5 text-foreground">{product.name}</h2>
                <p className="text-xs text-muted-foreground">{product.category}</p>
                <p className="mt-1 flex items-baseline gap-2"><span className="text-lg font-bold tracking-tight text-foreground">{formatPrice(price)}</span>{was !== undefined && <span className="text-xs text-muted-foreground line-through">{formatPrice(was)}</span>}</p>
                <div className="mt-auto grid gap-2 pt-3">
                  {first && !product.prescription ? (
                    <button type="button" onClick={(event) => { addToCart({ slug: product.slug, sku: first.sku, quantity: 1 }, event.currentTarget.closest("li")?.querySelector("img"), event.currentTarget); wishlist.toggle(product.slug, false); }} className={`${primaryButton} h-11 w-full px-3`}><ShoppingCart className="size-4" aria-hidden /> Move to cart</button>
                  ) : (
                    <Link to={product.to} className={`${primaryButton} h-11 w-full px-3`}>{product.prescription ? "Choose lenses" : "Choose options"}</Link>
                  )}
                  <button type="button" onClick={() => wishlist.toggle(product.slug, false)} aria-label={`Remove ${product.name} from wishlist`} className={`${ghostButton} h-11 w-full px-3`}><Trash2 className="size-4" aria-hidden /> Remove</button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
