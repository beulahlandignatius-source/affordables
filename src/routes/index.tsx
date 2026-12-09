import { useRef, type CSSProperties, type ReactNode } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Camera, Gem, Headphones, RotateCcw, ShieldCheck, ShoppingCart, Smile, Timer, Truck } from "lucide-react";
import colAccess from "@/assets/home/look-ornate.webp.asset.json";
import colBlue from "@/assets/home/look-bold.webp.asset.json";
import colMen from "@/assets/home/look-men.webp.asset.json";
import colRx from "@/assets/home/look-optical.webp.asset.json";
import colSun from "@/assets/home/look-sun.webp.asset.json";
import colWomen from "@/assets/home/look-women.webp.asset.json";
import dayCasual from "@/assets/home/day-sun.webp.asset.json";
import daySocial from "@/assets/home/day-friends.webp.asset.json";
import dayStyle from "@/assets/home/day-pair.webp.asset.json";
import dayWork from "@/assets/home/day-shirt.webp.asset.json";
import edBraids from "@/assets/home/ed-braids.webp.asset.json";
import edLocs from "@/assets/home/ed-locs.webp.asset.json";
import edMan from "@/assets/home/ed-man.webp.asset.json";
import edSleek from "@/assets/home/ed-sleek.webp.asset.json";
import edUpdo from "@/assets/home/ed-updo.webp.asset.json";
import tryOnFace from "@/assets/home/tryon-model.webp.asset.json";
import { CampaignFilm } from "@/components/site/campaign-film";
import { ProductCard } from "@/components/site/product-card";
import { PeekProvider, usePeek } from "@/components/site/product-peek";
import { Reveal, useMidnightCountdown } from "@/components/site/motion";
import { BESTSELLERS, PRODUCTS, startingPrice, storeItems } from "@/lib/catalog";
import { GUIDES } from "@/lib/site-content";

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
const shop = { to: "/store" } as const;

/** Collection tiles; `span` places each one in the picture grid (two tall lead tiles, then wide ones). */
const COLLECTIONS = [
  { label: "Women’s Eyewear", note: "Frames and sunglasses", image: colWomen.url, link: shop, span: "row-span-2 lg:col-span-2", lead: true },
  { label: "Men’s Eyewear", note: "Frames and sunglasses", image: colMen.url, link: shop, span: "row-span-2 lg:col-span-2", lead: true },
  { label: "Sunglasses", note: "Shade for bright days", image: colSun.url, link: group("Sunglasses"), span: "lg:col-span-2", lead: false },
  { label: "Prescription Glasses", note: "Frames fitted with your lenses", image: colRx.url, link: group("Optical Frames"), span: "lg:col-span-2", lead: false },
  { label: "Blue-Light Glasses", note: "Easier screen time", image: colBlue.url, link: group("Blue Light Glasses"), span: "lg:col-span-3", lead: false },
  { label: "Accessories", note: "Cases, cloths and care", image: colAccess.url, link: shop, span: "lg:col-span-3", lead: false },
];

const EVERY_PRODUCT = storeItems({ q: "", sort: "default", group: "all", list: "products", filters: [] });

/** Products in the "Featured eyewear" grid, straight from the catalog. */
const FEATURED = EVERY_PRODUCT.slice(0, 8);

/** The "New Arrivals" row: the catalog's latest entries, newest first. */
const NEW_ARRIVALS = [...EVERY_PRODUCT].reverse().slice(0, 6);

/** The three try-on steps, worded as on the Virtual Try-On page. */
const TRY_STEPS = [
  { title: "Upload your photo", text: "Or switch on your camera. A front-facing photo in good light works best." },
  { title: "Select frames", text: "Tap any frame to see how it looks on you." },
  { title: "Find your match", text: "View the details and add your favourite to the cart." },
];

/** Reading rows in the "Guides" section: the shop's guides, then the article library. */
const READING = [
  ...GUIDES.slice(0, 4).map((guide) => ({ title: guide.title, text: guide.summary, link: { to: guide.to } })),
  { title: "Eyewear resources", text: "Expert guides, tips, and information to help you make informed decisions about your eyewear and eye health.", link: { to: "/resources" as const } },
];

/** Campaign portraits, in two columns that drift against each other while the page scrolls. */
const CAMPAIGN = [
  [
    { image: edBraids.url, alt: "Woman with long braids in bold black sunglasses", style: "Bold sunglasses", link: group("Sunglasses") },
    { image: edUpdo.url, alt: "Woman with a silver updo in thin gold round glasses", style: "Fine round frames", link: group("Optical Frames") },
  ],
  [
    { image: edLocs.url, alt: "Woman with locs holding tortoiseshell glasses", style: "Tortoiseshell frames", link: group("Optical Frames") },
    { image: edSleek.url, alt: "Woman with a sleek bun adjusting clear glasses", style: "Clear frames", link: group("Blue Light Glasses") },
  ],
];

const EVERYDAY = [
  { image: dayWork.url, alt: "Woman in a white shirt wearing large aviator glasses", title: "At work", text: "Clean lines that sit well with a crisp shirt.", link: group("Optical Frames"), action: "Shop frames" },
  { image: dayCasual.url, alt: "Woman with curly hair in clear glasses in bright sunlight", title: "Out and about", text: "Light frames for errands, markets and the beach road.", link: shop, action: "Shop all eyewear" },
  { image: daySocial.url, alt: "Three friends in sunglasses posing together", title: "With friends", text: "Frames that hold their own in every photo.", link: shop, action: "Shop all eyewear" },
  { image: dayStyle.url, alt: "Two women in bold black sunglasses", title: "Your own style", text: "Find the shape that looks like you.", link: group("Sunglasses"), action: "Shop sunglasses" },
];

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

function Collections() {
  return (
    <section aria-labelledby="collections-title" className={`${container} mt-14 md:mt-24`}>
      <SectionHead id="collections-title" title="Shop by collection" action={<Link to="/store" className={viewAll}>View all <ArrowRight className={viewArrow} aria-hidden /></Link>} />
      <ul className="mt-6 grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] lg:auto-rows-[13.5rem] lg:grid-cols-6 lg:gap-4">
        {COLLECTIONS.map(({ label, note, image, link, span, lead }, index) => (
          <li key={label} className={`min-w-0 ${span}`}>
            <Reveal delay={index * 60} className="h-full">
              <Link {...link} className={`group relative block h-full overflow-hidden rounded-3xl bg-muted ${focus}`}>
                <img src={image} alt="" loading="lazy" decoding="async" width={lead ? 780 : 1120} height={lead ? 1040 : 840} className={`absolute inset-0 size-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.07] motion-reduce:transition-none ${lead ? "object-top" : ""}`} />
                <span aria-hidden className="absolute inset-0 bg-linear-to-t from-panel/90 via-panel/20 to-transparent" />
                <span className="absolute inset-x-3 bottom-3 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2 text-panel-foreground md:inset-x-4 md:bottom-4">
                  <span className="min-w-0">
                    <span className={`block font-semibold leading-tight tracking-tight ${lead ? "text-lg md:text-3xl" : "text-base md:text-xl"}`}>{label}</span>
                    <span className="mt-0.5 block truncate text-xs text-panel-foreground/75 md:text-sm">{note}</span>
                  </span>
                  <span aria-hidden className="glass-chip grid size-9 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"><ArrowUpRight className="size-4" /></span>
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

const railButton = `grid size-10 place-items-center rounded-full border border-border text-foreground transition-colors hover:border-foreground/40 hover:bg-card active:scale-95 ${focus}`;

function NewArrivals() {
  const rail = useRef<HTMLUListElement>(null);
  const slide = (direction: 1 | -1) => {
    const list = rail.current;
    if (!list) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollBy({ left: direction * list.clientWidth * 0.8, behavior: calm ? "auto" : "smooth" });
  };
  return (
    <section aria-labelledby="new-title" className={`${container} mt-14 md:mt-24`}>
      <SectionHead
        id="new-title"
        title="New Arrivals"
        action={
          <span className="flex items-center gap-2">
            <Link to="/store" className={viewAll}>View all <ArrowRight className={viewArrow} aria-hidden /></Link>
            <button type="button" onClick={() => slide(-1)} aria-label="Earlier new arrivals" className={`${railButton} hidden md:grid`}><ArrowLeft className="size-4" aria-hidden /></button>
            <button type="button" onClick={() => slide(1)} aria-label="More new arrivals" className={`${railButton} hidden md:grid`}><ArrowRight className="size-4" aria-hidden /></button>
          </span>
        }
      />
      <ul ref={rail} className="-mx-4 mt-5 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:scroll-px-0 md:px-0 lg:gap-4">
        {NEW_ARRIVALS.map((item, index) => (
          <li key={item.key} className="flex w-[62%] shrink-0 snap-start sm:w-[40%] md:w-[calc((100%-1.5rem)/3)] lg:w-[calc((100%-3rem)/4)]">
            <Reveal delay={(index % 4) * 70} className="flex w-full"><ProductCard item={item} /></Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

function TryOn() {
  return (
    <section aria-labelledby="tryon-title" className={`${container} mt-14 md:mt-24`}>
      <div className="grid overflow-hidden rounded-3xl border border-border bg-card lg:grid-cols-2">
        <div className="scroll-unveil relative aspect-[4/3] overflow-hidden bg-muted lg:aspect-auto lg:min-h-[26rem]">
          <img src={tryOnFace.url} alt="Model looking straight at the camera, lowering dark sunglasses with a gloved hand" loading="lazy" decoding="async" width={1120} height={840} className="scroll-settle absolute inset-0 size-full object-cover object-[40%_30%]" />
          <span className="glass-chip absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold md:left-4 md:top-4"><Camera className="size-3.5" aria-hidden /> Camera or photo</span>
        </div>
        <div className="min-w-0 p-6 md:p-10 lg:self-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Virtual Try-On</p>
          <h2 id="tryon-title" className="mt-3 text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-foreground md:text-5xl">See them on you first.</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">Upload your photo or use your camera, and try on our frames virtually to find your perfect match.</p>
          <ol className="mt-6 divide-y divide-border border-y border-border">
            {TRY_STEPS.map(({ title, text }, index) => (
              <li key={title} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-2 py-3.5">
                <span aria-hidden className="pt-0.5 font-mono text-xs tabular-nums text-muted-foreground">0{index + 1}</span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-foreground">{title}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-muted-foreground">{text}</span>
                </span>
              </li>
            ))}
          </ol>
          <Link to="/virtual-try-on" className={`group mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background active:scale-[0.97] ${lift} ${focus}`}>
            Try frames on <ArrowRight className={viewArrow} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Guides() {
  return (
    <section aria-labelledby="guides-title" className={`${container} mt-14 grid gap-6 md:mt-24 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12`}>
      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Guides</p>
        <h2 id="guides-title" className="mt-3 text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-foreground md:text-4xl">Good to know before you buy.</h2>
        <Link to="/guides" className={`${viewAll} mt-4 text-sm font-medium text-muted-foreground`}>All guides <ArrowRight className={viewArrow} aria-hidden /></Link>
      </div>
      <ul className="min-w-0 divide-y divide-border border-y border-border">
        {READING.map(({ title, text, link }, index) => (
          <li key={title}>
            <Reveal delay={index * 70}>
              <Link {...link} className={`group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl py-5 md:grid-cols-[2.5rem_minmax(0,1fr)_auto] ${focus}`}>
                <span aria-hidden className="hidden font-mono text-xs tabular-nums text-muted-foreground md:block">0{index + 1}</span>
                <span className="min-w-0">
                  <span className="block text-lg font-semibold tracking-tight text-foreground md:text-xl">{title}</span>
                  <span className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{text}</span>
                </span>
                <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full border border-border text-foreground transition-[transform,background-color,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-foreground group-hover:text-background motion-reduce:transition-none"><ArrowUpRight className="size-4" /></span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Featured() {
  return (
    <section aria-labelledby="featured-title" className={`${container} mt-14 md:mt-24`}>
      <SectionHead id="featured-title" title="Featured eyewear" action={<Link to="/store" className={viewAll}>Shop all eyewear <ArrowRight className={viewArrow} aria-hidden /></Link>} />
      <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {FEATURED.map((item, index) => (
          <li key={item.key} className="flex min-w-0">
            <Reveal delay={(index % 4) * 70} className="flex w-full"><ProductCard item={item} /></Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Campaign() {
  return (
    <section aria-labelledby="campaign-story-title" className="mt-16 overflow-hidden bg-card py-14 md:mt-28 md:py-24">
      <div className={`${container} grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12`}>
        <div className="min-w-0 lg:sticky lg:top-32 lg:self-start">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">The campaign</p>
          <h2 id="campaign-story-title" className="mt-4 text-4xl font-semibold leading-[1.03] tracking-[-0.04em] text-foreground md:text-6xl">Seen in <span className="text-foreground/50">Affordables.</span></h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground">Different faces, different frames. Tap a look to shop the style.</p>
          <Link to="/store" className={`group mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background active:scale-[0.97] ${lift} ${focus}`}>
            Explore Collection <ArrowRight className={viewArrow} aria-hidden />
          </Link>
        </div>
        <div className="grid min-w-0 grid-cols-2 gap-3 md:gap-5 lg:py-10">
          {CAMPAIGN.map((column, at) => (
            <ul key={at} style={{ "--drift": at === 0 ? "2.25rem" : "-2.25rem" } as CSSProperties} className={`scroll-drift grid content-start gap-3 md:gap-5 ${at === 1 ? "pt-10 md:pt-20" : ""}`}>
              {column.map(({ image, alt, style, link }) => (
                <li key={image}>
                  <Link {...link} className={`group scroll-unveil relative block aspect-[3/4] overflow-hidden rounded-3xl bg-muted ${focus}`}>
                    <img src={image} alt={alt} loading="lazy" decoding="async" width={780} height={1040} className="scroll-settle size-full object-cover" />
                    <span className="glass-chip absolute bottom-3 left-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none">
                      <span className="truncate">{style}</span><ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className={`${container} mt-8 md:mt-14`}>
        <Link {...group("Sunglasses")} className={`group scroll-unveil relative block aspect-[4/3] overflow-hidden rounded-3xl bg-muted sm:aspect-[21/9] ${focus}`}>
          <img src={edMan.url} alt="Man in a navy suit and black sunglasses seated in a studio" loading="lazy" decoding="async" width={1120} height={840} className="scroll-settle size-full object-cover object-[70%_30%]" />
          <span aria-hidden className="absolute inset-0 bg-linear-to-r from-panel/85 via-panel/25 to-transparent" />
          <span className="absolute inset-y-0 left-5 flex max-w-[60%] flex-col justify-end pb-5 text-panel-foreground md:left-10 md:justify-center md:pb-0">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">For him</span>
            <span className="mt-2 block text-3xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl">Sharp, shaded, sorted.</span>
            <span className="mt-4 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-panel-foreground px-5 text-sm font-semibold text-panel">Shop Men’s Sunglasses <ArrowRight className={viewArrow} aria-hidden /></span>
          </span>
        </Link>
      </div>
    </section>
  );
}

function Everyday() {
  return (
    <section aria-labelledby="everyday-title" className={`${container} mt-14 md:mt-24`}>
      <SectionHead id="everyday-title" title="Everyday eyewear" action={<Link to="/store" className={viewAll}>Shop all eyewear <ArrowRight className={viewArrow} aria-hidden /></Link>} />
      <ul className="-mx-4 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:gap-4 md:overflow-visible md:px-0">
        {EVERYDAY.map(({ image, alt, title, text, link, action }, index) => (
          <li key={title} className={`w-[72%] shrink-0 snap-start sm:w-[44%] md:w-auto ${index % 2 === 1 ? "md:pt-10" : ""}`}>
            <Reveal delay={index * 80}>
              <Link {...link} className={`group block rounded-3xl ${focus}`}>
                <span className="relative block aspect-[4/5] overflow-hidden rounded-3xl bg-muted">
                  <img src={image} alt={alt} loading="lazy" decoding="async" width={1120} height={840} className="size-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.07] motion-reduce:transition-none" />
                  <span className="glass-chip absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold">{title}</span>
                </span>
                <span className="mt-3 block text-sm leading-relaxed text-muted-foreground">{text}</span>
                <span className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground">{action} <ArrowRight className={viewArrow} aria-hidden /></span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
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
      <CampaignFilm />
      <div className="mt-2 md:mt-8"><PerkStrip items={PERKS} label="Why shop with us" /></div>
      <Collections />
      <NewArrivals />
      <Featured />
      <Campaign />
      <TryOn />
      <Everyday />
      <BestSellers />
      <Banners />
      <Guides />
      <Reveal className="mt-6 md:mt-8"><PerkStrip items={PROMISES} label="Our promise" /></Reveal>
    </main>
    </PeekProvider>
  );
}
