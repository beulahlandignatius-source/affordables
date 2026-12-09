import { useEffect, useState, type FormEvent, type MouseEvent, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Check, Glasses, Minus, Plus, ShoppingBag, Tag, Trash2, Truck, X } from "lucide-react";
import { formatPrice, productPhoto } from "@/lib/catalog";
import { lensInfo, prescriptionLabel } from "@/lib/lenses";
import { FREE_DELIVERY_FROM, MAX_QUANTITY, PROMO_CODES, cart, useCart, type CartItem } from "@/lib/cart";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const stepButton = `grid size-9 place-items-center rounded-full text-foreground transition-colors hover:bg-muted disabled:opacity-40 disabled:hover:bg-transparent ${focus}`;

/** Cart link for the menu: shows the piece count and opens the cart panel instead of leaving the page. */
export function CartLink({ className, children }: { className: string; children: ReactNode }) {
  const { count } = useCart();
  const onCartPage = useRouterState({ select: (state) => state.location.pathname === "/cart" });
  const open = (event: MouseEvent) => {
    if (onCartPage || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    cart.setOpen(true);
  };
  return (
    <Link to="/cart" onClick={open} data-cart-target aria-label={count > 0 ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart"} className={className}>
      {children}
      {count > 0 && (
        <span key={count} aria-hidden className="cart-bump absolute right-0 top-0 grid h-[1.125rem] min-w-[1.125rem] place-items-center rounded-full bg-gold px-1 text-[10px] font-bold leading-none tabular-nums text-panel">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}

function pickText(item: CartItem): string {
  return Object.entries(item.variant.picks)
    .filter(([label]) => /colou?r|size/i.test(label))
    .map(([label, value]) => `${label}: ${value}`)
    .join(" · ");
}

/** The products in the cart, each with quantity buttons and a remove button. */
export function CartLines({ onNavigate }: { onNavigate?: () => void }) {
  const { items } = useCart();
  return (
    <ul className="divide-y divide-border">
      {items.map((item) => {
        const image = productPhoto(item.product, item.variant.picks);
        const picks = pickText(item);
        const linkProps = onNavigate ? { onClick: onNavigate } : {};
        return (
          <li key={item.key} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 py-4 min-[360px]:gap-4 first:pt-0 last:pb-0">
            <Link to={item.product.to} {...linkProps} tabIndex={-1} aria-hidden className="block size-16 overflow-hidden rounded-2xl border border-border bg-muted min-[360px]:size-20 sm:size-24">
              {image && <img src={image.src} alt="" width={image.width} height={image.height} loading="lazy" decoding="async" className="size-full object-cover" />}
            </Link>
            <div className="min-w-0">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <Link to={item.product.to} {...linkProps} className={`line-clamp-2 text-sm font-semibold text-foreground hover:underline ${focus}`}>{item.product.name}</Link>
                <p className="text-sm font-bold tabular-nums text-foreground">{formatPrice(item.total)}</p>
              </div>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">{picks || item.product.group}</p>
              {item.line.lens && (
                <div className="mt-1.5 min-w-0">
                  <p className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-tint/40 bg-tint/10 px-2.5 py-1 text-[11px] font-semibold text-tint">
                    <Glasses className="size-3.5 shrink-0" aria-hidden /> <span className="truncate">{lensInfo(item.line.lens.type)?.name} lenses</span>
                  </p>
                  <p className="mt-1 truncate text-[11px] text-muted-foreground">{prescriptionLabel(item.line.lens.rx)}</p>
                </div>
              )}
              <div className="mt-2 flex items-center justify-between gap-3">
                <div className="inline-flex items-center rounded-full border border-border">
                  <button type="button" aria-label={`Decrease quantity of ${item.product.name}`} disabled={item.line.quantity <= 1} onClick={() => cart.setQuantity(item.key, item.line.quantity - 1)} className={stepButton}><Minus className="size-3.5" aria-hidden /></button>
                  <span className="w-8 text-center text-sm font-semibold tabular-nums" aria-live="polite" aria-label={`Quantity of ${item.product.name}`}>{item.line.quantity}</span>
                  <button type="button" aria-label={`Increase quantity of ${item.product.name}`} disabled={item.line.quantity >= MAX_QUANTITY} onClick={() => cart.setQuantity(item.key, item.line.quantity + 1)} className={stepButton}><Plus className="size-3.5" aria-hidden /></button>
                </div>
                <button type="button" aria-label={`Remove ${item.product.name}`} onClick={() => cart.remove(item.key)} className={`grid size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground ${focus}`}><Trash2 className="size-4" aria-hidden /></button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** How close the order is to free delivery. */
export function CartDelivery() {
  const { freeDelivery, toFreeDelivery, deliveryProgress } = useCart();
  return (
    <div className="rounded-2xl border border-border bg-background p-4">
      <p className="flex items-center gap-2 text-sm text-foreground" role="status">
        <Truck className="size-4 shrink-0 text-tint" aria-hidden />
        {freeDelivery
          ? <span className="font-semibold">You have unlocked free delivery</span>
          : <span>Add <span className="font-semibold">{formatPrice(toFreeDelivery)}</span> more for free delivery</span>}
      </p>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-label={`Progress to free delivery at ${formatPrice(FREE_DELIVERY_FROM)}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={deliveryProgress}>
        <div className={`h-full rounded-full transition-[width] duration-500 motion-reduce:transition-none ${freeDelivery ? "bg-gold" : "bg-tint"}`} style={{ width: `${deliveryProgress}%` }} />
      </div>
    </div>
  );
}

/** Promo code box; shows the applied code with a remove button once one is in. */
export function CartPromo() {
  const { promo } = useCart();
  const [code, setCode] = useState("");
  const [wrong, setWrong] = useState(false);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!code.trim()) return;
    const ok = cart.applyPromo(code);
    setWrong(!ok);
    if (ok) setCode("");
  };
  if (promo) {
    return (
      <p className="flex items-center justify-between gap-3 rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-foreground" role="status">
        <span className="flex min-w-0 items-center gap-2"><Check className="size-4 shrink-0 text-gold" aria-hidden /><span className="truncate"><span className="font-semibold tracking-wider">{promo}</span> applied · {PROMO_CODES[promo] ?? 0}% off</span></span>
        <button type="button" onClick={() => cart.removePromo()} className={`shrink-0 rounded-full text-xs font-semibold text-muted-foreground underline underline-offset-4 hover:text-foreground ${focus}`}>Remove</button>
      </p>
    );
  }
  return (
    <form onSubmit={submit} noValidate>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
        <label className="relative block min-w-0">
          <span className="sr-only">Promo code</span>
          <Tag className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input value={code} onChange={(event) => { setCode(event.target.value); setWrong(false); }} placeholder="Promo code" autoComplete="off" autoCapitalize="characters" aria-invalid={wrong} className={`h-11 w-full min-w-0 rounded-full border border-border bg-background pl-10 pr-4 text-sm uppercase tracking-wider text-foreground placeholder:normal-case placeholder:tracking-normal placeholder:text-muted-foreground/70 ${focus}`} />
        </label>
        <button type="submit" className={`h-11 rounded-full border border-border px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted ${focus}`}>Apply</button>
      </div>
      {wrong && <p role="alert" className="mt-2 text-xs text-destructive">That code is not valid. Check the spelling and try again.</p>}
    </form>
  );
}

/** Subtotal, discount, delivery and total. */
export function CartTotals() {
  const { subtotal, discount, promo, total, freeDelivery } = useCart();
  return (
    <dl className="grid gap-2 text-sm">
      <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Subtotal</dt><dd className="font-medium shrink-0 whitespace-nowrap tabular-nums text-foreground">{formatPrice(subtotal)}</dd></div>
      {promo && <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Discount ({promo})</dt><dd className="font-medium shrink-0 whitespace-nowrap tabular-nums text-gold">-{formatPrice(discount)}</dd></div>}
      <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Delivery</dt><dd className="font-medium text-foreground">{freeDelivery ? "Free" : "Priced by your location"}</dd></div>
      <div className="mt-2 flex items-baseline justify-between gap-4 border-t border-border pt-3"><dt className="text-base font-semibold text-foreground">Total</dt><dd className="text-2xl font-bold tracking-tight shrink-0 whitespace-nowrap tabular-nums text-foreground" data-testid="cart-total">{formatPrice(total)}</dd></div>
    </dl>
  );
}

/** Small notice after something is added: the exact pair, its options, quantity and price, with the next steps. It goes away by itself. */
export function CartAdded() {
  const { added, items, count, total } = useCart();
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (!added || held) return;
    const timer = window.setTimeout(cart.dismissAdded, 6500);
    return () => window.clearTimeout(timer);
  }, [added, held]);
  const item = added ? items.find((entry) => entry.key === added.key) : undefined;
  const photo = item ? productPhoto(item.product, item.variant.picks) : undefined;
  const picks = item ? pickText(item) : "";
  return (
    <div aria-live="polite" className="site-shell pointer-events-none fixed inset-x-3 top-[4.25rem] z-[69] flex justify-end bg-transparent lg:inset-x-6 lg:top-[7.5rem] print:hidden" data-no-print>
      {added && item && (
        <section key={added.id} aria-label="Added to cart" data-testid="cart-added" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)} className="added-drop pointer-events-auto w-full max-w-sm rounded-3xl border border-border bg-card p-3.5 text-foreground shadow-float">
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3">
            <span className="size-16 overflow-hidden rounded-2xl bg-muted">{photo && <img src={photo.src} alt="" width={photo.width} height={photo.height} className="size-full object-cover" />}</span>
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-tint">
                <Check className="anim-pop size-3.5" aria-hidden /> {added.quantity > 0 ? "Added to cart" : `Already at the most (${MAX_QUANTITY}) for one order`}
              </p>
              <p className="mt-0.5 truncate text-sm font-semibold">{item.product.name}</p>
              {picks && <p className="truncate text-xs text-muted-foreground">{picks}</p>}
              {item.line.lens && <p className="truncate text-xs text-muted-foreground">{lensInfo(item.line.lens.type)?.name}</p>}
              <p className="mt-1 text-sm tabular-nums"><span className="text-muted-foreground">Qty {added.quantity > 0 ? added.quantity : item.line.quantity} ·</span> <span className="font-semibold">{formatPrice(item.unit * (added.quantity > 0 ? added.quantity : item.line.quantity))}</span></p>
            </div>
            <button type="button" onClick={cart.dismissAdded} aria-label="Dismiss" className={`grid size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground ${focus}`}><X className="size-4" aria-hidden /></button>
          </div>
          <p className="mt-3 border-t border-border pt-2.5 text-xs text-muted-foreground">In your cart: <span className="font-semibold tabular-nums text-foreground">{count} {count === 1 ? "item" : "items"} · {formatPrice(total)}</span></p>
          <div className="mt-2.5 grid grid-cols-3 gap-2 text-xs font-semibold">
            <button type="button" onClick={cart.dismissAdded} className={`h-10 rounded-full border border-border transition-colors hover:bg-muted ${focus}`}>Keep shopping</button>
            <button type="button" onClick={() => cart.setOpen(true)} className={`h-10 rounded-full border border-border transition-colors hover:bg-muted ${focus}`}>View cart</button>
            <Link to="/checkout" onClick={cart.dismissAdded} className={`grid h-10 place-items-center rounded-full bg-primary text-primary-foreground ${focus}`}>Checkout</Link>
          </div>
        </section>
      )}
    </div>
  );
}

/** Cart panel that slides in from the right on any page. */
export function CartDrawer() {
  const { open, count, items } = useCart();
  const close = () => cart.setOpen(false);
  return (
    <Dialog.Root open={open} onOpenChange={cart.setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="site-shell peek-fade glass-veil fixed inset-0 z-[72]" />
        <Dialog.Content aria-describedby={undefined} className="site-shell cart-slide fixed inset-y-0 right-0 z-[73] glass-sheet flex w-full max-w-md flex-col border-l border-border text-foreground outline-hidden">
          <header className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
            <Dialog.Title className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
              <ShoppingBag className="size-5 text-tint" aria-hidden /> Your cart
              {count > 0 && <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold tabular-nums text-muted-foreground">{count} {count === 1 ? "item" : "items"}</span>}
            </Dialog.Title>
            <Dialog.Close aria-label="Close cart" className={`grid size-10 place-items-center rounded-full bg-muted text-foreground transition-colors hover:bg-accent ${focus}`}><X className="size-5" aria-hidden /></Dialog.Close>
          </header>

          {items.length === 0 ? (
            <div className="grid flex-1 place-items-center px-6 text-center">
              <div>
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-muted text-tint"><ShoppingBag className="size-7" aria-hidden /></span>
                <p className="mt-5 text-lg font-semibold">Your cart is empty</p>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">Add a pair you like and it will show up here.</p>
                <Link to="/store" onClick={close} className={`mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground ${focus}`}>Start shopping <ArrowRight className="size-4" aria-hidden /></Link>
              </div>
            </div>
          ) : (
            <>
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-4">
                <CartDelivery />
                <div className="mt-5"><CartLines onNavigate={close} /></div>
              </div>
              <footer className="grid gap-4 border-t border-border bg-panel/60 px-5 py-4">
                <CartPromo />
                <CartTotals />
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                  <Link to="/cart" onClick={close} className={`inline-flex h-12 items-center rounded-full border border-border px-5 text-sm font-semibold text-foreground transition-colors hover:bg-muted ${focus}`}>View cart</Link>
                  <Link to="/checkout" onClick={close} className={`group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground ${focus}`}>
                    Checkout <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden />
                  </Link>
                </div>
              </footer>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
