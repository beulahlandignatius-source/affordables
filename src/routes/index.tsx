import type { CSSProperties, ReactNode } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Award, Gift, Headphones, RotateCcw, ShieldCheck, Star, Truck, Zap } from "lucide-react";
import { BESTSELLERS, FEATURED_PRODUCT, SALE_PRODUCT, type CatalogProduct } from "@/lib/catalog";

const TITLE = "AffordablesGH — Premium Eyewear in Ghana";
const DESCRIPTION = "Premium eyewear for every style. Quality lenses, fashionable frames, and expert prescriptions.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { lang: "en", style: { colorScheme: "light" } as CSSProperties }, body: { style: { backgroundColor: "white" } as CSSProperties } } },
  component: Index,
});

const TRUST = [
  { icon: Truck, title: "Delivery nationwide", text: "Priced by your location" },
  { icon: Star, title: "150k+ reviews, 4.5", text: "Trusted by customers" },
  { icon: RotateCcw, title: "30-day returns", text: "Satisfaction guaranteed" },
  { icon: Headphones, title: "Best customer service", text: "Here to help 24/7" },
  { icon: Award, title: "#1 online eyewear retailer", text: "Industry leading quality" },
  { icon: Gift, title: "Rewards", text: "Earn points with every purchase" },
];

const REASONS = [
  { icon: ShieldCheck, title: "Quality guaranteed", text: "All our products are made with premium materials and undergo rigorous quality checks." },
  { icon: Truck, title: "Delivery to your door", text: "Delivery is priced by your location at checkout, and free with promo codes. Fast and secure." },
  { icon: RotateCcw, title: "Customer satisfaction", text: "30-day return policy with 100% money-back guarantee if you're not satisfied." },
  { icon: Zap, title: "Fast service", text: "Quick turnaround on prescriptions and adjustments with our expert technicians." },
];

const COMMUNITY = [
  { src: "/site-assets/e5be2e4611ce693f.avif", alt: "Customer wearing glasses", width: 500, height: 750, className: "col-span-2 row-span-2" },
  { src: "/site-assets/ed09a853ba0bb993.avif", alt: "Customer Michael wearing Leo Square Frames", width: 500, height: 750, className: "" },
  { src: "/site-assets/19577ae2207c4772.avif", alt: "Customer Emma wearing Kira Round Frames", width: 500, height: 629, className: "" },
  { src: "/site-assets/88a6b7b99ef7199e.avif", alt: "Customer Sarah wearing Asena Designer Frames", width: 500, height: 749, className: "" },
  { src: "/site-assets/0831f9675d898ffb.avif", alt: "Customer David wearing Claire Blue Light Glasses", width: 500, height: 333, className: "" },
];

const container = "mx-auto w-full max-w-6xl px-5 md:px-8";
const eyebrow = "text-[11px] font-semibold uppercase tracking-[0.22em] text-accent";
const heading = "text-3xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-5xl";
const primaryButton = "inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const ghostButton = "inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function SectionHead({ label, title, text, action }: { label: string; title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="min-w-0">
        <p className={eyebrow}>{label}</p>
        <h2 className={`mt-4 max-w-2xl ${heading}`}>{title}</h2>
        {text && <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">{text}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

function ProductCard({ product, badge }: { product: CatalogProduct; badge?: string }) {
  return (
    <Link to={product.to} className="group flex min-w-0 flex-col rounded-[1.75rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-muted">
        <img src={product.image} alt={product.name} loading="lazy" decoding="async" width={860} height={645} className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none" />
        {badge && <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground backdrop-blur-sm">{badge}</span>}
        {product.rating && (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
            <Star className="size-3 fill-gold text-gold" aria-hidden /> {product.rating}
          </span>
        )}
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 px-1 pt-4">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold tracking-tight text-foreground">{product.name}</h3>
          <p className="mt-1 truncate text-sm text-muted-foreground">{product.detail} · {product.sku}</p>
          <p className="mt-2 text-base font-semibold text-foreground">
            {product.priceFrom && <span className="mr-1 text-sm font-normal text-muted-foreground">from</span>}
            {product.price}
          </p>
        </div>
        <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full border border-border text-foreground transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </Link>
  );
}

function Hero() {
  return (
    <section className="pt-24 md:pt-28">
      <div className={`${container} grid items-end gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14`}>
        <div className="min-w-0 pb-2 duration-700 animate-in fade-in slide-in-from-bottom-4 motion-reduce:animate-none lg:pb-10">
          <p className="inline-flex items-center gap-2 rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-foreground">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden /> New in · With blue light protection
          </p>
          <h1 className="mt-6 text-5xl font-semibold leading-[0.98] tracking-tighter text-foreground sm:text-6xl lg:text-7xl">
            Premium eyewear for <span className="text-accent">every style.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">Quality lenses, fashionable frames, and expert prescriptions.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/store" className={primaryButton}>Shop now <ArrowRight className="size-4" aria-hidden /></Link>
            <Link to="/virtual-try-on" className={ghostButton}>Try on virtually</Link>
          </div>
          <dl className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6">
            {[["4.5", "Average rating"], ["150k+", "Customer reviews"], ["30 days", "Easy returns"]].map(([value, label]) => (
              <div key={label} className="min-w-0">
                <dt className="sr-only">{label}</dt>
                <dd className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{value}</dd>
                <dd className="mt-1 text-xs text-muted-foreground">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative min-w-0 duration-1000 animate-in fade-in motion-reduce:animate-none">
          <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-primary sm:aspect-[5/4] lg:aspect-[4/5]">
            <img src="/site-assets/169ad6e79a7f5281.jpg" alt="Woman wearing clear Cihan frames" width={1536} height={864} fetchPriority="high" decoding="async" className="size-full object-cover object-[36%_50%]" />
          </div>
          <Link to="/store" className="group absolute inset-x-4 bottom-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-3xl border border-primary-foreground/20 bg-primary/70 p-4 text-primary-foreground backdrop-blur-xl md:inset-x-5 md:bottom-5 md:p-5">
            <span className="min-w-0">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Featured frame</span>
              <span className="mt-1 block text-xl font-semibold tracking-tight">Cihan Frames</span>
              <span className="mt-1 block text-sm text-primary-foreground/75">Protects your eye from harmful blue light rays in style</span>
            </span>
            <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-primary-foreground text-primary transition-transform group-hover:rotate-45"><ArrowUpRight className="size-4" /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function TrustStrip() {
  return (
    <section aria-label="Why shop with us" className={`${container} mt-16 md:mt-24`}>
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] border border-border bg-border md:grid-cols-3 lg:grid-cols-6">
        {TRUST.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex flex-col gap-3 bg-background p-5">
            <Icon className="size-5 text-accent" aria-hidden />
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-snug text-foreground">{title}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Collections() {
  const tile = "group relative block overflow-hidden rounded-[2rem] bg-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";
  const image = "absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none";
  return (
    <section className={`${container} mt-24 md:mt-32`}>
      <SectionHead label="Collections" title="Explore our collections" action={<Link to="/store" className={ghostButton}>View all <ArrowRight className="size-4" aria-hidden /></Link>} />
      <div className="mt-10 grid gap-4 lg:grid-cols-3 lg:grid-rows-2">
        <Link to="/store" className={`${tile} min-h-[26rem] lg:col-span-2 lg:row-span-2 lg:min-h-[34rem]`}>
          <img src="/site-assets/1baf19bb36d19250.jpg" alt="Kaeden Bc Frames" loading="lazy" decoding="async" width={3983} height={2240} className={image} />
          <span aria-hidden className="absolute inset-0 bg-linear-to-t from-primary/85 via-primary/20 to-transparent" />
          <span className="absolute inset-x-6 bottom-6 block text-primary-foreground md:inset-x-8 md:bottom-8">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Double the protection</span>
            <span className="mt-2 block text-3xl font-semibold tracking-tight md:text-4xl">Kaeden Bc Frames</span>
            <span className="mt-2 block max-w-sm text-sm leading-relaxed text-primary-foreground/80">With both blue light and photochromic protection</span>
            <span className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-primary-foreground px-5 text-sm font-semibold text-primary">Shop now <ArrowRight className="size-4" aria-hidden /></span>
          </span>
        </Link>
        {[
          { title: "Sunglasses", text: "Gavyn Sunnies and more", src: "/site-assets/19274f1ecef70ea7.jpg" },
          { title: "Frames", text: "Quavo Frames and more", src: "/site-assets/c68bdfc5b099cee4.jpg" },
        ].map((item) => (
          <Link key={item.title} to="/store" className={`${tile} min-h-[16rem]`}>
            <img src={item.src} alt="" loading="lazy" decoding="async" width={860} height={550} className={image} />
            <span className="absolute left-4 top-4 max-w-[calc(100%-2rem)] rounded-2xl bg-background/90 px-4 py-2.5 backdrop-blur-sm">
              <span className="block truncate text-base font-semibold tracking-tight text-foreground">{item.title}</span>
              <span className="block truncate text-xs text-muted-foreground">{item.text}</span>
            </span>
            <span aria-hidden className="absolute bottom-4 right-4 grid size-10 place-items-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:rotate-45"><ArrowUpRight className="size-4" /></span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Bestsellers() {
  return (
    <section className={`${container} mt-24 md:mt-32`}>
      <SectionHead label="Bestsellers" title="Bestselling products" text="Our highest-rated frames loved by customers" action={<Link to="/store" className={ghostButton}>View all products <ArrowRight className="size-4" aria-hidden /></Link>} />
      <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {BESTSELLERS.map((product) => <ProductCard key={product.sku} product={product} badge="Bestseller" />)}
      </div>
    </section>
  );
}

function Deals() {
  return (
    <section className={`${container} mt-24 md:mt-32`}>
      <div className="grid gap-10 rounded-[2rem] bg-primary p-6 text-primary-foreground md:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-center lg:gap-14 lg:p-14">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">Limited time deals</p>
          <h2 className="mt-4 text-3xl font-semibold leading-[1.05] tracking-tight md:text-5xl">Flash sales &amp; price drops</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-primary-foreground/75">Don't miss out on these exclusive discounts on your favourite frames and lenses.</p>
          <p className="mt-6 inline-flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-primary-foreground/20 px-4 py-3 text-sm text-primary-foreground/80">
            5% off everything with
            <span className="rounded-full bg-primary-foreground/15 px-3 py-1 font-semibold tracking-widest text-primary-foreground">TESTPROMO</span>
          </p>
          <div className="mt-8">
            <Link to="/promotions" className="inline-flex h-12 items-center gap-2 rounded-full bg-primary-foreground px-6 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5">View all offers <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
        </div>
        <div className="grid min-w-0 gap-4 sm:grid-cols-2">
          {[{ product: FEATURED_PRODUCT, badge: "Featured" }, { product: SALE_PRODUCT, badge: "Price drop" }].map(({ product, badge }) => (
            <div key={badge} className="rounded-[1.75rem] bg-background p-3 pb-5 text-foreground">
              <ProductCard product={product} badge={badge} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reasons() {
  return (
    <section className={`${container} mt-24 md:mt-32`}>
      <SectionHead label="Why choose us" title="The best eyewear experience, start to finish" text="We are committed to providing the best eyewear experience with premium products and exceptional service" />
      <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {REASONS.map(({ icon: Icon, title, text }, index) => (
          <li key={title} className="border-t border-border pt-6">
            <div className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-full bg-muted text-accent"><Icon className="size-5" aria-hidden /></span>
              <span className="text-sm font-medium tabular-nums text-muted-foreground">0{index + 1}</span>
            </div>
            <h3 className="mt-6 text-lg font-semibold tracking-tight text-foreground">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Community() {
  return (
    <section className={`${container} mt-24 pb-24 md:mt-32 md:pb-32`}>
      <SectionHead label="Community" title="@affordables__gh" text="Follow us on social for the latest trends and tag #affordables__gh in your new eyewear!" action={<Link to="/store" className={primaryButton}>Shop the look <ArrowRight className="size-4" aria-hidden /></Link>} />
      <div className="mt-10 grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] md:grid-cols-4 md:gap-4">
        {COMMUNITY.map((photo) => (
          <div key={photo.src} className={`overflow-hidden rounded-3xl bg-muted ${photo.className}`}>
            <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" width={photo.width} height={photo.height} className="size-full object-cover transition-transform duration-700 ease-out hover:scale-105 motion-reduce:transition-none" />
          </div>
        ))}
      </div>
    </section>
  );
}

function Index() {
  return (
    <main className="site-shell bg-background text-foreground">
      <Hero />
      <TrustStrip />
      <Collections />
      <Bestsellers />
      <Deals />
      <Reasons />
      <Community />
    </main>
  );
}
