import { useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Eye, ImageOff, ShoppingBag } from "lucide-react";
import { usePeek, usePeekOpen } from "@/components/site/product-peek";
import { addToCart } from "@/lib/fly";
import { SaveButton } from "@/components/site/save-button";
import { SWATCHES, colourOption, discountPercent, formatPrice, matchingVariants, productPhoto, type StoreItem } from "@/lib/catalog";

/** How many colour swatches a tile shows before "+n". */
const SWATCH_LIMIT = 4;

/** Product tile used on the store and in "Similar Products": the photo leads, then name, colours and price. */
/** `market` adds the shop front's extras: a "Quick look" bar over the photo and small selling tags. */
/** The whole tile opens the product (the name's link is stretched over it); colour swatches sit above that link and swap the photo. */
export function ProductCard({ item, eager = false, market = false }: { item: StoreItem; eager?: boolean; market?: boolean }) {
  const { product, variant, price, was } = item;
  const [colour, setColour] = useState<string>();
  const colours = variant ? [] : colourOption(product)?.values.filter((value) => product.colourPhotos?.[value]) ?? [];
  const tinted = colour === undefined ? undefined : product.colourPhotos?.[colour];
  const base = product.images.length > 0 ? (variant ? productPhoto(product, variant.picks) : product.cardImage) : undefined;
  const image = tinted ?? base;
  /** Another angle of the main colour, shown while the pointer is over the tile. */
  const second = !tinted && !variant && image ? product.images.slice(1).find((entry) => entry.src !== image.src) : undefined;
  const picks = variant ? Object.values(variant.picks).join(" · ") : "";
  const peek = usePeek(product);
  const openPeek = usePeekOpen();
  const navigate = useNavigate();
  const photoBox = useRef<HTMLDivElement>(null);
  /** The one version this tile stands for: the listed variant, or the colour on show when colour is the only choice. */
  const palette = colourOption(product);
  const shade = colour ?? palette?.values[0];
  const versions = variant ? [variant] : matchingVariants(product, palette && shade !== undefined ? { [palette.label]: shade } : {});
  const ready = versions.length === 1 ? versions[0] : undefined;
  const quickAdd = () => {
    if (ready) addToCart({ slug: product.slug, sku: ready.sku, quantity: 1 }, photoBox.current);
    else if (openPeek) openPeek(product);
    else void navigate({ to: product.to });
  };
  return (
    <article className="group relative flex w-full min-w-0 flex-col overflow-hidden rounded-3xl border border-border bg-card transition-colors duration-300 hover:border-foreground/25 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-ring">
      <div ref={photoBox} {...(image ? { "data-fly-photo": image.src } : {})} className="relative m-1.5 aspect-square overflow-hidden rounded-[1.15rem] bg-muted">
        {image ? (
          <>
            <img
              key={image.src}
              src={image.src}
              alt={colour ? `${product.name} in ${colour}` : product.name}
              width={image.width}
              height={image.height}
              loading={eager ? "eager" : "lazy"}
              decoding="async"
              className={`size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] motion-reduce:transition-none ${tinted ? "anim-swap" : ""}`}
            />
            {second && (
              <img src={second.src} alt="" width={second.width} height={second.height} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 motion-reduce:transition-none" />
            )}
          </>
        ) : (
          <div className="grid size-full place-items-center text-muted-foreground">
            <span className="flex flex-col items-center gap-2 text-xs"><ImageOff className="size-7" aria-hidden /> No image</span>
          </div>
        )}
        <SaveButton product={product} className="absolute right-2 top-2" />
        <div className="absolute left-2 top-2 flex flex-col items-start gap-1">
          {was !== undefined && <span className="rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold text-panel">-{discountPercent(price, was)}%</span>}
          {product.badge && <span className="glass-chip rounded-full px-2 py-0.5 text-[11px] font-semibold">{product.badge}</span>}
        </div>
        {market && (
          <span aria-hidden className="glass-chip pointer-events-none absolute inset-x-2 bottom-2 z-10 hidden h-10 translate-y-3 items-center justify-center gap-1.5 rounded-full text-xs font-semibold opacity-0 transition-[translate,opacity] duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none md:flex">
            <Eye className="size-3.5" /> Quick look
          </span>
        )}
        <span className="glass-chip absolute bottom-2 left-2 rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide transition-opacity duration-300 md:group-hover:opacity-0">{product.group}</span>
      </div>
      <div className="flex min-w-0 grow flex-col gap-1.5 px-3.5 pb-3.5 pt-2">
        <h3 className="line-clamp-2 min-h-10 text-sm font-medium leading-5 text-foreground">
          <Link to={product.to} onClick={peek} className="outline-hidden after:absolute after:inset-0 after:z-1">{product.name}</Link>
        </h3>
        <p className="truncate text-xs text-muted-foreground">
          {variant ? [product.category, picks].filter(Boolean).join(" · ") : colours.length > 1 ? `${product.category} · ${colours.length} colours` : product.category}
        </p>
        {colours.length > 1 && (
          <div role="group" aria-label={`${product.name} colours`} className="relative z-2 -mx-1 flex items-center gap-0.5 self-start">
            {colours.slice(0, SWATCH_LIMIT).map((value) => {
              const on = colour === value || (colour === undefined && value === colours[0]);
              return (
                <button key={value} type="button" aria-label={`Show in ${value}`} aria-pressed={on} title={value} onClick={() => setColour(value)} className="grid size-7 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-ring">
                  <span style={{ backgroundColor: SWATCHES[value] }} className={`block size-4.5 rounded-full border border-foreground/25 transition-[box-shadow,scale] duration-300 ${on ? "scale-100 shadow-[0_0_0_2px_var(--color-card),0_0_0_3.5px_var(--color-foreground)]" : "scale-90"}`} />
                </button>
              );
            })}
            {colours.length > SWATCH_LIMIT && <span className="pl-1 text-[11px] text-muted-foreground">+{colours.length - SWATCH_LIMIT}</span>}
          </div>
        )}
        {market && (
          <p className="flex flex-wrap gap-1">
            {product.brand && <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-tint">{product.brand}</span>}
            {product.prescription && <span className="rounded-full border border-border px-2 py-0.5 text-[10px] font-medium text-muted-foreground">Prescription ready</span>}
          </p>
        )}
        <div className="mt-auto grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2 pt-2">
          <p className="min-w-0">
            {!variant && product.variants.some((entry) => entry.price !== price) && <span className="block text-[11px] leading-tight text-muted-foreground">from</span>}
            <span className="block truncate text-base font-bold tracking-tight text-foreground sm:text-lg">{formatPrice(price)}</span>
            {was !== undefined && <span className="block text-xs text-muted-foreground line-through">{formatPrice(was)}</span>}
          </p>
          <button type="button" onClick={quickAdd} aria-label={ready ? `Add ${product.name} to cart` : `Choose options for ${product.name}`} className="relative z-2 grid size-10 shrink-0 place-items-center rounded-full bg-muted text-foreground transition-[background-color,color,scale] duration-300 hover:bg-primary hover:text-primary-foreground active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:size-11">
            <ShoppingBag className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </article>
  );
}
