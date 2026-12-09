import { createContext, useCallback, useContext, useState, type MouseEvent, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ShoppingCart, X } from "lucide-react";
import { cart } from "@/lib/cart";
import { discountPercent, formatPrice, startingPrice, type Product } from "@/lib/catalog";

const PeekContext = createContext<((product: Product) => void) | undefined>(undefined);

/**
 * Click handler for a product link: inside a `PeekProvider` a plain tap opens the half-screen
 * preview instead of leaving the page; anywhere else (or with a modifier key) the link works as usual.
 */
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
  const show = useCallback((next: Product) => { setProduct(next); setOpen(true); }, []);
  const image = product ? product.cardImage ?? product.images[0] : undefined;
  const cost = product ? startingPrice(product) : undefined;
  // A product with one version can go straight into the cart; others need a choice on their page first.
  const only = product?.variants.length === 1 ? product.variants[0] : undefined;
  return (
    <PeekContext.Provider value={show}>
      {children}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className={`site-shell ${scope} peek-fade fixed inset-0 z-[70] bg-panel/70 backdrop-blur-sm`} />
          <Dialog.Content
            key={product?.slug}
            className={`site-shell ${scope} peek-sheet fixed inset-x-0 bottom-0 z-[71] mx-auto flex min-h-[52dvh] w-full max-w-lg flex-col rounded-t-[2rem] border border-b-0 border-border bg-card px-5 pb-8 pt-28 text-center text-foreground shadow-float outline-hidden md:bottom-6 md:min-h-0 md:rounded-[2rem] md:border-b`}
          >
            <span aria-hidden className="absolute left-1/2 top-3 h-1 w-10 -translate-x-1/2 rounded-full bg-foreground/25" />
            <div aria-hidden className="peek-pop pointer-events-none absolute inset-x-0 -top-24 mx-auto size-48">
              <div className="peek-sway size-full overflow-hidden rounded-[2rem] border border-foreground/20 bg-muted shadow-float">
                {image && <img src={image.src} alt="" width={image.width} height={image.height} decoding="async" className="size-full object-cover" />}
              </div>
            </div>
            <Dialog.Close aria-label="Close preview" className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-muted text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring">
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
                <div className="mt-auto grid grid-cols-[auto_minmax(0,1fr)] gap-3 pt-6">
                  {only ? (
                    <button type="button" onClick={() => { setOpen(false); cart.add({ slug: product.slug, sku: only.sku, quantity: 1, prescription: false }); }} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"><ShoppingCart className="size-4" aria-hidden /> Add to cart</button>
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
