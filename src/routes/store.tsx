import { useState, type CSSProperties } from "react";
import { Link, createFileRoute, stripSearchParams } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Flame, Headphones, RotateCcw, Search, ShieldCheck, SlidersHorizontal, Truck, X } from "lucide-react";
import { z } from "zod";
import { ProductCard } from "@/components/site/product-card";
import { PRODUCTS, STORE_GROUPS, formatPrice, getProduct, storeFilterGroups, storeItems } from "@/lib/catalog";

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
  ["default", "Sort by: Default"],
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

const container = "mx-auto w-full max-w-7xl px-4 md:px-8";
const select = "h-11 w-full min-w-0 appearance-none rounded-full border border-border bg-card pl-4 pr-9 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function Store() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const update = (patch: Partial<typeof DEFAULTS>) => void navigate({ to: ".", search: (prev) => ({ ...prev, ...patch }), replace: true, resetScroll: false });
  const toggleFilter = (key: string) => update({ f: search.f.includes(key) ? search.f.filter((entry) => entry !== key) : [...search.f, key] });

  const items = storeItems({ q: search.q, sort: search.sort, group: search.group, list: search.list, filters: search.f });
  const featured = getProduct("test-product-featured");
  const featuredImage = featured.images[0];
  const active = search.f.length + (search.q ? 1 : 0) + (search.group !== "all" ? 1 : 0);
  const groups = [{ id: "all", label: "All Products", count: PRODUCTS.length }, ...STORE_GROUPS.map((group) => ({ id: group, label: group, count: PRODUCTS.filter((product) => product.group === group).length }))];
  const unit = search.list === "variants" ? "variants" : "items";

  return (
    <main className="site-shell bg-background pb-24 pt-24 text-foreground md:pt-28">
      {/* Welcome and search */}
      <section className={container}>
        <div className="rounded-3xl border border-border bg-card p-5 md:p-8">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-tint">Premium Eyewear</p>
              <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">Welcome to Our Shop</h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">Discover your perfect style from our curated collection of premium eyewear</p>
            </div>
            <dl className="grid grid-cols-3 gap-2 text-center lg:w-80">
              {[["14+", "Products"], ["3+", "Categories"], ["1", "On Sale"]].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-background px-2 py-3">
                  <dd className="text-xl font-bold tracking-tight md:text-2xl">{value}</dd>
                  <dt className="mt-0.5 text-[11px] text-muted-foreground">{label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <label className="relative mt-6 block">
            <span className="sr-only">Search products</span>
            <Search className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input
              type="search"
              value={search.q}
              onChange={(event) => update({ q: event.target.value })}
              placeholder="Search products..."
              className="h-14 w-full rounded-full border-2 border-primary/70 bg-background pl-13 pr-5 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-hidden"
            />
          </label>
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

      {/* Featured product and deals */}
      <section className={`${container} mt-4 grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]`}>
        <div className="grid grid-cols-[minmax(0,1fr)_7.5rem] items-center gap-4 rounded-3xl border border-border bg-card p-5 sm:grid-cols-[minmax(0,1fr)_12rem] md:p-7">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary-foreground">Featured Product</p>
            <h2 className="mt-3 text-xl font-semibold tracking-tight md:text-3xl">{featured.name}</h2>
            <p className="mt-1 text-sm text-tint">Color: Black</p>
            <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">black colored {featured.summary}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="text-2xl font-bold tracking-tight md:text-3xl">{formatPrice(featured.variants[0]?.price ?? 0)}</span>
              <Link to={featured.to} className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                Shop Now <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
          {featuredImage && (
            <div className="aspect-square overflow-hidden rounded-2xl bg-muted">
              <img src={featuredImage.src} alt="Test Product Featured (color: Black)" width={featuredImage.width} height={featuredImage.height} fetchPriority="high" decoding="async" className="size-full object-cover" />
            </div>
          )}
        </div>
        <div className="flex flex-col justify-between gap-5 rounded-3xl border border-gold/40 bg-gold/10 p-5 md:p-7">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold"><Flame className="size-4" aria-hidden /> Limited time</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">Hot Deals</h2>
            <p className="mt-2 text-sm text-foreground/80">Save up to 40% on selected items</p>
          </div>
          <Link to="/promotions" className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-full bg-gold px-5 text-sm font-semibold text-panel transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
            View All Deals <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>

      {/* Product groups */}
      <section aria-labelledby="groups-title" className={`${container} mt-8`}>
        <h2 id="groups-title" className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">Product Groups</h2>
        <div className="-mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">
          {groups.map((group) => {
            const on = search.group === group.id;
            return (
              <button
                key={group.id}
                type="button"
                aria-pressed={on}
                onClick={() => update({ group: group.id })}
                className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"}`}
              >
                {group.label}
                <span className={`rounded-full px-1.5 py-0.5 text-[11px] ${on ? "bg-primary-foreground/15" : "bg-muted text-muted-foreground"}`}>{group.count} products</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Filters and products */}
      <section className={`${container} mt-6 grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]`}>
        <aside aria-label="Filters" className={`${filtersOpen ? "block" : "hidden"} lg:block`}>
          <div className="rounded-2xl border border-border bg-card p-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
            <div className="flex items-center justify-between gap-3">
              <h2 className="inline-flex items-center gap-2 text-base font-semibold"><SlidersHorizontal className="size-4" aria-hidden /> Filters</h2>
              {active > 0 && (
                <button type="button" onClick={() => update({ f: [], q: "", group: "all" })} className="inline-flex items-center gap-1 text-xs font-medium text-tint hover:underline">
                  <X className="size-3.5" aria-hidden /> Clear all
                </button>
              )}
            </div>
            <div className="mt-2 divide-y divide-border">
              {storeFilterGroups().map((group) => (
                <details key={group.label} open className="group/filter py-3">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                    {group.label}
                    <ChevronDown className="size-4 text-muted-foreground transition-transform group-open/filter:rotate-180" aria-hidden />
                  </summary>
                  <ul className="mt-2 flex flex-col gap-1">
                    {group.values.map((value) => {
                      const key = `${group.label}:${value}`;
                      return (
                        <li key={key}>
                          <label className="flex min-h-9 cursor-pointer items-center gap-2.5 rounded-lg px-1 text-sm text-foreground/90 hover:bg-muted">
                            <input type="checkbox" checked={search.f.includes(key)} onChange={() => toggleFilter(key)} className="size-4 shrink-0 accent-primary" />
                            <span className="min-w-0 truncate">{value}</span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_13rem_13rem] lg:items-center">
            <button
              type="button"
              aria-expanded={filtersOpen}
              onClick={() => setFiltersOpen((open) => !open)}
              className="col-span-2 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium sm:col-span-1 lg:hidden"
            >
              <SlidersHorizontal className="size-4" aria-hidden /> {filtersOpen ? "Hide filters" : "Filters"}{search.f.length > 0 && ` (${search.f.length})`}
            </button>
            <p className="col-span-2 hidden text-sm text-muted-foreground lg:col-span-1 lg:block" aria-live="polite">
              <span className="font-semibold text-foreground">{items.length}</span> {unit} found
            </p>
            <label className="relative block min-w-0">
              <span className="sr-only">List by</span>
              <select value={search.list === "variants" ? "variants" : "products"} onChange={(event) => update({ list: event.target.value })} className={select}>
                <option value="products">List by: Products</option>
                <option value="variants">List by: Variants</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            </label>
            <label className="relative block min-w-0">
              <span className="sr-only">Sort by</span>
              <select value={SORTS.some(([id]) => id === search.sort) ? search.sort : "default"} onChange={(event) => update({ sort: event.target.value })} className={select}>
                {SORTS.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            </label>
          </div>

          {items.length > 0 ? (
            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
              {items.map((item, index) => <ProductCard key={item.key} item={item} eager={index < 4} />)}
            </div>
          ) : (
            <div className="mt-4 rounded-2xl border border-dashed border-border p-10 text-center">
              <p className="text-base font-semibold">No products found</p>
              <p className="mt-1 text-sm text-muted-foreground">Try a different search or remove some filters.</p>
              <button type="button" onClick={() => update({ f: [], q: "", group: "all" })} className="mt-5 inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground">Clear all filters</button>
            </div>
          )}

          <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-2 text-sm">
            <button type="button" disabled className="h-11 rounded-full border border-border px-4 font-medium text-muted-foreground disabled:opacity-50">Previous</button>
            <span className="rounded-full bg-card px-4 py-2.5 text-muted-foreground">showing {items.length} out of {items.length} {unit}</span>
            <button type="button" disabled className="h-11 rounded-full border border-border px-4 font-medium text-muted-foreground disabled:opacity-50">Next</button>
          </nav>
        </div>
      </section>
    </main>
  );
}
