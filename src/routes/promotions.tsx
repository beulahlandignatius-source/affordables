import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Flame, TicketPercent } from "lucide-react";
import { ProductCard } from "@/components/site/product-card";
import { DARK_DOCUMENT, Page, PageHero, card, container, pageHead, sectionTitle } from "@/components/site/page-kit";
import { getProduct, startingPrice } from "@/lib/catalog";

export const Route = createFileRoute("/promotions")({
  head: () => pageHead("Offers & Promotions — Affordables", "Promo codes, flash sales and deals from AffordablesGH."),
  staticData: DARK_DOCUMENT,
  component: Promotions,
});

const CODE = "TESTPROMO";
const DEAL = getProduct("test-product-discounted");

function Promotions() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    void navigator.clipboard?.writeText(CODE);
    setCopied(true);
  };
  return (
    <Page>
      <PageHero kicker="Deals" title="Offers & Promotions" text="Save more on your healthcare needs with our latest deals." />

      <section className={`${container} mt-12 md:mt-16`}>
        <h2 className={`${sectionTitle} flex items-center gap-3`}><TicketPercent className="size-6 text-tint" aria-hidden /> Promo Codes</h2>
        <div className={`${card} mt-6 grid max-w-3xl overflow-hidden sm:grid-cols-[13rem_minmax(0,1fr)]`}>
          <div className="grid place-items-center border-b border-dashed border-border bg-muted p-8 sm:border-b-0 sm:border-r">
            <span className="text-4xl font-semibold tracking-tighter text-gold md:text-5xl">5% OFF</span>
          </div>
          <div className="min-w-0 p-6 md:p-8">
            <p className="text-xl font-semibold tracking-tight text-foreground">5% off everything this season</p>
            <div className="mt-5 inline-grid max-w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-full border border-dashed border-tint/60 py-1.5 pl-5 pr-1.5">
              <code className="truncate text-base font-semibold tracking-[0.2em] text-foreground">{CODE}</code>
              <button type="button" onClick={copy} aria-label={copied ? "Code copied" : "Copy code"} className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground">{copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}</button>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">Valid store-wide.</p>
            <p className="mt-1 text-xs text-muted-foreground">Expires: 10/12/2027</p>
          </div>
        </div>
      </section>

      <section className={`${container} mt-20 md:mt-28`}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h2 className={`${sectionTitle} flex items-center gap-3`}><Flame className="size-6 text-gold" aria-hidden /> Flash Sales &amp; Deals</h2>
          <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold">Limited Time Only</span>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          <ProductCard item={{ key: DEAL.slug, product: DEAL, ...startingPrice(DEAL) }} eager />
        </div>
      </section>
    </Page>
  );
}
