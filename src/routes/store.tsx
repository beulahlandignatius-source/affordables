import { useEffect, useState, type CSSProperties } from "react";
import { Link, createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Flame, Headphones, LayoutGrid, LifeBuoy, PackageSearch, RotateCcw, ScanFace, Search, ShieldCheck, SlidersHorizontal, Sparkles, Star, Tag, Truck, X, Zap } from "lucide-react";
import { z } from "zod";
import { ProductCard } from "@/components/site/product-card";
import { HOT_SELLING, PRODUCTS, STORE_GROUPS, discountPercent, formatPrice, getProduct, startingPrice, storeFilterGroups, storeItems } from "@/lib/catalog";

const TITLE = "Shop Eyewear — Affordables";
const DESCRIPTION = "Shop frames, lenses and eyewear accessories from AffordablesGH.";

const DEFAULTS = { q: "", sort: "default", group: "all", list: "products", f: [] as string[] };

const storeSearch = z.object({
  q: z.string().default(DEFAULTS.q).catch(DEFAULTS.q),
  sort: z.string().default(DEFAULTS.sort).catch(DEFAULTS.sort),
  group: z.string().default(DEFAULTS.group).catch(DEFAULTS.group),
  list: z.string().default(DEFAULTS.list).catch(DEFAULTS.list),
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

const SORTS = [
  ["default", "Default"],
  ["price-asc", "Price: Low to High"],
  ["price-desc", "Price: High to Low"],
  ["name-asc", "Name: A to Z"],
  ["name-desc", "Name: Z to A"],
] as const;

const PROMISES = [
  { icon: Truck, title: "Delivery nationwide", text: "Priced by your location" },
  { icon: RotateCcw, title: "Free returns", text: "30-day money-back guarantee" },
  { icon: ShieldCheck, title: "Quality guaranteed", text: "Premium materials, checked" },
  { icon: Headphones, title: "Best customer service", text: "Here to help 24/7" },
];

const POPULAR = ["Sunglasses", "Blue Light", "Aspen", "Frames"];
/** Filter rows shown before "More filters" is opened. */
const MAIN_FILTERS = ["Categories", "Color", "Frame Shape", "Material"];

const SERVICES = [
  { icon: Tag, label: "Hot Deals", to: "/promotions" },
  { icon: ScanFace, label: "Virtual Try-On", to: "/virtual-try-on" },
  { icon: Star, label: "Customer Reviews", to: "/reviews" },
  { icon: LifeBuoy, label: "Support & Help", to: "/help" },
  { icon: PackageSearch, label: "Track Order", to: "/order-tracking" },
] as const;

/** Where the three floating photos sit in the welcome banner. */
const SHOWCASE_SPOTS = [
  { style: "left-10 top-6 z-10 size-52", tilt: "-4deg" },
  { style: "right-0 top-0 size-32", tilt: "7deg" },
  { style: "bottom-0 right-6 size-36", tilt: "-8deg" },
];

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
const bubbleDisc = "grid size-16 place-items-center overflow-hidden rounded-full border-2 bg-card transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105 motion-reduce:transition-none md:size-[4.5rem]";
const container = "mx-auto w-full max-w-7xl px-4 md:px-8";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const chip = `inline-flex h-9 shrink-0 items-center rounded-full border px-3.5 text-sm transition-colors ${focus}`;
const chipOn = "border-primary bg-primary font-semibold text-primary-foreground";
const chipOff = "border-border bg-background text-foreground/90 hover:border-tint/60";

function Store() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const update = (patch: Partial<typeof DEFAULTS>) => void navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false });
  const toggleFilter = (key: string) => update({ f: search.f.includes(key) ? search.f.filter((entry) => entry !== key) : [...search.f, key] });
  const showProducts = () => document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });

  const items = storeItems({ q: search.q, sort: search.sort, group: search.group, list: search.list, filters: search.f });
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
  const showcase = [featured, ...hot.filter((product) => product.slug !== featured.slug)]
    .flatMap((product) => (product.cardImage ? [product.cardImage] : []))
    .slice(0, 3)
    .map((image, index) => ({ image, ...SHOWCASE_SPOTS[index]! }));
  const active = search.f.length + (search.q ? 1 : 0) + (search.group !== "all" ? 1 : 0);
  const groups = [{ id: "all", label: "All Products", count: PRODUCTS.length }, ...STORE_GROUPS.map((group) => ({ id: group, label: group, count: PRODUCTS.filter((product) => product.group === group).length }))];
  const unit = search.list === "variants" ? "variants" : "items";
  const filterGroups = storeFilterGroups();
  const shownFilters = filterGroups.filter((group) => moreOpen || MAIN_FILTERS.includes(group.label) || search.f.some((key) => key.startsWith(`${group.label}:`)));
  const sort = SORTS.some(([id]) => id === search.sort) ? search.sort : "default";
  const list = search.list === "variants" ? "variants" : "products";

  return (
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

      {/* Welcome and search */}
      <section className={`${container} mt-4`}>
        <div className="shop-banner relative overflow-hidden rounded-3xl p-5 md:p-8">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center">
            <div className="anim-rise min-w-0">
              <p className="inline-flex items-center gap-2 rounded-full bg-brand-foreground/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-foreground"><Sparkles className="size-3.5" aria-hidden /> Premium Eyewear</p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">Welcome to Our Shop</h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-brand-foreground/80 md:text-base">Discover your perfect style from our curated collection of premium eyewear</p>
              <form
                role="search"
                onSubmit={(event) => { event.preventDefault(); showProducts(); }}
                className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-1 rounded-full bg-foreground p-1.5 shadow-float"
              >
                <label className="relative block min-w-0">
                  <span className="sr-only">Search products</span>
                  <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-background/60" aria-hidden />
                  <input
                    type="search"
                    value={search.q}
                    onChange={(event) => update({ q: event.target.value })}
                    placeholder="Search products..."
                    className="h-12 w-full rounded-full bg-transparent pl-12 pr-3 text-base text-background placeholder:text-background/55 focus-visible:outline-hidden"
                  />
                </label>
                <button type="submit" className={`inline-flex h-12 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand-bright md:px-8 ${focus}`}>
                  Search
                </button>
              </form>
              <div className="-mx-5 mt-4 flex items-center gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
                <span className="shrink-0 text-xs font-medium text-brand-foreground/75">Popular:</span>
                {POPULAR.map((word) => (
                  <button
                    key={word}
                    type="button"
                    onClick={() => { update({ q: word }); showProducts(); }}
                    className={`inline-flex h-8 shrink-0 items-center rounded-full border border-brand-foreground/25 bg-brand-foreground/10 px-3 text-xs font-medium text-brand-foreground transition-colors hover:bg-brand-foreground/20 ${focus}`}
                  >
                    {word}
                  </button>
                ))}
              </div>
              <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                {[["14+", "Products"], ["3+", "Categories"], ["1", "On Sale"]].map(([value, label]) => (
                  <div key={label} className="flex items-baseline gap-2">
                    <dd className="text-2xl font-bold tracking-tight">{value}</dd>
                    <dt className="text-xs text-brand-foreground/75">{label}</dt>
                  </div>
                ))}
              </dl>
            </div>
            <div aria-hidden className="relative hidden h-80 lg:block">
              {showcase.map(({ image, style, tilt }, index) => (
                <div key={image.src} style={{ "--i": index, "--tilt": tilt } as CSSProperties} className={`anim-float absolute overflow-hidden rounded-3xl border border-brand-foreground/20 bg-muted shadow-float ${style}`}>
                  <img src={image.src} alt="" width={image.width} height={image.height} decoding="async" className="size-full object-cover" />
                </div>
              ))}
            </div>
          </div>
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
          <span aria-hidden className="anim-shine pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-linear-to-r from-transparent via-gold/20 to-transparent" />
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
            <div className="min-w-0">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold"><Zap className="anim-bob size-4 fill-gold" aria-hidden /> Limited time</p>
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
        <Link to="/virtual-try-on" className={`shop-banner group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 overflow-hidden rounded-3xl p-5 md:p-7 ${focus}`}>
          <span aria-hidden className="anim-shine pointer-events-none absolute inset-y-0 left-0 w-1/5 bg-linear-to-r from-transparent via-brand-foreground/15 to-transparent" />
          <span className="min-w-0">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-foreground/75">Virtual Try-On</span>
            <span className="mt-2 block text-2xl font-semibold tracking-tight md:text-3xl">See frames on your face</span>
            <span className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-brand-foreground px-4 text-sm font-semibold text-background transition-transform group-hover:-translate-y-0.5 motion-reduce:transition-none">Try it now <ArrowRight className="size-4" aria-hidden /></span>
          </span>
          <span aria-hidden className="anim-float grid size-20 shrink-0 place-items-center rounded-full border border-brand-foreground/25 bg-brand-foreground/10 md:size-28"><ScanFace className="size-10 md:size-14" /></span>
        </Link>
        <Link to="/reviews" className={`group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-3xl border border-border bg-card p-5 transition-colors hover:border-tint/50 md:p-7 ${focus}`}>
          <span className="min-w-0">
            <span className="flex gap-0.5 text-gold" aria-hidden>{[0, 1, 2, 3, 4].map((star) => <Star key={star} className="size-4 fill-gold" />)}</span>
            <span className="mt-3 block text-2xl font-semibold tracking-tight">Customer Reviews</span>
            <span className="mt-1 block text-sm text-muted-foreground">Our highest-rated frames loved by customers</span>
          </span>
          <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full border border-border transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"><ArrowRight className="size-4" /></span>
        </Link>
      </section>

      {/* All products */}
      <section id="products" aria-labelledby="products-title" className={`${container} mt-8 scroll-mt-24 lg:scroll-mt-32`}>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3">
          <h2 id="products-title" className="text-xl font-semibold tracking-tight md:text-2xl">Recommended for You</h2>
          <p className="text-sm text-muted-foreground" aria-live="polite"><span className="font-semibold text-foreground">{items.length}</span> {unit} found</p>
        </div>

        <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">
          {groups.map((group) => {
            const on = search.group === group.id;
            return (
              <button
                key={group.id}
                type="button"
                aria-pressed={on}
                onClick={() => update({ group: group.id })}
                className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${focus} ${on ? chipOn : "border-border bg-card text-foreground hover:border-tint/60"}`}
              >
                {group.label}
                <span className={`rounded-full px-1.5 py-0.5 text-[11px] ${on ? "bg-primary-foreground/15" : "bg-muted text-muted-foreground"}`}>{group.count}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-expanded={filtersOpen}
          onClick={() => setFiltersOpen((open) => !open)}
          className={`mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium md:hidden ${focus}`}
        >
          <SlidersHorizontal className="size-4" aria-hidden /> {filtersOpen ? "Hide filters" : "Filters"}{search.f.length > 0 && ` (${search.f.length})`}
        </button>

        <div className={`${filtersOpen ? "block" : "hidden"} mt-3 rounded-2xl border border-border bg-card md:block`}>
          <div role="group" aria-label="Filters" className="divide-y divide-border">
            {shownFilters.map((group) => (
              <div key={group.label} className="grid gap-2 px-4 py-3 md:grid-cols-[9rem_minmax(0,1fr)] md:items-start md:gap-4">
                <p className="text-sm font-medium text-muted-foreground md:pt-2">{group.label}</p>
                <div className="-mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
                  {group.values.map((value) => {
                    const key = `${group.label}:${value}`;
                    const on = search.f.includes(key);
                    return (
                      <button key={key} type="button" aria-pressed={on} onClick={() => toggleFilter(key)} className={`${chip} ${on ? chipOn : chipOff}`}>
                        {value}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-border px-4 py-2">
            <button type="button" aria-expanded={moreOpen} onClick={() => setMoreOpen((open) => !open)} className={`inline-flex h-10 items-center gap-1.5 justify-self-start rounded-full px-2 text-sm font-medium text-tint hover:underline ${focus}`}>
              {moreOpen ? "Fewer filters" : "More filters"} <ChevronDown className={`size-4 transition-transform ${moreOpen ? "rotate-180" : ""}`} aria-hidden />
            </button>
            {active > 0 && (
              <button type="button" onClick={() => update({ f: [], q: "", group: "all" })} className={`inline-flex h-10 items-center gap-1 rounded-full px-2 text-sm font-medium text-tint hover:underline ${focus}`}>
                <X className="size-4" aria-hidden /> Clear all
              </button>
            )}
          </div>
        </div>

        <div className="mt-3 grid gap-2 rounded-2xl border border-border bg-card p-2 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div role="group" aria-label="Sort by" className="flex min-w-0 gap-1 overflow-x-auto">
            {SORTS.map(([id, label]) => (
              <button key={id} type="button" aria-pressed={sort === id} onClick={() => update({ sort: id })} className={`inline-flex h-10 shrink-0 items-center rounded-full px-3.5 text-sm transition-colors ${focus} ${sort === id ? "bg-primary font-semibold text-primary-foreground" : "text-foreground/85 hover:bg-muted"}`}>
                {label}
              </button>
            ))}
          </div>
          <div role="group" aria-label="List by" className="grid grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] items-center gap-1 md:flex">
            <span className="px-2 text-xs text-muted-foreground">List by</span>
            {(["products", "variants"] as const).map((id) => (
              <button key={id} type="button" aria-pressed={list === id} onClick={() => update({ list: id })} className={`inline-flex h-10 items-center justify-center rounded-full px-3.5 text-sm capitalize transition-colors ${focus} ${list === id ? "bg-muted font-semibold text-foreground" : "text-foreground/85 hover:bg-muted"}`}>
                {id}
              </button>
            ))}
          </div>
        </div>

        {items.length > 0 ? (
          <>
            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {items.map((item, index) => (
                <div key={item.key} style={{ "--i": Math.min(index, 9) } as CSSProperties} className="anim-rise flex min-w-0 rounded-2xl transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-float motion-reduce:transition-none">
                  <ProductCard item={item} market />
                </div>
              ))}
            </div>
            <p className="mt-8 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 text-sm text-muted-foreground">
              <span className="h-px bg-border" aria-hidden />
              Showing all {items.length} {unit}
              <span className="h-px bg-border" aria-hidden />
            </p>
          </>
        ) : (
          <div className="mt-4 rounded-2xl border border-dashed border-border p-10 text-center">
            <p className="text-base font-semibold">No products found</p>
            <p className="mt-1 text-sm text-muted-foreground">Try a different search or remove some filters.</p>
            <button type="button" onClick={() => update({ f: [], q: "", group: "all" })} className={`mt-5 inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground ${focus}`}>Clear all filters</button>
          </div>
        )}
      </section>
    </main>
  );
}
