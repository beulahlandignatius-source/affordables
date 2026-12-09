import { useState } from "react";
import { Link, createFileRoute, useHydrated } from "@tanstack/react-router";
import { ArrowRight, Lock, RotateCcw, ShieldCheck, ShoppingBag } from "lucide-react";
import { CartDelivery, CartLines, CartPromo, CartTotals } from "@/components/site/cart";
import { DARK_DOCUMENT, Page, card, container, eyebrow, pageHead, primaryButton } from "@/components/site/page-kit";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/cart")({
  head: () => pageHead("Your Cart — Affordables", "Review the eyewear in your AffordablesGH cart."),
  staticData: DARK_DOCUMENT,
  component: Cart,
});

function Cart() {
  const hydrated = useHydrated();
  const { items, count } = useCart();
  const [asked, setAsked] = useState(false);

  // The cart is saved on the shopper's device, so nothing is known until the page is live in the browser.
  if (!hydrated) return <Page><section className={`${container} min-h-[60dvh]`} aria-busy="true" /></Page>;

  if (items.length === 0) {
    return (
      <Page>
        <section className={container}>
          <div className={`${card} mx-auto grid max-w-2xl place-items-center px-6 py-16 text-center md:py-24`}>
            <span className="grid size-20 place-items-center rounded-full bg-muted text-tint"><ShoppingBag className="size-9" aria-hidden /></span>
            <h1 className="mt-8 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">Your cart is empty</h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">Looks like you haven't added anything to your cart yet. Start exploring our collection!</p>
            <Link to="/store" className={`${primaryButton} mt-8`}>Continue Shopping <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
        </section>
      </Page>
    );
  }

  return (
    <Page>
      <section className={container}>
        <p className={eyebrow}>Cart</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">Your cart <span className="text-muted-foreground">({count})</span></h1>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_23rem] lg:items-start lg:gap-8">
          <div className="grid min-w-0 gap-4">
            <CartDelivery />
            <div className={`${card} p-5 md:p-7`}><CartLines /></div>
            <Link to="/store" className="justify-self-start text-sm font-semibold text-tint underline-offset-4 hover:underline">Continue shopping</Link>
          </div>

          <aside className={`${card} grid gap-5 p-5 md:p-7 lg:sticky lg:top-36`} aria-label="Order summary">
            <h2 className="text-lg font-semibold tracking-tight text-foreground">Order summary</h2>
            <CartPromo />
            <CartTotals />
            <button type="button" onClick={() => setAsked(true)} className={`${primaryButton} w-full`}><Lock className="size-4" aria-hidden /> Proceed to checkout</button>
            {asked && <p role="status" className="rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-foreground">Checkout is opening soon. Your cart is saved on this device, so it will be waiting when you come back.</p>}
            <ul className="grid gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
              <li className="flex items-center gap-2"><ShieldCheck className="size-4 shrink-0 text-tint" aria-hidden /> Prescription lenses are checked on WhatsApp before you pay</li>
              <li className="flex items-center gap-2"><RotateCcw className="size-4 shrink-0 text-tint" aria-hidden /> 30-day money-back guarantee</li>
            </ul>
          </aside>
        </div>
      </section>
    </Page>
  );
}
