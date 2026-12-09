import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { DARK_DOCUMENT, Page, card, container, pageHead, primaryButton } from "@/components/site/page-kit";

export const Route = createFileRoute("/cart")({
  head: () => pageHead("Your Cart — Affordables", "Review the eyewear in your AffordablesGH cart."),
  staticData: DARK_DOCUMENT,
  component: Cart,
});

function Cart() {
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
