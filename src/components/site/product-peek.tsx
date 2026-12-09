import { createContext, useCallback, useContext, useState, type MouseEvent, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ShoppingCart, X } from "lucide-react";
import { addToCart } from "@/lib/fly";
import { SWATCHES, colourOption, discountPercent, formatPrice, matchingVariants, startingPrice, type Product } from "@/lib/catalog";

const PeekContext = createContext<((product: Product) => void) | undefined>(undefined);

/**
 * Click handler for a product link: inside a `PeekProvider` a plain tap opens the half-screen
 * preview instead of leaving the page; anywhere else (or with a modifier key) the link works as usual.
 */
/** Opens the preview for a product, or undefined outside a `PeekProvider`. */
export function usePeekOpen() {
  return useContext(PeekContext);
}

export function usePeek(product: Product | undefined) {
  const show = useContext(PeekContext);
  return (event: MouseEvent) => {
    if (!show || !product || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(product);
  };
}

/** Half-screen product preview: the sheet springs up and the photo pops out of its top edge, swaying. */
export function PeekProvider({ children, scope = "" }: { children: ReactNode; scope?: string }) {
  const [product, setProduct] = useState<Product>();
  const [open, setOpen] = useState(false);
  const [colour, setColour] = useState<string>();
  const show = useCallback((next: Product) => { setProduct(next); setColour(undefined); setOpen(true); }, []);
  const colours = product ? colourOption(product) : undefined;
  /** The colour shown: the one tapped, else the product's first. */
  const shade = colour ?? colours?.values[0];
  const image = product ? (colour === undefined ? undefined : product.colourPhotos?.[colour]) ?? product.cardImage ?? product.images[0] : undefined;
  // Once the colour settles which version it is, it can go straight into the cart; a product with more to choose (a size) needs its page first.
  const matches = product ? matchingVariants(product, colours && shade !== undefined ? { [colours.label]: shade } : {}) : [];
  const only = matches.length === 1 ? matches[0] : undefined;
  const cost = product ? only ? (only.was === undefined ? { price: only.price } : { price: only.price, was: only.was }) : startingPrice(product) : undefined;
  return (
    <PeekContext.Provider value={show}>
      {children}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className={`site-shell ${scope} peek-fade glass-veil fixed inset-0 z-[70]`} />
          <Dialog.Content
            key={product?.slug}
            className={`site-shell ${scope} peek-sheet fixed inset-x-0 bottom-0 z-[71] mx-auto flex min-h-[52dvh] w-full max-w-lg flex-col rounded-t-[2rem] glass-sheet border border-b-0 border-border px-5 pb-8 pt-28 text-center text-foreground outline-hidden md:bottom-6 md:min-h-0 md:rounded-[2rem] md:border-b`}
          >
            <span aria-hidden className="absolute left-1/2 top-3 h-1 w-10 -translate-x-1/2 rounded-full bg-foreground/25" />
            <div aria-hidden className="peek-pop pointer-events-none absolute inset-x-0 -top-24 mx-auto size-48">
              <div data-peek-photo className="peek-sway size-full overflow-hidden rounded-[2rem] border border-foreground/20 bg-muted shadow-float">
                {image && <img key={image.src} src={image.src} alt="" width={image.width} height={image.height} decoding="async" className="anim-swap size-full object-cover" />}
              </div>
            </div>
            <Dialog.Close aria-label="Close preview" className="absolute right-4 top-4 glass-chip grid size-10 place-items-center rounded-full transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring">
              <X className="size-5" aria-hidden />
            </Dialog.Close>
            {product && cost && (
              <>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{product.group}</p>
                <Dialog.Title className="mt-1.5 text-2xl font-semibold tracking-tight">{product.name}</Dialog.Title>
                <Dialog.Description className="mx-auto mt-2 line-clamp-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{product.summary}</Dialog.Description>
                <p className="mt-4 flex items-baseline justify-center gap-2">
                  <span className="text-3xl font-bold tracking-tight">{formatPrice(cost.price)}</span>
                  {cost.was !== undefined && <span className="text-sm text-muted-foreground line-through">{formatPrice(cost.was)}</span>}
                  {cost.was !== undefined && <span className="rounded-md bg-foreground px-1.5 py-0.5 text-[11px] font-bold text-background">-{discountPercent(cost.price, cost.was)}%</span>}
                </p>
                {colours && colours.values.length > 1 && (
                  <div role="group" aria-label="Colour" className="mt-4 flex flex-wrap items-center justify-center gap-2">
                    {colours.values.map((value) => (
                      <button key={value} type="button" aria-pressed={shade === value} onClick={() => setColour(value)} className={`inline-flex h-10 items-center gap-2 rounded-full border bg-card pl-2 pr-3.5 text-xs font-semibold transition-[border-color,scale] duration-300 active:scale-95 focus-visible:outline-2 focus-visible:outline-ring ${shade === value ? "border-foreground text-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>
                        <span aria-hidden style={{ backgroundColor: SWATCHES[value] }} className="block size-5 rounded-full border border-foreground/25" />
                        {value}
                      </button>
                    ))}
                  </div>
                )}
                <div className="mt-auto grid grid-cols-[auto_minmax(0,1fr)] gap-3 pt-6">
                  {only ? (
                    <button type="button" onClick={(event) => { if (addToCart({ slug: product.slug, sku: only.sku, quantity: 1 }, document.querySelector("[data-peek-photo]"), event.currentTarget)) setOpen(false); }} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"><ShoppingCart className="size-4" aria-hidden /> Add to cart</button>
                  ) : (
                    <Dialog.Close className="h-12 rounded-full border border-border px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">Keep looking</Dialog.Close>
                  )}
                  <Link to={product.to} onClick={() => setOpen(false)} className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                    Buy now <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden />
                  </Link>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </PeekContext.Provider>
  );
}
