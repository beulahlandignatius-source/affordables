import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, Glasses, MapPin, ScanSearch, Search, ShoppingCart } from "lucide-react";
import { FrameSize } from "@/components/site/lens-picker";
import { Accent, Kicker, Pin, SectionIntro, displayTitle } from "@/components/site/editorial";
import { Reveal } from "@/components/site/motion";
import framesTrio from "@/assets/brand/frames-trio.webp.asset.json";
import { Crumbs, DARK_DOCUMENT, Page, card, container, eyebrow, ghostButton, pageHead, primaryButton, sectionTitle } from "@/components/site/page-kit";
import { addToCart } from "@/lib/fly";
import { COLOUR_LABELS, discountPercent, formatPrice, lookupSku, type SkuMatch } from "@/lib/catalog";
import { BRANCHES } from "@/lib/checkout";
import { frameMeasures } from "@/lib/lenses";

export const Route = createFileRoute("/sku-lookup")({
  validateSearch: (search: Record<string, unknown>): { code?: string } => {
    const raw = search["code"];
    const code = typeof raw === "string" || typeof raw === "number" ? String(raw).trim().slice(0, 40) : "";
    return code ? { code } : {};
  },
  head: () => pageHead("Find a Frame by Its Code — Affordables", "Type the product code from a frame, tag or invoice to see its price, colour, size and lens options."),
  staticData: DARK_DOCUMENT,
  component: SkuLookup,
});

/** Options that describe size are drawn in the frame diagram instead of listed. */
/** Real codes offered as one-tap examples. */
const EXAMPLES = ["ASOVAL-2101-BLK", "SUGAVY-2349-NIL", "ASSLIM-2106-BLK"].filter((code) => lookupSku(code).exact);

const SIZE_LABELS = ["Size", "Lens Width", "Bridge Width", "Temple Length", "Prescription Compatible"];

function SkuLookup() {
  const { code } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [typed, setTyped] = useState(code ?? "");
  useEffect(() => setTyped(code ?? ""), [code]);

  const result = code ? lookupSku(code) : undefined;
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next = typed.trim();
    void navigate({ to: ".", search: next ? { code: next } : {} });
  };

  return (
    <Page>
      {/* Opening: the search, beside a photo of frames with their codes on the arms. */}
      <section className={container}>
        <div className="relative grid overflow-hidden rounded-[2.5rem] border border-border bg-card lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div aria-hidden className="pointer-events-none absolute -left-24 -top-16 size-[24rem] rounded-full bg-tint/20 blur-3xl" />
          <div className="relative min-w-0 p-6 md:p-12">
            <div className="anim-rise"><Crumbs items={[{ label: "Shop", to: "/store" }, { label: "Find by code" }]} /></div>
            <Kicker className="anim-rise">Product code lookup</Kicker>
            <h1 style={{ "--i": 1 } as CSSProperties} className={`${displayTitle} anim-rise mt-4`}>Find a frame <Accent>by its code.</Accent></h1>
            <p style={{ "--i": 2 } as CSSProperties} className="anim-rise mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">Every frame has a product code. Type it in to see the exact colour, size, price and lens options — handy when you saw a pair in a branch or on a friend's invoice.</p>
            <form style={{ "--i": 3 } as CSSProperties} onSubmit={submit} role="search" className="anim-rise mt-8 grid max-w-xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-full border border-border bg-background p-1.5 transition-colors focus-within:border-tint">
              <label className="relative block min-w-0">
                <span className="sr-only">Product code</span>
                <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
                <input name="code" value={typed} onChange={(event) => setTyped(event.target.value)} placeholder="e.g. ASOVAL-2101-BLK" autoCapitalize="characters" autoComplete="off" spellCheck={false} maxLength={40} className="h-12 w-full min-w-0 rounded-full bg-transparent pl-11 pr-3 text-base font-medium uppercase tracking-wide text-foreground placeholder:normal-case placeholder:tracking-normal placeholder:text-muted-foreground/70 focus-visible:outline-hidden" />
              </label>
              <button type="submit" className={primaryButton}><ScanSearch className="size-4" aria-hidden /> Look up</button>
            </form>
            <p style={{ "--i": 4 } as CSSProperties} className="anim-rise mt-3 text-sm text-muted-foreground">Capital letters, spaces and dashes don't matter.</p>
            <div style={{ "--i": 5 } as CSSProperties} className="anim-rise mt-6 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">Try</span>
              {EXAMPLES.map((example) => (
                <Link key={example} to="." search={{ code: example }} className="inline-flex h-9 items-center rounded-full border border-border px-3.5 text-xs font-semibold tracking-wide text-foreground transition-colors hover:border-tint/60 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">{example}</Link>
              ))}
            </div>
          </div>
          <div className="relative min-h-[16rem] overflow-hidden bg-muted lg:min-h-[30rem]">
            <img src={framesTrio.url} alt="Three frames with their codes printed inside the arms" width={722} height={740} fetchPriority="high" decoding="async" className="anim-kenburns absolute inset-0 size-full object-cover" />
            <Pin index={0} className="left-[10%] top-[38%]">The code is printed inside the arm</Pin>
            <Pin index={1} className="bottom-[12%] right-[8%]">One code per colour and size</Pin>
          </div>
        </div>
      </section>

      <section aria-live="polite" className={`${container} mt-16 md:mt-24`}>
        {result?.exact && <Found match={result.exact} />}
        {result && !result.exact && (
          <div className={`${card} p-6 md:p-8`}>
            <h2 className={sectionTitle}>No frame has the code “{code}”</h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
              Check the letters and numbers and try again{result.close.length > 0 ? ", or pick one of the close matches below" : ""}. If the code is from a pair you saw in a branch, <Link to="/contact-us" className="font-medium text-tint underline-offset-4 hover:underline">send it to us</Link> and we will find it for you.
            </p>
          </div>
        )}
        {result && result.close.length > 0 && (
          <div className="mt-8">
            <h2 className={eyebrow}>{result.exact ? "Other colours and sizes" : "Close matches"}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {result.close.map(({ product, variant }) => (
                <li key={variant.sku} className="min-w-0">
                  <Link to="." search={{ code: variant.sku }} className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-3 rounded-2xl border border-border bg-card p-3 transition-colors hover:border-tint/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                    <span className="aspect-square overflow-hidden rounded-xl bg-muted">{product.cardImage && <img src={product.cardImage.src} alt="" width={product.cardImage.width} height={product.cardImage.height} loading="lazy" decoding="async" className="size-full object-cover" />}</span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-foreground">{product.name}</span>
                      <span className="block truncate text-xs tracking-wide text-muted-foreground">{variant.sku}{result.exact ? ` · ${Object.values(variant.picks).join(" · ")}` : ""}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        {!result && (
          <>
            <SectionIntro kicker="Where to find it" title={<>Three places <Accent>your code lives.</Accent></>} />
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                ["On the product page", "Open any frame in the shop — the code sits under the price and changes with the colour or size you pick."],
                ["On your invoice", "Each item on an order confirmation or printed invoice is listed with its code."],
                ["In a branch", "Ask a team member for the code of the pair you tried on, then order it here later."],
              ].map(([title, text], index) => (
                <li key={title} className="min-w-0">
                  <Reveal delay={index * 90} className="h-full">
                    <div className={`${card} group h-full p-7 transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-tint/50 motion-reduce:transition-none`}>
                      <p className="text-5xl font-semibold tabular-nums tracking-tighter text-tint/70 transition-colors group-hover:text-tint">{String(index + 1).padStart(2, "0")}</p>
                      <h2 className="mt-6 text-xl font-semibold tracking-tight text-foreground">{title}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </>
        )}
      </section>
    </Page>
  );
}

function Found({ match }: { match: SkuMatch }) {
  const { product, variant } = match;
  const image = product.colourPhotos?.[COLOUR_LABELS.map((label) => variant.picks[label]).find(Boolean) ?? ""] ?? product.images[0];
  const measures = frameMeasures(variant.picks);
  const details = [
    ["Category", product.group],
    ...(product.brand ? [["Brand", product.brand]] : []),
    ...Object.entries(variant.picks).filter(([label]) => !SIZE_LABELS.includes(label)),
    ["Prescription lenses", product.prescription ? "Can be fitted — choose them on the product page" : "Not offered for this pair"],
  ];
  return (
    <article className={`${card} anim-rise grid gap-6 overflow-hidden p-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] md:gap-10 md:p-8`}>
      <div className="min-w-0">
        <div className="aspect-square overflow-hidden rounded-3xl bg-muted">
          {image ? <img src={image.src} alt={product.name} width={image.width} height={image.height} decoding="async" className="size-full object-cover" /> : <span className="grid size-full place-items-center text-muted-foreground"><Glasses className="size-10" aria-hidden /></span>}
        </div>
        {measures && <FrameSize measures={measures} />}
      </div>
      <div className="min-w-0">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-tint/15 px-3 py-1 text-xs font-semibold text-tint"><Check className="size-3.5" aria-hidden /> Code found</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">{product.name}</h2>
        <p className="mt-2 text-sm tracking-wide text-muted-foreground">Code <span className="font-semibold text-foreground">{variant.sku}</span></p>
        <p className="mt-5 flex flex-wrap items-baseline gap-2">
          <span className="text-3xl font-bold tracking-tight text-foreground">{formatPrice(variant.price)}</span>
          {variant.was !== undefined && <span className="text-sm text-muted-foreground line-through">{formatPrice(variant.was)}</span>}
          {variant.was !== undefined && <span className="rounded-md bg-foreground px-1.5 py-0.5 text-[11px] font-bold text-background">-{discountPercent(variant.price, variant.was)}%</span>}
        </p>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">{product.summary}</p>

        <dl className="mt-6 grid gap-x-6 border-t border-border sm:grid-cols-2">
          {details.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] gap-3 border-b border-border py-3 text-sm">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="min-w-0 font-medium text-foreground">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          {product.prescription ? (
            <Link to={product.to} className={primaryButton}>Choose lenses <ArrowRight className="size-4" aria-hidden /></Link>
          ) : (
            <button type="button" onClick={(event) => addToCart({ slug: product.slug, sku: variant.sku, quantity: 1 }, event.currentTarget)} className={primaryButton}><ShoppingCart className="size-4" aria-hidden /> Add to cart</button>
          )}
          <Link to={product.to} className={ghostButton}>View product</Link>
        </div>

        <p className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-2xl border border-border bg-background/60 p-4 text-sm leading-relaxed text-muted-foreground">
          <MapPin className="mt-0.5 size-4 shrink-0 text-tint" aria-hidden />
          <span>Free pickup at {BRANCHES.map((branch) => branch.name.replace(" branch", "")).join(", ").replace(/, ([^,]*)$/, " or $1")}, or delivery anywhere in Ghana — choose at checkout.</span>
        </p>
      </div>
    </article>
  );
}
