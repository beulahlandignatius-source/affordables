import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ChevronLeft, ChevronRight, Gem, Pause, Play, Headphones, Heart, RotateCcw, ShieldCheck, ShoppingCart, Smile, Timer, Truck } from "lucide-react";
import person1 from "@/assets/hero-cutout-1.webp.asset.json";
import person2 from "@/assets/hero-cutout-2.webp.asset.json";
import person3 from "@/assets/hero-cutout-3.webp.asset.json";
import person4 from "@/assets/hero-cutout-4.webp.asset.json";
import person5 from "@/assets/hero-cutout-5.webp.asset.json";
import { PeekProvider, usePeek } from "@/components/site/product-peek";
import { Reveal, useMidnightCountdown, useScrollDepth } from "@/components/site/motion";
import { BESTSELLERS, PRODUCTS, discountPercent, formatPrice, getProduct, startingPrice, type Product } from "@/lib/catalog";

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
  staticData: { importedDocument: { html: { className: "dark", lang: "en", style: { colorScheme: "dark" } as CSSProperties } } },
  component: Index,
});

const container = "mx-auto w-full max-w-6xl px-4 md:px-8";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const lift = "transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none";

/** People in the top picture; swipe to change. */
const PEOPLE = [
  { photo: person1.url, alt: "Woman wearing clear-frame glasses" },
  { photo: person2.url, alt: "Man wearing bold black square glasses" },
  { photo: person3.url, alt: "Woman wearing tortoiseshell sunglasses" },
  { photo: person4.url, alt: "Older man wearing thin wire glasses" },
  { photo: person5.url, alt: "Young woman laughing in round glasses" },
];

/** Where the four small product cards float around the top picture; their products change with each person. */
const HERO_CARDS = [
  { first: "gavyn-sunnies-602600", spot: "left-[14%] top-[3%]", tilt: "-3deg" },
  { first: "test-product-featured", spot: "right-0 top-[6%]", tilt: "4deg" },
  { first: "test-product-alpha", spot: "left-0 top-[42%] hidden sm:block", tilt: "3deg" },
  { first: "test-product-in-stock", spot: "bottom-[10%] right-[2%] hidden sm:block", tilt: "-4deg" },
].map((card) => ({ ...card, start: Math.max(0, PRODUCTS.findIndex((product) => product.slug === card.first)) }));

/** The product a floating card shows while the given person is on screen. */
function heroCardProduct(start: number, person: number): Product {
  return PRODUCTS[(start + person * 2) % PRODUCTS.length] ?? getProduct("test-product-alpha");
}

const PERSON_SECONDS = 4;

const AVATARS = ["/site-assets/ed09a853ba0bb993.avif", "/site-assets/19577ae2207c4772.avif", "/site-assets/88a6b7b99ef7199e.avif", "/site-assets/e5be2e4611ce693f.avif"];

const PERKS = [
  { icon: Truck, title: "Delivery Nationwide", text: "Priced by your location" },
  { icon: ShieldCheck, title: "Quality Guaranteed", text: "Premium materials, checked" },
  { icon: RotateCcw, title: "Easy Returns", text: "30-day return policy" },
  { icon: Headphones, title: "24/7 Support", text: "Always here to help" },
];

const PROMISES = [
  { icon: Gem, title: "Premium Quality", text: "Made with the finest materials" },
  { icon: Truck, title: "Delivery To Your Door", text: "Fast and secure" },
  { icon: Timer, title: "Fast Service", text: "Quick turnaround on prescriptions" },
  { icon: Smile, title: "Customer Satisfaction", text: "100% money-back guarantee" },
];

const group = (name: string) => ({ to: "/store", search: { group: name } }) as const;
const CATEGORIES = [
  { label: "Blue Light", image: "/site-assets/shop-aura.jpg", link: group("Blue Light Glasses") },
  { label: "Sunglasses", image: "/site-assets/store-ece1b139c367.jpg", link: group("Sunglasses") },
  { label: "Optical Frames", image: "/site-assets/shop-signature.jpg", link: group("Optical Frames") },
  { label: "Deals", image: "/site-assets/shop-slim.jpg", link: { to: "/promotions" } as const },
  { label: "Virtual Try-On", image: "/site-assets/e5be2e4611ce693f.avif", link: { to: "/virtual-try-on" } as const },
  { label: "Guides", image: "/site-assets/19577ae2207c4772.avif", link: { to: "/guides" } as const },
];

/** How each category tile sits in the picture grid: one large lead tile, then wide and small ones. */
const CATEGORY_SPANS = ["col-span-2 lg:row-span-2", "lg:col-span-2", "lg:col-span-2", "col-span-2", "", ""];

function SectionHead({ id, title, action }: { id: string; title: string; action: ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
      <h2 id={id} className="truncate text-2xl font-semibold tracking-[-0.03em] text-foreground md:text-[2rem] md:leading-tight">{title}</h2>
      <div className="shrink-0 text-xs font-medium text-muted-foreground md:text-sm">{action}</div>
    </div>
  );
}

const viewAll = `group inline-flex min-h-10 items-center gap-1.5 rounded-full px-1 hover:text-foreground ${focus}`;
const viewArrow = "size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none";

function HeroCard({ product, order }: { product: Product; order: number }) {
  const peek = usePeek(product);
  const image = product.cardImage ?? product.images[0];
  return (
    <span style={{ "--i": order * 2 } as CSSProperties} className="anim-rise block">
      <Link to={product.to} onClick={peek} className={`block w-24 rounded-2xl bg-foreground p-1.5 text-background shadow-float transition-transform hover:scale-105 motion-reduce:transition-none sm:w-28 sm:p-2 ${focus}`}>
        {image && <img src={image.src} alt="" width={image.width} height={image.height} decoding="async" className="aspect-[4/3] w-full rounded-xl object-cover" />}
        <span className="mt-1.5 block truncate text-[11px] font-medium leading-tight">{product.name}</span>
        <span className="block text-xs font-bold">{formatPrice(startingPrice(product).price)}</span>
      </Link>
    </span>
  );
}

function Hero() {
  const row = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const node = row.current;
    if (!node) return;
    const onScroll = () => setActive(Math.round(node.scrollLeft / node.clientWidth));
    const onEnd = () => { target.current = Math.round(node.scrollLeft / node.clientWidth); };
    node.addEventListener("scroll", onScroll, { passive: true });
    node.addEventListener("scrollend", onEnd);
    return () => { node.removeEventListener("scroll", onScroll); node.removeEventListener("scrollend", onEnd); };
  }, []);
  const [playing, setPlaying] = useState(false);
  // The person being moved to, so quick taps add up while the row is still sliding.
  const target = useRef(0);
  const go = (index: number) => {
    target.current = (index + PEOPLE.length) % PEOPLE.length;
    row.current?.scrollTo({ left: target.current * row.current.clientWidth, behavior: "smooth" });
  };
  // Decided after load: only then is the visitor's motion setting known.
  useEffect(() => setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      go(target.current + 1);
    }, PERSON_SECONDS * 1000);
    return () => window.clearInterval(timer);
  }, [playing]);
  const pick = (index: number) => { setPlaying(false); go(index); };
  const arrow = `glass-chip absolute bottom-3 z-20 grid size-10 place-items-center rounded-full transition-[background-color,scale] hover:bg-muted active:scale-90 disabled:opacity-40 ${focus}`;
  const depth = useScrollDepth<HTMLElement>();
  return (
    <section ref={depth} className="relative overflow-hidden bg-card">
      <div aria-hidden style={{ translate: "0 calc(var(--scroll, 0) * 0.2px)" }} className="pointer-events-none absolute inset-0">
        <span className="hero-glow absolute -right-[12%] -top-[10%] block aspect-square w-[48rem] max-w-none" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-linear-to-t from-background to-transparent" />
      <div className={`${container} relative grid items-end gap-4 pt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:pt-28`}>
        <div className="min-w-0 pb-4 lg:self-center lg:pb-16">
          <p className="anim-rise text-xs font-semibold uppercase tracking-[0.22em] text-gold">Trending now</p>
          <h1 style={{ "--i": 1 } as CSSProperties} className="anim-rise mt-4 text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.035em] text-foreground sm:text-6xl">
            Discover Eyewear <span className="text-foreground/55">You’ll Love</span>
          </h1>
          <p style={{ "--i": 2 } as CSSProperties} className="anim-rise mt-5 max-w-sm text-base leading-relaxed text-muted-foreground md:text-lg">Quality lenses, fashionable frames, and expert prescriptions.</p>
          <div style={{ "--i": 3 } as CSSProperties} className="anim-rise mt-7 flex flex-wrap gap-3">
            <Link to="/store" className={`group inline-flex h-12 items-center gap-2 rounded-full bg-gold px-7 text-sm font-semibold text-panel active:scale-[0.97] ${lift} ${focus}`}>
              Shop Now <ArrowRight className={viewArrow} aria-hidden />
            </Link>
            <Link to="/promotions" className={`glass-chip inline-flex h-12 items-center rounded-full px-7 text-sm font-semibold transition-[background-color,scale] hover:bg-muted active:scale-[0.97] ${focus}`}>Explore Collection</Link>
          </div>
          <div style={{ "--i": 4 } as CSSProperties} className="anim-rise mt-8 flex items-center gap-3">
            <span className="flex -space-x-2" aria-hidden>
              {AVATARS.map((src) => <img key={src} src={src} alt="" width={64} height={64} decoding="async" className="size-8 rounded-full border-2 border-card object-cover" />)}
            </span>
            <span className="text-sm text-muted-foreground">Rated 4.5 from 150k+ reviews</span>
          </div>
        </div>

        <div style={{ "--i": 2 } as CSSProperties} role="group" aria-roledescription="carousel" aria-label="People wearing our glasses" className="anim-rise relative mx-auto aspect-square w-full max-w-[34rem] lg:max-w-none">
          <ul ref={row} style={{ translate: "0 calc(var(--scroll, 0) * 0.06px)" }} className="absolute inset-0 flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none]">
            {PEOPLE.map(({ photo, alt }, index) => (
              <li key={photo} aria-label={`${index + 1} of ${PEOPLE.length}`} className="size-full shrink-0 snap-center">
                <img src={photo} alt={alt} width={1024} height={1024} decoding="async" fetchPriority={index === 0 ? "high" : undefined} loading={index === 0 ? "eager" : "lazy"} draggable={false} className={`size-full object-contain transition-[opacity,scale,filter] duration-[900ms] ease-out motion-reduce:transition-none ${index === active ? "" : "scale-[0.92] opacity-25 blur-sm"}`} />
              </li>
            ))}
          </ul>
          {HERO_CARDS.map(({ first, start, spot, tilt }, index) => {
            const product = heroCardProduct(start, active);
            return (
              <div key={first} style={{ "--tilt": tilt, "--i": index } as CSSProperties} className={`anim-float absolute z-10 ${spot}`}>
                <HeroCard key={product.slug} product={product} order={index} />
              </div>
            );
          })}
          <button type="button" aria-label="Previous person" onClick={() => pick(target.current - 1)} className={`${arrow} left-0`}><ChevronLeft className="size-5" aria-hidden /></button>
          <button type="button" aria-label="Next person" onClick={() => pick(target.current + 1)} className={`${arrow} left-12`}><ChevronRight className="size-5" aria-hidden /></button>
          <button type="button" aria-label={playing ? "Pause people" : "Play people"} onClick={() => setPlaying((value) => !value)} className={`${arrow} left-24`}>
            {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
          </button>
          <div className="absolute inset-x-0 bottom-3 z-20 flex justify-center pointer-events-none">
            <div className="glass-chip pointer-events-auto flex items-center gap-1.5 rounded-full px-2.5 py-1.5">
              {PEOPLE.map(({ photo }, index) => (
                <button key={photo} type="button" aria-label={`Show person ${index + 1}`} aria-current={index === active ? "true" : undefined} onClick={() => pick(index)}
                  className={`relative h-2 rounded-full transition-[width,background-color] duration-300 before:absolute before:-inset-2 motion-reduce:transition-none ${index === active ? "w-6 bg-foreground" : "w-2 bg-foreground/40"} ${focus}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PerkStrip({ items, label }: { items: typeof PERKS; label: string }) {
  return (
    <section aria-label={label} className={container}>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 rounded-3xl border border-border bg-card/70 px-4 py-5 md:px-6 lg:grid-cols-4 lg:divide-x lg:divide-border lg:gap-x-0">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex min-w-0 items-center gap-3 lg:justify-center lg:px-4">
            <Icon className="size-7 shrink-0 text-gold" strokeWidth={1.5} aria-hidden />
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-snug text-foreground">{title}</p>
              <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Categories() {
  return (
    <section aria-labelledby="categories-title" className={`${container} mt-14 md:mt-20`}>
      <SectionHead id="categories-title" title="Shop by Categories" action={<Link to="/store" className={viewAll}>View All Categories <ArrowRight className={viewArrow} aria-hidden /></Link>} />
      <ul className="mt-6 grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] lg:auto-rows-[11.5rem] lg:grid-cols-6 lg:gap-4">
        {CATEGORIES.map(({ label, image, link }, index) => (
          <li key={label} className={`min-w-0 ${CATEGORY_SPANS[index] ?? ""}`}>
            <Reveal delay={index * 70} className="h-full">
              <Link {...link} className={`group relative block h-full overflow-hidden rounded-3xl bg-muted ${focus}`}>
                <img src={image} alt="" loading="lazy" decoding="async" width={500} height={375} className="absolute inset-0 size-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110 motion-reduce:transition-none" />
                <span aria-hidden className="absolute inset-0 bg-linear-to-t from-panel/90 via-panel/30 to-transparent" />
                <span className="absolute inset-x-3 bottom-3 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2 text-panel-foreground">
                  <span className="min-w-0">
                    <span className={`block font-semibold leading-tight tracking-tight ${index === 0 ? "text-xl md:text-3xl" : "text-base md:text-lg"}`}>{label}</span>
                    <span className="block text-xs text-panel-foreground/75">Shop Now</span>
                  </span>
                  <span aria-hidden className="glass-chip grid size-9 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"><ArrowRight className="size-4" /></span>
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ArrivalCard({ product }: { product: Product }) {
  const [saved, setSaved] = useState(false);
  const peek = usePeek(product);
  const image = product.cardImage ?? product.images[0];
  const { price, was } = startingPrice(product);
  return (
    <div className={`group relative h-full overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-foreground/25 ${lift}`}>
      <Link to={product.to} onClick={peek} className={`block h-full rounded-3xl ${focus}`}>
        <span className="m-1.5 block aspect-square overflow-hidden rounded-[1.15rem] bg-muted">
          {image && <img src={image.src} alt="" width={image.width} height={image.height} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none" />}
        </span>
        <span className="block px-3.5 pb-3.5 pt-2 pr-12">
          <span className="block truncate text-sm font-medium text-foreground">{product.name}</span>
          <span className="mt-1 flex flex-wrap items-baseline gap-x-2">
            <span className="text-sm font-bold text-foreground">{formatPrice(price)}</span>
            {was !== undefined && <span className="text-xs text-muted-foreground line-through">{formatPrice(was)}</span>}
          </span>
        </span>
        <span aria-hidden className="absolute bottom-3 right-3 grid size-9 place-items-center rounded-full bg-muted text-foreground transition-colors duration-300 group-hover:bg-gold group-hover:text-panel"><ShoppingCart className="size-4" /></span>
      </Link>
      <span className={`pointer-events-none absolute left-3.5 top-3.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${was !== undefined ? "bg-gold text-panel" : "glass-chip"}`}>
        {was !== undefined ? `-${discountPercent(price, was)}%` : "New"}
      </span>
      <button type="button" aria-pressed={saved} aria-label={`Save ${product.name}`} onClick={() => setSaved((value) => !value)} className={`glass-chip absolute right-3.5 top-3.5 grid size-9 place-items-center rounded-full transition-transform hover:scale-110 active:scale-90 motion-reduce:transition-none ${focus}`}>
        <Heart key={String(saved)} className={`size-4 ${saved ? "anim-pop fill-gold text-gold" : ""}`} aria-hidden />
      </button>
    </div>
  );
}

function NewArrivals() {
  const row = useRef<HTMLUListElement>(null);
  const slide = (direction: number) => row.current?.scrollBy({ left: direction * row.current.clientWidth * 0.8, behavior: "smooth" });
  const arrow = `glass-chip absolute top-[38%] z-10 hidden size-11 place-items-center rounded-full transition-transform hover:scale-110 active:scale-90 motion-reduce:transition-none lg:grid ${focus}`;
  return (
    <section aria-labelledby="arrivals-title" className={`${container} mt-14 md:mt-20`}>
      <SectionHead id="arrivals-title" title="New Arrivals" action={<Link to="/store" className={viewAll}>View All New Arrivals <ArrowRight className={viewArrow} aria-hidden /></Link>} />
      <Reveal className="relative mt-5">
        <button type="button" aria-label="Earlier products" onClick={() => slide(-1)} className={`${arrow} -left-5`}><ChevronLeft className="size-5" aria-hidden /></button>
        <button type="button" aria-label="More products" onClick={() => slide(1)} className={`${arrow} -right-5`}><ChevronRight className="size-5" aria-hidden /></button>
        <ul ref={row} className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 pt-1 [scrollbar-width:none] md:mx-0 md:px-0">
          {PRODUCTS.map((product) => (
            <li key={product.slug} className="w-[44%] shrink-0 snap-start sm:w-[30%] lg:w-[calc((100%-3rem)/5)]"><ArrivalCard product={product} /></li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

function BestCard({ item }: { item: (typeof BESTSELLERS)[number] }) {
  const product = PRODUCTS.find((entry) => entry.to === item.to);
  const peek = usePeek(product);
  const summary = product?.summary;
  return (
    <Link to={item.to} onClick={peek} className={`group relative grid grid-cols-[40%_minmax(0,1fr)] items-center gap-4 rounded-3xl border border-border bg-card p-2 pr-4 transition-colors hover:border-foreground/25 ${lift} ${focus}`}>
      <span className="aspect-square overflow-hidden rounded-[1.15rem] bg-muted">
        <img src={item.image} alt="" loading="lazy" decoding="async" width={400} height={400} className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none" />
      </span>
      <span className="absolute left-4 top-4 rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold text-panel">Bestseller</span>
      <span className="min-w-0 py-1">
        <span className="block truncate text-base font-semibold text-foreground">{item.name}</span>
        <span className="mt-1 block text-base font-bold text-foreground">{item.price}</span>
        {summary && <span className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{summary}</span>}
        <span className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
          <span className="inline-flex h-9 items-center justify-center rounded-full bg-foreground px-3 text-xs font-semibold text-background transition-colors group-hover:bg-gold group-hover:text-panel">Quick Add</span>
          <span aria-hidden className="grid size-9 place-items-center rounded-full border border-border text-foreground"><ShoppingCart className="size-4" /></span>
        </span>
      </span>
    </Link>
  );
}

function BestSellers() {
  return (
    <section aria-labelledby="best-title" className={`${container} mt-14 md:mt-20`}>
      <SectionHead id="best-title" title="Best Sellers" action={<Link to="/store" className={viewAll}>View All Best Sellers <ArrowRight className={viewArrow} aria-hidden /></Link>} />
      <ul className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {BESTSELLERS.slice(0, 3).map((item, index) => {
          return (
            <li key={item.sku} className="min-w-0">
              <Reveal delay={index * 90}>
                <BestCard item={item} />
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Banners() {
  const clock = useMidnightCountdown();
  const sale = PRODUCTS.find((product) => startingPrice(product).was !== undefined);
  const saleImage = sale?.cardImage ?? sale?.images[0];
  return (
    <section className={`${container} mt-14 grid gap-4 md:mt-20 lg:grid-cols-2`}>
      <Reveal>
        <Link to="/promotions" className={`sale-banner group relative grid min-h-56 grid-cols-[minmax(0,1fr)_38%] items-center gap-3 overflow-hidden rounded-3xl p-6 md:p-8 ${focus}`}>
          <span className="min-w-0">
            <span className="block text-sm font-semibold">Flash Sale</span>
            <span className="mt-1 block text-3xl font-bold tracking-[-0.03em] md:text-4xl xl:text-5xl">Up To 40% Off</span>
            <span role="timer" aria-label="Time left today" className="mt-4 flex gap-2">
              {(["Hours", "Mins", "Secs"] as const).map((unit, index) => (
                <span key={unit} className="grid min-w-14 place-items-center rounded-2xl bg-panel/15 px-2 py-1.5">
                  <span className="font-mono text-xl font-bold tabular-nums">{clock[index]}</span>
                  <span className="text-[10px] font-medium uppercase tracking-wide">{unit}</span>
                </span>
              ))}
            </span>
            <span className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-panel px-5 text-sm font-semibold text-panel-foreground">Shop Sale Now <ArrowRight className={viewArrow} aria-hidden /></span>
          </span>
          {saleImage && <img src={saleImage.src} alt="" width={saleImage.width} height={saleImage.height} loading="lazy" decoding="async" className="anim-float aspect-square w-full rounded-3xl object-cover shadow-float" style={{ "--tilt": "-6deg" } as CSSProperties} />}
        </Link>
      </Reveal>
      <Reveal delay={120}>
        <Link to="/store" className={`group relative flex min-h-56 items-center overflow-hidden rounded-3xl bg-panel p-6 md:p-8 ${focus}`}>
          <img src="/site-assets/1baf19bb36d19250.jpg" alt="" loading="lazy" decoding="async" width={3983} height={2240} className="anim-kenburns absolute inset-0 size-full object-cover" />
          <span aria-hidden className="absolute inset-0 bg-linear-to-r from-panel via-panel/80 to-transparent" />
          <span className="relative block max-w-[70%] text-panel-foreground">
            <span className="block text-sm font-semibold text-gold">New Collection</span>
            <span className="mt-1 block text-3xl font-bold tracking-[-0.03em] md:text-4xl xl:text-5xl">Kaeden Bc Frames</span>
            <span className="mt-2 block text-sm leading-relaxed text-panel-foreground/80">With both blue light and photochromic protection</span>
            <span className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-panel-foreground px-5 text-sm font-semibold text-panel">Shop Collection <ArrowRight className={viewArrow} aria-hidden /></span>
          </span>
        </Link>
      </Reveal>
    </section>
  );
}

function Index() {
  return (
    <PeekProvider>
    <main className="site-shell bg-background pb-16 text-foreground md:pb-24">
      <Hero />
      <div className="mt-6 md:mt-8"><PerkStrip items={PERKS} label="Why shop with us" /></div>
      <Categories />
      <NewArrivals />
      <BestSellers />
      <Banners />
      <Reveal className="mt-6 md:mt-8"><PerkStrip items={PROMISES} label="Our promise" /></Reveal>
    </main>
    </PeekProvider>
  );
}
