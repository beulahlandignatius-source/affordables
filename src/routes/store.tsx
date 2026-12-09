import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link, createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Flame, Glasses, Headphones, LayoutGrid, LifeBuoy, PackageSearch, RotateCcw, ScanFace, ScanSearch, Search, ShieldCheck, SlidersHorizontal, MessageCircleHeart, Tag, Timer, Truck, X } from "lucide-react";
import { z } from "zod";
import shopCrew from "@/assets/home/day-friends.webp.asset.json";
import shopAmber from "@/assets/home/shop-man-amber.webp.asset.json";
import shopCoat from "@/assets/home/shop-man-coat.webp.asset.json";
import shopMono from "@/assets/home/shop-man-mono.webp.asset.json";
import shopReach from "@/assets/home/shop-man-reach.webp.asset.json";
import shopRings from "@/assets/home/shop-man-rings.webp.asset.json";
import { PhotoSlider, type SlidePhoto } from "@/components/site/photo-slider";
import { ProductCard } from "@/components/site/product-card";
import { PeekProvider } from "@/components/site/product-peek";
import { ShopperStrip } from "@/components/site/shopper";
import { ShowcaseSlider } from "@/components/site/showcase-slider";
import { HOT_SELLING, PRICE_BANDS, PRODUCTS, SORT_CHOICES, STORE_GROUPS, discountPercent, formatPrice, getProduct, shopFacets, startingPrice, storeItems } from "@/lib/catalog";

/** The shop banner's photos; they can be swiped and move on by themselves. */
const BANNER_PHOTOS: SlidePhoto[] = [
  { src: shopCrew.url, alt: "Three friends in bold sunglasses", width: 896, height: 1120, at: "50% 18%" },
  { src: shopCoat.url, alt: "Man in a black coat wearing black sunglasses", width: 736, height: 920, at: "50% 22%" },
  { src: shopReach.url, alt: "Man holding a pair of clear frames out towards the camera", width: 736, height: 981, at: "45% 22%" },
  { src: shopAmber.url, alt: "Man in a black T-shirt wearing black frames with amber lenses", width: 461, height: 691, at: "50% 26%" },
  { src: shopRings.url, alt: "Man with curly hair wearing silver wraparound sunglasses", width: 715, height: 749, at: "50% 32%" },
  { src: shopMono.url, alt: "Man in a dark jacket wearing black sunglasses", width: 736, height: 1318, at: "50% 30%" },
];

const TITLE = "Shop Eyewear — Affordables";
const DESCRIPTION = "Shop frames, lenses and eyewear accessories from AffordablesGH.";

const DEFAULTS = { q: "", sort: "default", group: "all", list: "products", price: "all", f: [] as string[] };

const storeSearch = z.object({
  q: z.string().default(DEFAULTS.q).catch(DEFAULTS.q),
  sort: z.string().default(DEFAULTS.sort).catch(DEFAULTS.sort),
  group: z.string().default(DEFAULTS.group).catch(DEFAULTS.group),
  list: z.string().default(DEFAULTS.list).catch(DEFAULTS.list),
  price: z.string().default(DEFAULTS.price).catch(DEFAULTS.price),
  f: z.string().array().default(DEFAULTS.f).catch(DEFAULTS.f),
});

export const Route = createFileRoute("/store")({
  validateSearch: storeSearch,
  search: { middlewares: [stripSearchParams(DEFAULTS)] },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  staticData: { importedDocument: { html: { className: "dark", lang: "en", style: { colorScheme: "dark" } as CSSProperties } } },
  component: Store,
});

const PROMISES = [
  { icon: Truck, title: "Delivery nationwide", text: "Priced by your location" },
  { icon: RotateCcw, title: "Free returns", text: "30-day money-back guarantee" },
  { icon: ShieldCheck, title: "Quality guaranteed", text: "Premium materials, checked" },
  { icon: Headphones, title: "Best customer service", text: "Here to help 24/7" },
];

/** The three promises under the banner headline. */
const BANNER_PERKS = [
  { icon: Glasses, title: "Trendy designs" },
  { icon: Truck, title: "Delivery nationwide" },
  { icon: RotateCcw, title: "30-day returns" },
];

const POPULAR = ["Sunglasses", "Blue Light", "Aspen", "Frames"];

const SERVICES = [
  { icon: Tag, label: "Hot Deals", to: "/promotions" },
  { icon: ScanFace, label: "Virtual Try-On", to: "/virtual-try-on" },
  { icon: MessageCircleHeart, label: "Customer Reviews", to: "/reviews" },
  { icon: LifeBuoy, label: "Support & Help", to: "/help" },
  { icon: PackageSearch, label: "Track Order", to: "/order-tracking" },
  { icon: ScanSearch, label: "Find by Code", to: "/sku-lookup" },
] as const;

/** Time left until midnight, as a ticking clock for the deals panel. */
function Countdown() {
  const [left, setLeft] = useState<number>();
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      setLeft(Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000)));
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);
  const parts = left === undefined ? ["--", "--", "--"] : [Math.floor(left / 3600), Math.floor((left % 3600) / 60), left % 60].map((value) => String(value).padStart(2, "0"));
  return (
    <p className="shrink-0 text-right">
      <span className="block text-[11px] text-foreground/70">Ends in</span>
      <span role="timer" aria-label="Time left today" className="mt-1 flex items-center gap-1 font-mono text-sm font-bold tabular-nums">
        {parts.map((part, index) => (
          <span key={index} className="flex items-center gap-1">
            {index > 0 && <span className="text-gold">:</span>}
            <span className="grid h-8 min-w-8 place-items-center rounded-lg bg-panel px-1 text-panel-foreground">{part}</span>
          </span>
        ))}
      </span>
    </p>
  );
}

const bubble = "group flex w-[4.75rem] flex-col items-center gap-2 rounded-2xl py-1 text-center md:w-24";
const bubbleDisc = "grid size-16 place-items-center overflow-hidden rounded-full border-2 bg-card transition-[transform,border-color] duration-300 group-hover:-translate-y-1 group-hover:scale-105 motion-reduce:transition-none md:size-[4.5rem]";
const container = "mx-auto w-full max-w-7xl min-[1700px]:max-w-[90rem] px-4 md:px-8";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function Store() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const update = (patch: Partial<typeof DEFAULTS>) => void navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false });
  const showAll = () => update(DEFAULTS);
  const showProducts = () => document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });

  const items = storeItems({ q: search.q, sort: search.sort, group: search.group, list: search.list, filters: search.f, price: search.price });
  const featured = getProduct("test-product-featured");
  const featuredImage = featured.images[0];
  const hot = HOT_SELLING.map((slug) => getProduct(slug));
  const sale = PRODUCTS.find((product) => startingPrice(product).was !== undefined);
  const saleImage = sale?.cardImage ?? sale?.images[0];
  const salePrice = sale ? startingPrice(sale) : { price: 0 };
  const collections = STORE_GROUPS.map((id) => {
    const members = PRODUCTS.filter((product) => product.group === id);
    return {
      group: { id, label: id, count: members.length },
      image: members.find((product) => product.cardImage)?.cardImage,
      from: Math.min(...members.map((product) => startingPrice(product).price)),
    };
  });
  const [panel, setPanel] = useState(false);
  const facets = shopFacets();
  const narrowed = search.f.length + (search.price !== "all" ? 1 : 0) + (search.sort !== "default" ? 1 : 0);
  const toggle = (entry: string) => update({ f: search.f.includes(entry) ? search.f.filter((item) => item !== entry) : [...search.f, entry] });
  const active = search.f.length + (search.price !== "all" ? 1 : 0) + (search.q ? 1 : 0) + (search.group !== "all" ? 1 : 0) + (search.sort !== "default" ? 1 : 0) + (search.list !== "products" ? 1 : 0);
  const groups = [{ id: "all", label: "All Products", count: PRODUCTS.length }, ...STORE_GROUPS.map((group) => ({ id: group, label: group, count: PRODUCTS.filter((product) => product.group === group).length }))];
  const heading = search.q ? `Results for “${search.q}”` : search.group !== "all" ? search.group : "Recommended for You";

  return (
    <PeekProvider scope="shop-front">
    <main className="site-shell shop-front bg-background pb-24 pt-20 text-foreground lg:pt-32">
      {/* Moving promise strip */}
      <section aria-label="Why shop with us" className="overflow-hidden border-y border-border bg-card/70">
        <div className="anim-marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 items-center gap-10 py-2.5 pr-10">
              {[...PROMISES, ...PROMISES].map(({ icon: Icon, title, text }, index) => (
                <li key={`${title}-${index}`} aria-hidden={index >= PROMISES.length ? true : undefined} className="flex shrink-0 items-center gap-2 text-xs">
                  <Icon className="size-4 text-tint" aria-hidden />
                  <span className="font-semibold">{title}</span>
                  <span className="text-muted-foreground">{text}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* Top banner: group photo on one side, bold two-line headline and perks on the other. */}
      <section aria-labelledby="shop-title" className={`${container} mt-6 md:mt-8`}>
        <div className="grid overflow-hidden rounded-[2rem] border border-border bg-card md:grid-cols-[minmax(0,11fr)_minmax(0,9fr)]">
          <div className="relative aspect-[4/3] overflow-hidden bg-muted md:aspect-auto md:min-h-[24rem]">
            <PhotoSlider label="People wearing our eyewear" photos={BANNER_PHOTOS} />
          </div>
          <div className="flex min-w-0 flex-col justify-center p-6 md:p-10">
            <h1 id="shop-title" className="text-[2.6rem] font-black uppercase leading-[0.92] tracking-[-0.045em] sm:text-6xl lg:text-[3.3rem] xl:text-[4.25rem]">
              <span className="anim-rise block">Frames for</span>
              <span style={{ "--i": 1 } as CSSProperties} className="anim-rise block text-tint">bolder days</span>
            </h1>
            <p style={{ "--i": 2 } as CSSProperties} className="anim-rise mt-4 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">Discover your perfect style from our curated collection of premium eyewear.</p>
            <button type="button" onClick={showProducts} style={{ "--i": 3 } as CSSProperties} className={`anim-rise group mt-6 inline-flex h-13 w-fit items-center gap-4 rounded-full bg-foreground py-1.5 pl-6 pr-1.5 text-sm font-semibold text-background transition-[scale] active:scale-[0.97] ${focus}`}>
              Shop Now
              <span aria-hidden className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none"><ArrowUpRight className="size-4" /></span>
            </button>
            <ul style={{ "--i": 4 } as CSSProperties} className="anim-rise mt-7 grid grid-cols-[repeat(3,minmax(0,1fr))] divide-x divide-border border-t border-border pt-5">
              {BANNER_PERKS.map(({ icon: Icon, title }) => (
                <li key={title} className="flex min-w-0 flex-col items-center gap-1.5 px-2 text-center text-[11px] font-semibold leading-tight sm:text-xs sm:max-md:flex-row sm:max-md:justify-center sm:max-md:gap-2.5 sm:max-md:text-left xl:flex-row xl:justify-center xl:gap-2.5 xl:text-left">
                  <Icon className="size-5 shrink-0 text-tint" aria-hidden />{title}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The shopper's own things: order in progress, saved frames, cart, recently viewed */}
      <div className={`${container} mt-6 empty:hidden md:mt-8`}><ShopperStrip /></div>

      {/* Search beside the moving product cards */}
      <section className={`${container} mt-6 md:mt-8`}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-10">
          <div className="flex min-w-0 flex-col justify-center py-2 lg:py-4">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-tint">Premium Eyewear</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">Find your pair</h2>
              <form
                role="search"
                onSubmit={(event) => { event.preventDefault(); showProducts(); }}
                className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-1 rounded-full border border-border bg-card p-1.5 transition-colors focus-within:border-tint/70"
              >
                <label className="relative block min-w-0">
                  <span className="sr-only">Search products</span>
                  <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
                  <input
                    type="search"
                    value={search.q}
                    onChange={(event) => update({ q: event.target.value })}
                    placeholder="Search products..."
                    className="h-12 w-full rounded-full bg-transparent pl-12 pr-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-hidden"
                  />
                </label>
                <button type="submit" className={`inline-flex h-12 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-[background-color,scale] hover:bg-brand-bright active:scale-[0.97] md:px-7 ${focus}`}>
                  Search
                </button>
              </form>
              <div className="-mx-4 mt-4 flex items-center gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0">
                <span className="shrink-0 text-xs font-medium text-muted-foreground">Popular:</span>
                {POPULAR.map((word) => (
                  <button
                    key={word}
                    type="button"
                    onClick={() => { update({ q: word }); showProducts(); }}
                    className={`inline-flex h-8 shrink-0 items-center rounded-full border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:border-tint/60 ${focus}`}
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <ShowcaseSlider products={hot} />
        </div>
      </section>

      {/* Round shortcuts */}
      <nav aria-label="Categories" className={`${container} mt-5`}>
        <ul className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-1 md:mx-0 md:justify-between md:gap-2 md:px-0">
          {groups.map((group, index) => {
            const on = search.group === group.id;
            const image = PRODUCTS.find((product) => product.group === group.id)?.cardImage;
            return (
              <li key={group.id} style={{ "--i": index } as CSSProperties} className="anim-rise shrink-0">
                <button type="button" aria-pressed={on} onClick={() => { update({ group: group.id }); showProducts(); }} className={`${bubble} ${focus}`}>
                  <span className={`${bubbleDisc} ${on ? "border-brand-bright" : "border-border"}`}>
                    {image ? <img src={image.src} alt="" width={image.width} height={image.height} decoding="async" className="size-full object-cover" /> : <LayoutGrid className="size-6 text-tint" aria-hidden />}
                  </span>
                  <span className="text-xs font-medium leading-tight">{group.label}</span>
                </button>
              </li>
            );
          })}
          {SERVICES.map(({ icon: Icon, label, to }, index) => (
            <li key={to} style={{ "--i": groups.length + index } as CSSProperties} className="anim-rise shrink-0">
              <Link to={to} className={`${bubble} ${focus}`}>
                <span className={`${bubbleDisc} border-border`}><Icon className="size-6 text-tint" aria-hidden /></span>
                <span className="text-xs font-medium leading-tight">{label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Featured product and deals */}
      <section className={`${container} mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_23rem]`}>
        <div className="group/feature grid grid-cols-[minmax(0,1fr)_8rem] items-center gap-4 rounded-3xl border border-border bg-card p-5 sm:grid-cols-[minmax(0,1fr)_14rem] md:p-7 xl:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary-foreground">Featured Product</p>
            <h2 className="mt-3 text-xl font-semibold tracking-tight md:text-3xl">{featured.name}</h2>
            <p className="mt-1 text-sm text-tint">Color: Black</p>
            <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{featured.summary}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="text-2xl font-bold tracking-tight md:text-3xl">{formatPrice(featured.variants[0]?.price ?? 0)}</span>
              <Link to={featured.to} className={`inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand-bright ${focus}`}>
                Shop Now <ArrowRight className="size-4 transition-transform group-hover/feature:translate-x-1 motion-reduce:transition-none" aria-hidden />
              </Link>
            </div>
          </div>
          {featuredImage && (
            <div className="aspect-square overflow-hidden rounded-2xl bg-muted">
              <img src={featuredImage.src} alt={`${featured.name} (color: Black)`} width={featuredImage.width} height={featuredImage.height} fetchPriority="high" decoding="async" className="size-full object-cover transition-transform duration-700 ease-out group-hover/feature:scale-105 motion-reduce:transition-none" />
            </div>
          )}
        </div>

        <div className="relative flex flex-col gap-4 overflow-hidden rounded-3xl border border-gold/40 bg-gold/10 p-5">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold"><Timer className="size-4" aria-hidden /> Limited time</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">Hot Deals</h2>
              <p className="mt-1 text-sm text-foreground/80">Save up to 40% on selected items</p>
            </div>
            <Countdown />
          </div>
          {sale && saleImage && (
            <Link to={sale.to} className={`group grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-3 rounded-2xl bg-background/60 p-2 transition-colors hover:bg-background ${focus}`}>
              <span className="aspect-square overflow-hidden rounded-xl bg-muted"><img src={saleImage.src} alt="" width={saleImage.width} height={saleImage.height} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" /></span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium">{sale.name}</span>
                <span className="mt-1 flex flex-wrap items-baseline gap-x-2">
                  <span className="text-lg font-bold tracking-tight text-gold">{formatPrice(salePrice.price)}</span>
                  {salePrice.was !== undefined && <span className="text-xs text-muted-foreground line-through">{formatPrice(salePrice.was)}</span>}
                  {salePrice.was !== undefined && <span className="rounded-md bg-gold px-1.5 py-0.5 text-[11px] font-bold text-panel">-{discountPercent(salePrice.price, salePrice.was)}%</span>}
                </span>
              </span>
            </Link>
          )}
          <Link to="/promotions" className={`mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gold px-4 text-sm font-semibold text-panel transition-transform hover:-translate-y-0.5 motion-reduce:transition-none ${focus}`}>
            View All Deals <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>

      {/* Shop by collection */}
      <section aria-labelledby="collections-title" className={`${container} mt-8`}>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
          <h2 id="collections-title" className="text-xl font-semibold tracking-tight md:text-2xl">Shop by Collection</h2>
          <button type="button" onClick={() => { update({ group: "all" }); showProducts(); }} className={`inline-flex h-10 items-center gap-1 rounded-full px-2 text-sm font-medium text-tint hover:underline ${focus}`}>See all <ArrowRight className="size-4" aria-hidden /></button>
        </div>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {collections.map(({ group, image, from }, index) => (
            <li key={group.id} style={{ "--i": index } as CSSProperties} className="anim-rise">
              <button type="button" onClick={() => { update({ group: group.id }); showProducts(); }} className={`group relative block aspect-[16/9] w-full overflow-hidden rounded-3xl border border-border bg-muted text-left sm:aspect-[4/5] lg:aspect-[4/3] ${focus}`}>
                {image && <img src={image.src} alt="" width={image.width} height={image.height} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none" />}
                <span aria-hidden className="absolute inset-0 bg-linear-to-t from-panel via-panel/40 to-transparent" />
                <span className="absolute inset-x-4 bottom-4 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 text-panel-foreground">
                  <span className="min-w-0">
                    <span className="block truncate text-lg font-semibold tracking-tight md:text-xl">{group.label}</span>
                    <span className="mt-0.5 block text-xs text-panel-foreground/75">{group.count} {group.count === 1 ? "item" : "items"} · from {formatPrice(from)}</span>
                  </span>
                  <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"><ArrowRight className="size-4" /></span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Hot selling */}
      <section aria-labelledby="hot-title" className={`${container} mt-4`}>
        <div className="rounded-3xl border border-border bg-card p-4 md:p-6">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 id="hot-title" className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight md:text-xl"><Flame className="size-5 text-gold" aria-hidden /> Hot Selling</h2>
            <p className="text-sm text-muted-foreground">Our highest-rated frames loved by customers</p>
          </div>
          <ol className="-mx-4 mt-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 pt-1 md:mx-0 md:px-0 lg:grid lg:grid-cols-6 lg:overflow-visible">
            {hot.map((product, index) => {
              const image = product.cardImage ?? product.images[0];
              const { price, was } = startingPrice(product);
              return (
                <li key={product.slug} style={{ "--i": index } as CSSProperties} className="anim-rise w-36 shrink-0 snap-start transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none lg:w-auto">
                  <Link to={product.to} className={`group block rounded-2xl ${focus}`}>
                    <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
                      {image && <img src={image.src} alt={product.name} width={image.width} height={image.height} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none" />}
                      <span className={`absolute left-0 top-0 rounded-br-xl px-2 py-1 text-[11px] font-bold ${index < 3 ? "bg-gold text-panel" : "bg-panel/85 text-panel-foreground"}`}>TOP {index + 1}</span>
                    </div>
                    <p className="mt-2 truncate text-sm font-medium group-hover:text-tint">{product.name}</p>
                    <p className="mt-0.5 flex items-baseline gap-1.5">
                      <span className="text-base font-bold tracking-tight">{formatPrice(price)}</span>
                      {was !== undefined && <span className="text-xs text-muted-foreground line-through">{formatPrice(was)}</span>}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Try-on and reviews */}
      <section className={`${container} mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]`}>
        <Link to="/virtual-try-on" className={`group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 overflow-hidden rounded-3xl border border-border bg-card p-5 transition-colors hover:border-tint/50 md:p-7 ${focus}`}>
          <span className="min-w-0">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-tint">Virtual Try-On</span>
            <span className="mt-2 block text-2xl font-semibold tracking-tight md:text-3xl">See frames on your face</span>
            <span className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition-transform group-hover:-translate-y-0.5 motion-reduce:transition-none">Try it now <ArrowRight className="size-4" aria-hidden /></span>
          </span>
          <span aria-hidden className="anim-float grid size-20 shrink-0 place-items-center rounded-full border border-border bg-muted text-tint md:size-28"><ScanFace className="size-10 md:size-14" strokeWidth={1.25} /></span>
        </Link>
        <Link to="/reviews" className={`group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-3xl border border-border bg-card p-5 transition-colors hover:border-tint/50 md:p-7 ${focus}`}>
          <span className="min-w-0">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">From our shoppers</span>
            <span className="mt-3 block text-2xl font-semibold tracking-tight">Customer Reviews</span>
            <span className="mt-1 block text-sm text-muted-foreground">Our highest-rated frames loved by customers</span>
          </span>
          <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full border border-border transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"><ArrowRight className="size-4" /></span>
        </Link>
      </section>

      {/* All products */}
      <section id="products" aria-labelledby="products-title" className={`${container} mt-8 scroll-mt-24 lg:scroll-mt-32`}>
        <div className="grid min-h-10 grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <h2 id="products-title" className="truncate text-2xl font-semibold tracking-[-0.03em] md:text-[2rem] md:leading-tight">{heading}</h2>
          <div className="flex items-center gap-2">
            {active > 0 && (
              <button type="button" onClick={showAll} className={`inline-flex h-10 items-center gap-1 rounded-full border border-border bg-card px-3.5 text-sm font-medium transition-colors hover:border-tint/60 ${focus}`}>
                <X className="size-4" aria-hidden /> Show all
              </button>
            )}
            <button type="button" onClick={() => setPanel(true)} className={`inline-flex h-10 items-center gap-2 rounded-full border px-3.5 text-sm font-semibold transition-colors ${narrowed > 0 ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-tint/60"} active:scale-[0.97] ${focus}`}>
              <SlidersHorizontal className="size-4" aria-hidden /> Filter
              {narrowed > 0 && <span className="grid size-5 place-items-center rounded-full bg-primary-foreground text-[11px] font-bold tabular-nums text-primary">{narrowed}</span>}
            </button>
          </div>
        </div>

        {items.length > 0 ? (
          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
            {items.map((item, index) => (
              <div key={item.key} style={{ "--i": Math.min(index, 9) } as CSSProperties} className="anim-rise flex min-w-0 rounded-3xl transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-float motion-reduce:transition-none">
                <ProductCard item={item} market />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-2xl border border-dashed border-border p-10 text-center">
            <p className="text-base font-semibold">No products found</p>
            <p className="mt-1 text-sm text-muted-foreground">Try a different search or fewer filters.</p>
            <button type="button" onClick={showAll} className={`mt-5 inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground ${focus}`}>Show all products</button>
          </div>
        )}
      </section>
    </main>
    <Dialog.Root open={panel} onOpenChange={setPanel}>
      <Dialog.Portal>
        <Dialog.Overlay className="site-shell shop-front peek-fade glass-veil fixed inset-0 z-[72]" />
        <Dialog.Content aria-describedby={undefined} className="site-shell shop-front cart-slide fixed inset-y-0 right-0 z-[73] glass-sheet flex w-full max-w-sm flex-col border-l border-border text-foreground outline-hidden">
          <header className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
            <Dialog.Title className="flex items-center gap-2.5 text-lg font-semibold tracking-tight"><SlidersHorizontal className="size-5 text-tint" aria-hidden /> Filter and sort</Dialog.Title>
            <Dialog.Close aria-label="Close filters" className={`grid size-10 place-items-center rounded-full bg-muted text-foreground transition-colors hover:bg-accent ${focus}`}><X className="size-5" aria-hidden /></Dialog.Close>
          </header>
          <div className="grid flex-1 content-start gap-7 overflow-y-auto px-5 py-6">
            <FilterGroup title="Sort by">
              {SORT_CHOICES.map((choice) => <FilterChip key={choice.id} on={search.sort === choice.id} onClick={() => update({ sort: choice.id })}>{choice.label}</FilterChip>)}
            </FilterGroup>
            <FilterGroup title="Price">
              {PRICE_BANDS.map((band) => <FilterChip key={band.id} on={search.price === band.id} onClick={() => update({ price: search.price === band.id ? "all" : band.id })}>{band.label}</FilterChip>)}
            </FilterGroup>
            {facets.map((facet) => (
              <FilterGroup key={facet.label} title={facet.label}>
                {facet.values.map((value) => {
                  const entry = `${facet.label}:${value}`;
                  return <FilterChip key={value} on={search.f.includes(entry)} onClick={() => toggle(entry)}>{value}</FilterChip>;
                })}
              </FilterGroup>
            ))}
          </div>
          <footer className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 border-t border-border px-5 py-4">
            <button type="button" disabled={narrowed === 0} onClick={() => update({ f: [], price: "all", sort: "default" })} className={`h-12 rounded-full border border-border px-5 text-sm font-semibold transition-colors hover:bg-muted disabled:opacity-50 ${focus}`}>Clear all</button>
            <button type="button" onClick={() => { setPanel(false); showProducts(); }} className={`h-12 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground ${focus}`}>{items.length === 0 ? "No products match" : `Show ${items.length} ${items.length === 1 ? "product" : "products"}`}</button>
          </footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
    </PeekProvider>
  );
}

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-label={title}>
      <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{title}</h3>
      <div className="mt-3 flex flex-wrap gap-2">{children}</div>
    </section>
  );
}

function FilterChip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={`inline-flex h-10 items-center rounded-full border px-4 text-sm font-medium transition-colors ${on ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:bg-muted hover:text-foreground"} ${focus}`}>
      {children}
    </button>
  );
}
