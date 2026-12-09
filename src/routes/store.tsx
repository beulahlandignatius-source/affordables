import { useState, type CSSProperties } from "react";
import { Link, createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, ChevronRight, Flame, Glasses, Headphones, LayoutGrid, LifeBuoy, Monitor, PackageSearch, RotateCcw, ScanFace, Search, ShieldCheck, SlidersHorizontal, Star, Sun, Tag, Truck, UserRound, X } from "lucide-react";
import { z } from "zod";
import { ProductCard } from "@/components/site/product-card";
import { HOT_SELLING, PRODUCTS, STORE_GROUPS, formatPrice, getProduct, startingPrice, storeFilterGroups, storeItems } from "@/lib/catalog";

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
const GROUP_ICONS = [Monitor, Sun, Glasses];
/** Filter rows shown before "More filters" is opened. */
const MAIN_FILTERS = ["Categories", "Color", "Frame Shape", "Material"];

const SERVICES = [
  { icon: Tag, label: "Hot Deals", to: "/promotions" },
  { icon: ScanFace, label: "Virtual Try-On", to: "/virtual-try-on" },
  { icon: Star, label: "Customer Reviews", to: "/reviews" },
  { icon: LifeBuoy, label: "Support & Help", to: "/help" },
] as const;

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
  const active = search.f.length + (search.q ? 1 : 0) + (search.group !== "all" ? 1 : 0);
  const groups = [{ id: "all", label: "All Products", count: PRODUCTS.length }, ...STORE_GROUPS.map((group) => ({ id: group, label: group, count: PRODUCTS.filter((product) => product.group === group).length }))];
  const unit = search.list === "variants" ? "variants" : "items";
  const filterGroups = storeFilterGroups();
  const shownFilters = filterGroups.filter((group) => moreOpen || MAIN_FILTERS.includes(group.label) || search.f.some((key) => key.startsWith(`${group.label}:`)));
  const sort = SORTS.some(([id]) => id === search.sort) ? search.sort : "default";
  const list = search.list === "variants" ? "variants" : "products";

  return (
    <main className="site-shell shop-front bg-background pb-24 pt-24 text-foreground md:pt-28">
      {/* Welcome and search */}
      <section className={container}>
        <div className="shop-banner rounded-3xl p-5 md:p-8">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-foreground/75">Premium Eyewear</p>
              <h1 className="mt-2 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">Welcome to Our Shop</h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-brand-foreground/80 md:text-base">Discover your perfect style from our curated collection of premium eyewear</p>
            </div>
            <dl className="grid grid-cols-3 divide-x divide-brand-foreground/25 text-center lg:w-80">
              {[["14+", "Products"], ["3+", "Categories"], ["1", "On Sale"]].map(([value, label]) => (
                <div key={label} className="px-2">
                  <dd className="text-2xl font-bold tracking-tight md:text-3xl">{value}</dd>
                  <dt className="mt-0.5 text-xs text-brand-foreground/75">{label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <form
            role="search"
            onSubmit={(event) => { event.preventDefault(); showProducts(); }}
            className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-1 rounded-full bg-foreground p-1.5 shadow-float"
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
        </div>
      </section>

      {/* Categories, featured product, deals */}
      <section className={`${container} mt-4 grid gap-4 lg:grid-cols-[15rem_minmax(0,1fr)_17rem]`}>
        <nav aria-label="Categories" className="hidden rounded-3xl border border-border bg-card p-3 lg:block">
          <h2 className="flex items-center gap-2 px-2 pb-2 pt-1 text-sm font-semibold"><LayoutGrid className="size-4 text-tint" aria-hidden /> All Categories</h2>
          <ul className="flex flex-col">
            {groups.slice(1).map((group, index) => {
              const Icon = GROUP_ICONS[index] ?? Glasses;
              return (
                <li key={group.id}>
                  <button
                    type="button"
                    onClick={() => { update({ group: group.id }); showProducts(); }}
                    className={`grid min-h-11 w-full grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-2.5 rounded-xl px-2 text-left text-sm transition-colors hover:bg-muted ${focus}`}
                  >
                    <Icon className="size-4 text-muted-foreground" aria-hidden />
                    <span className="truncate">{group.label}</span>
                    <span className="text-xs text-muted-foreground">{group.count}</span>
                    <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
                  </button>
                </li>
              );
            })}
          </ul>
          <ul className="mt-2 flex flex-col border-t border-border pt-2">
            {SERVICES.map(({ icon: Icon, label, to }) => (
              <li key={to}>
                <Link to={to} className={`grid min-h-11 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5 rounded-xl px-2 text-sm transition-colors hover:bg-muted ${focus}`}>
                  <Icon className="size-4 text-muted-foreground" aria-hidden />
                  <span className="truncate">{label}</span>
                  <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid grid-cols-[minmax(0,1fr)_8rem] items-center gap-4 rounded-3xl border border-border bg-card p-5 sm:grid-cols-[minmax(0,1fr)_14rem] md:p-7 xl:grid-cols-[minmax(0,1fr)_17rem]">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary-foreground">Featured Product</p>
            <h2 className="mt-3 text-xl font-semibold tracking-tight md:text-3xl">{featured.name}</h2>
            <p className="mt-1 text-sm text-tint">Color: Black</p>
            <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{featured.summary}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="text-2xl font-bold tracking-tight md:text-3xl">{formatPrice(featured.variants[0]?.price ?? 0)}</span>
              <Link to={featured.to} className={`inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand-bright ${focus}`}>
                Shop Now <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
          {featuredImage && (
            <div className="aspect-square overflow-hidden rounded-2xl bg-muted">
              <img src={featuredImage.src} alt={`${featured.name} (color: Black)`} width={featuredImage.width} height={featuredImage.height} fetchPriority="high" decoding="async" className="size-full object-cover" />
            </div>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-gold/40 bg-gold/10 p-5">
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold"><Flame className="size-4" aria-hidden /> Limited time</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">Hot Deals</h2>
              <p className="mt-1 text-sm text-foreground/80">Save up to 40% on selected items</p>
            </div>
            <Link to="/promotions" className={`inline-flex h-10 items-center justify-center gap-2 self-start rounded-full bg-gold px-4 text-sm font-semibold text-panel transition-transform hover:-translate-y-0.5 ${focus}`}>
              View All Deals <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
          <div className="rounded-3xl border border-border bg-card p-5">
            <p className="flex items-center gap-2 text-sm font-semibold"><UserRound className="size-4 text-tint" aria-hidden /> Your account</p>
            <p className="mt-1 text-sm text-muted-foreground">Sign in to follow your orders.</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link to="/auth" className={`inline-flex h-10 items-center justify-center rounded-full bg-primary px-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brand-bright ${focus}`}>Sign in</Link>
              <Link to="/order-tracking" className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-border px-3 text-sm font-medium transition-colors hover:bg-muted ${focus}`}>
                <PackageSearch className="size-4" aria-hidden /> Track
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Promises */}
      <section aria-label="Why shop with us" className={`${container} mt-4`}>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border lg:grid-cols-4">
          {PROMISES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 bg-background p-3 md:p-4">
              <Icon className="size-5 shrink-0 text-tint" aria-hidden />
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold md:text-sm">{title}</p>
                <p className="truncate text-[11px] text-muted-foreground md:text-xs">{text}</p>
              </div>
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
          <ol className="-mx-4 mt-4 flex gap-3 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0 lg:grid lg:grid-cols-6 lg:overflow-visible">
            {hot.map((product, index) => {
              const image = product.cardImage ?? product.images[0];
              const { price, was } = startingPrice(product);
              return (
                <li key={product.slug} className="w-36 shrink-0 lg:w-auto">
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

      {/* All products */}
      <section id="products" aria-labelledby="products-title" className={`${container} mt-8 scroll-mt-24`}>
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
              {items.map((item) => <ProductCard key={item.key} item={item} />)}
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
