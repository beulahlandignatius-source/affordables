import { useState, type CSSProperties } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, Copy, Flame, TicketPercent, Truck } from "lucide-react";
import framesStack from "@/assets/brand/frames-stack.webp.asset.json";
import framesTrio from "@/assets/brand/frames-trio.webp.asset.json";
import portraitQuavo from "@/assets/brand/portrait-quavo.webp.asset.json";
import sunniesCase from "@/assets/brand/sunnies-pair.webp.asset.json";
import { Accent, Kicker, SocialCards, sectionHeading } from "@/components/site/editorial";
import { Reveal } from "@/components/site/motion";
import { ProductCard } from "@/components/site/product-card";
import { DARK_DOCUMENT, Page, container, ghostButton, pageHead, primaryButton } from "@/components/site/page-kit";
import { FREE_DELIVERY_FROM } from "@/lib/cart";
import { PRODUCTS, discountPercent, formatPrice, getProduct, startingPrice } from "@/lib/catalog";

export const Route = createFileRoute("/promotions")({
  head: () => pageHead("Offers & Promotions — Affordables", "Promo codes, flash sales and deals from AffordablesGH."),
  staticData: DARK_DOCUMENT,
  component: Promotions,
});

const CODE = "WELCOME5";
const DEAL = getProduct("test-product-discounted");
const DEAL_PRICE = startingPrice(DEAL);
/** Every product currently marked down. */
const MARKED_DOWN = PRODUCTS.map((product) => ({ key: product.slug, product, ...startingPrice(product) })).filter((item) => item.was !== undefined);

const STEPS = [
  { title: "Fill your cart", text: "Add the frames and lenses you want." },
  { title: `Enter ${CODE}`, text: "Type the code in the promo box in your cart." },
  { title: "See 5% come off", text: "The discount shows before you check out." },
];

const tile = "overflow-hidden rounded-[1.75rem] bg-muted";
const photo = "size-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-105 motion-reduce:transition-none";

function Promotions() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    void navigator.clipboard?.writeText(CODE);
    setCopied(true);
  };
  const dealPhoto = DEAL.cardImage ?? DEAL.images[0];
  return (
    <Page>
      {/* Opening: an oversized title sitting over the top edge of a wide photo. */}
      <section className={container}>
        <Kicker className="anim-rise">Deals</Kicker>
        <h1 style={{ "--i": 1 } as CSSProperties} className="anim-rise relative z-10 mt-3 text-[clamp(2.75rem,10vw,7.5rem)] font-semibold leading-[0.95] tracking-tighter text-foreground">Offers &amp; <Accent>Promotions</Accent></h1>
        <div style={{ "--i": 2 } as CSSProperties} className="anim-rise group relative -mt-3 overflow-hidden rounded-[2rem] bg-muted md:-mt-8 md:rounded-[2.5rem]">
          <img src={sunniesCase.url} alt="Grey round sunglasses beside their Affordables case" width={962} height={850} fetchPriority="high" decoding="async" className="anim-kenburns aspect-[4/5] w-full object-cover sm:aspect-[16/9] lg:aspect-[21/9]" />
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-panel via-panel/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 grid gap-4 p-6 text-panel-foreground md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:p-10">
            <p className="max-w-sm text-sm leading-relaxed text-panel-foreground/80 md:text-base">Save more on your eyewear with our latest deals. Copy the code, pick your favourite frames and pay less at checkout.</p>
            <p className="text-5xl font-bold uppercase leading-none tracking-tight md:text-7xl">5% Off</p>
          </div>
          <a href="#code" aria-label="Go to the promo code" className="glass-chip absolute left-6 top-6 grid size-14 place-items-center rounded-full transition-transform duration-300 hover:rotate-45 motion-reduce:transition-none md:left-10 md:top-10 md:size-16"><ArrowUpRight className="size-6" aria-hidden /></a>
        </div>
      </section>

      {/* Promo code collage */}
      <section id="code" aria-labelledby="code-title" className={`${container} mt-20 scroll-mt-32 md:mt-28`}>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-12">
          <Reveal className="min-w-0">
            <h2 id="code-title" className={sectionHeading}>Promo Codes: <Accent>5% off</Accent> everything this season.</h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">Valid store-wide. Expires: 10/12/2027</p>
            <ol className="mt-8 grid gap-4">
              {STEPS.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3">
                  <span className="grid size-10 place-items-center rounded-full border border-border text-sm font-semibold tabular-nums text-tint">{index + 1}</span>
                  <span className="min-w-0"><span className="block text-base font-semibold text-foreground">{step.title}</span><span className="block text-sm text-muted-foreground">{step.text}</span></span>
                </li>
              ))}
            </ol>
          </Reveal>
          <div className="grid min-w-0 grid-cols-2 gap-3 md:grid-cols-[1fr_1.5fr_1fr] md:grid-rows-[auto_auto] md:gap-4">
            <Reveal className={`${tile} group max-md:aspect-square md:row-span-2`}><img src={framesTrio.url} alt="Three acetate frames" width={722} height={740} loading="lazy" decoding="async" className={photo} /></Reveal>
            <Reveal delay={80} className="flex max-md:col-start-1 max-md:col-end-3 max-md:row-start-1">
              <div className="flex w-full flex-col justify-between rounded-[1.75rem] bg-primary p-6 text-primary-foreground">
                <TicketPercent className="size-8" aria-hidden />
                <div className="mt-8">
                  <p className="text-sm opacity-75">Your code</p>
                  <div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-full border border-dashed border-current/40 py-1.5 pl-4 pr-1.5">
                    <code className="truncate text-base font-semibold tracking-[0.14em]">{CODE}</code>
                    <button type="button" onClick={copy} aria-label={copied ? "Code copied" : "Copy code"} className="grid size-10 place-items-center rounded-full bg-primary-foreground text-primary transition-transform active:scale-90">{copied ? <Check key="done" className="anim-pop size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}</button>
                  </div>
                  <p role="status" className="mt-2 h-4 text-xs opacity-75">{copied ? "Copied. Paste it in your cart." : ""}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={160} className={`${tile} group aspect-square md:aspect-[3/4]`}><img src={portraitQuavo.url} alt="A woman smiling in Quavo frames" width={722} height={720} loading="lazy" decoding="async" className={`${photo} object-top`} /></Reveal>
            <Reveal delay={120} className={`${tile} group max-md:hidden md:col-span-2 md:aspect-[21/9]`}><img src={framesStack.url} alt="A row of frames on display" width={720} height={550} loading="lazy" decoding="async" className={photo} /></Reveal>
          </div>
        </div>
      </section>

      {/* Flash sales */}
      <section aria-labelledby="deals-title" className={`${container} mt-24 md:mt-32`}>
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] md:items-end">
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold"><Flame className="anim-bob size-3.5" aria-hidden /> Limited Time Only</span>
            <h2 id="deals-title" className={`${sectionHeading} mt-4`}>Flash Sales <Accent>&amp; Deals</Accent></h2>
          </Reveal>
          <p className="text-base leading-relaxed text-muted-foreground">Frames marked down right now. The promo code works on top of these prices.</p>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <Reveal className="flex">
            <Link to={DEAL.to} className="group grid w-full overflow-hidden rounded-[2rem] border border-border bg-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
              <span className="block overflow-hidden bg-muted">{dealPhoto && <img src={dealPhoto.src} alt={DEAL.name} width={dealPhoto.width} height={dealPhoto.height} loading="lazy" decoding="async" className={`${photo} aspect-[4/3] sm:aspect-auto sm:min-h-[20rem]`} />}</span>
              <span className="flex min-w-0 flex-col justify-center p-6 md:p-8">
                {DEAL_PRICE.was !== undefined && <span className="self-start rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">Save {discountPercent(DEAL_PRICE.price, DEAL_PRICE.was)}%</span>}
                <span className="mt-4 block text-2xl font-semibold leading-snug tracking-tight text-foreground">{DEAL.name}</span>
                <span className="mt-3 flex flex-wrap items-baseline gap-2"><span className="text-sm text-muted-foreground">Price:</span><span className="text-2xl font-bold tracking-tight text-foreground">{formatPrice(DEAL_PRICE.price)}</span>{DEAL_PRICE.was !== undefined && <span className="text-sm text-muted-foreground line-through">{formatPrice(DEAL_PRICE.was)}</span>}</span>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground">View this deal <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden /></span>
              </span>
            </Link>
          </Reveal>
          <Reveal delay={100} className="flex">
            <div className="flex w-full flex-col justify-between rounded-[2rem] bg-panel p-7 text-panel-foreground md:p-9">
              <Truck className="size-8" aria-hidden />
              <div className="mt-10">
                <p className="text-3xl font-semibold leading-tight tracking-tight">Free delivery from {formatPrice(FREE_DELIVERY_FROM)}.</p>
                <p className="mt-3 text-sm leading-relaxed text-panel-foreground/70">Your cart shows how close you are as you add items.</p>
                <Link to="/store" className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-panel-foreground px-5 text-sm font-semibold text-panel transition-transform hover:-translate-y-0.5">Shop all eyewear <ArrowRight className="size-4" aria-hidden /></Link>
              </div>
            </div>
          </Reveal>
        </div>
        {MARKED_DOWN.length > 1 && (
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {MARKED_DOWN.filter((item) => item.product !== DEAL).map((item, index) => <Reveal key={item.key} delay={(index % 4) * 70} className="flex w-full"><ProductCard item={item} /></Reveal>)}
          </div>
        )}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link to="/store" className={primaryButton}>See all eyewear <ArrowRight className="size-4" aria-hidden /></Link>
          <Link to="/cart" className={ghostButton}>Go to cart</Link>
        </div>
      </section>

      <SocialCards title={<>New offers land <Accent>on our pages first.</Accent></>} text="Follow us to hear about sales before they start." />
    </Page>
  );
}
