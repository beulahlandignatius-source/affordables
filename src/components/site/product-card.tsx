import { Link } from "@tanstack/react-router";
import { Eye, ImageOff, ShoppingCart, Star } from "lucide-react";
import { discountPercent, formatPrice, type StoreItem } from "@/lib/catalog";

/** Compact marketplace-style product tile used on the store and in "Similar Products". */
/** `market` adds the shop front's extras: a "Quick look" bar over the photo and small selling tags. */
export function ProductCard({ item, eager = false, market = false }: { item: StoreItem; eager?: boolean; market?: boolean }) {
  const { product, variant, price, was } = item;
  const image = product.cardImage && product.images.length > 0 ? product.cardImage : undefined;
  const reviews = product.reviews;
  const rating = reviews.length > 0 ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : undefined;
  const picks = variant ? Object.values(variant.picks).join(" · ") : "";
  return (
    <Link
      to={product.to}
      className="group flex w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-tint/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        {image ? (
          <img
            src={image.src}
            alt={product.name}
            width={image.width}
            height={image.height}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
          />
        ) : (
          <div className="grid size-full place-items-center text-muted-foreground">
            <span className="flex flex-col items-center gap-2 text-xs"><ImageOff className="size-7" aria-hidden /> No image</span>
          </div>
        )}
        <div className="absolute left-2 top-2 flex flex-col items-start gap-1">
          {was !== undefined && <span className="rounded-md bg-gold px-1.5 py-0.5 text-[11px] font-bold text-panel">-{discountPercent(price, was)}%</span>}
          {product.badge && <span className="rounded-md bg-primary px-1.5 py-0.5 text-[11px] font-semibold text-primary-foreground">{product.badge}</span>}
        </div>
        {market && (
          <span aria-hidden className="absolute inset-x-2 bottom-2 z-10 hidden h-9 translate-y-3 items-center justify-center gap-1.5 rounded-full bg-primary text-xs font-semibold text-primary-foreground opacity-0 transition-[transform,opacity] duration-300 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none md:flex">
            <Eye className="size-3.5" /> Quick look
          </span>
        )}
        <span className="absolute bottom-2 left-2 rounded-md bg-panel/80 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-panel-foreground backdrop-blur-sm">{product.group}</span>
      </div>
      <div className="flex min-w-0 grow flex-col gap-1.5 p-3">
        <h3 className="line-clamp-2 min-h-10 text-sm font-medium leading-5 text-foreground">{product.name}</h3>
        <p className="truncate text-xs text-muted-foreground">
          {variant ? [product.category, picks].filter(Boolean).join(" · ") : `${product.category} · ${product.variants.length} ${product.variants.length === 1 ? "variant" : "variants"}`}
        </p>
        {market && (
          <p className="flex flex-wrap gap-1">
            {product.brand && <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-tint">{product.brand}</span>}
            {product.prescription && <span className="rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">Prescription ready</span>}
          </p>
        )}
        {rating !== undefined && (
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="size-3.5 fill-gold text-gold" aria-hidden />
            <span className="font-semibold text-foreground">{rating.toFixed(1)}</span> ({reviews.length})
          </p>
        )}
        <div className="mt-auto grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2 pt-1.5">
          <p className="min-w-0">
            {!variant && <span className="mr-1 text-[11px] text-muted-foreground">from</span>}
            <span className="text-lg font-bold tracking-tight text-foreground">{formatPrice(price)}</span>
            {was !== undefined && <span className="block text-xs text-muted-foreground line-through">{formatPrice(was)}</span>}
          </p>
          <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border border-border text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
            <ShoppingCart className="size-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
