import { useCallback, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Flag, Heart, ImageOff, Link2, Minus, Plus, RotateCcw, ShieldCheck, ShoppingCart, Star, ThumbsDown, ThumbsUp, Truck } from "lucide-react";
import { ProductCard } from "@/components/site/product-card";
import { FrameSize, LensPicker } from "@/components/site/lens-picker";
import { MAX_QUANTITY, cart } from "@/lib/cart";
import { frameMeasures, type LensChoice } from "@/lib/lenses";
import { choosePick, discountPercent, formatPrice, getProduct, matchingVariants, startingPrice, type Product, type ProductReview } from "@/lib/catalog";

const container = "mx-auto w-full max-w-7xl px-4 md:px-8";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const primaryButton = `inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 ${focus}`;
const ghostButton = `inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted ${focus}`;

function Stars({ value, className = "size-4" }: { value: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${value.toFixed(1)} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => <Star key={star} aria-hidden className={`${className} ${star <= Math.round(value) ? "fill-gold text-gold" : "text-muted-foreground/50"}`} />)}
    </span>
  );
}

function Gallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0);
  const image = product.images[index] ?? product.images[0];
  return (
    <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-border bg-muted">
        {image ? (
          <img src={image.src} alt={product.name} width={image.width} height={image.height} fetchPriority="high" decoding="async" className="size-full object-cover" />
        ) : (
          <div className="grid size-full place-items-center text-muted-foreground">
            <span className="flex flex-col items-center gap-3 text-sm"><ImageOff className="size-10" aria-hidden /> No product image available</span>
          </div>
        )}
        {product.badge && <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">{product.badge}</span>}
      </div>
      {product.images.length > 0 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {product.images.map((thumb, position) => (
            <button
              key={`${thumb.src}-${position}`}
              type="button"
              aria-label={`${product.name} - image ${position + 1}`}
              aria-current={position === index}
              onClick={() => setIndex(position)}
              className={`size-18 shrink-0 overflow-hidden rounded-xl border-2 bg-muted ${position === index ? "border-primary" : "border-transparent"} ${focus}`}
            >
              <img src={thumb.src} alt="" width={thumb.width} height={thumb.height} loading="lazy" decoding="async" className="size-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ShareRow({ product }: { product: Product }) {
  const [copied, setCopied] = useState(false);
  const open = (build: (url: string, text: string) => string) => {
    const url = encodeURIComponent(window.location.href);
    window.open(build(url, encodeURIComponent(`Check out ${product.name} from Affordables GH`)), "_blank", "noopener,noreferrer");
  };
  const targets: [string, (url: string, text: string) => string][] = [
    ["Facebook", (url) => `https://www.facebook.com/sharer/sharer.php?u=${url}`],
    ["Twitter", (url, text) => `https://twitter.com/intent/tweet?url=${url}&text=${text}`],
    ["Pinterest", (url, text) => `https://pinterest.com/pin/create/button/?url=${url}&description=${text}`],
    ["WhatsApp", (url, text) => `https://wa.me/?text=${text}%20${url}`],
    ["Email", (url, text) => `mailto:?subject=${text}&body=${encodeURIComponent(product.summary)}%0A%0A${url}`],
  ];
  const chip = `inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-medium text-foreground transition-colors hover:bg-muted ${focus}`;
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Share this product</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {targets.map(([name, build]) => (
          <button key={name} type="button" aria-label={name === "Email" ? "Share via Email" : `Share on ${name}`} onClick={() => open(build)} className={chip}>{name}</button>
        ))}
        <button
          type="button"
          aria-label="More sharing options"
          onClick={() => void navigator.clipboard?.writeText(window.location.href).then(() => setCopied(true))}
          className={chip}
        >
          {copied ? <Check className="size-3.5" aria-hidden /> : <Link2 className="size-3.5" aria-hidden />} {copied ? "Link copied" : "Copy link"}
        </button>
      </div>
    </div>
  );
}

function ReviewCard({ review }: { review: ProductReview }) {
  const [expanded, setExpanded] = useState(false);
  const [vote, setVote] = useState<"up" | "down" | null>(null);
  const long = review.text.length > 220;
  const voteButton = `inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-medium transition-colors hover:bg-muted ${focus}`;
  return (
    <article className="rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <Stars value={review.rating} />
        <h4 className="min-w-0 text-base font-semibold">{review.title}</h4>
      </div>
      <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
        <span className="font-medium text-foreground">{review.author}</span>
        {review.verified && <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-tint"><Check className="size-3" aria-hidden /> Verified Purchase</span>}
        <span>{review.date}</span>
      </p>
      <p className={`mt-3 text-sm leading-relaxed text-foreground/85 ${long && !expanded ? "line-clamp-3" : ""}`}>{review.text}</p>
      {long && <button type="button" onClick={() => setExpanded((open) => !open)} className="mt-1 text-xs font-semibold text-tint hover:underline">{expanded ? "Show less" : "Read more"}</button>}
      <div role="group" aria-label="Helpfulness voting" className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span>Was this review helpful?</span>
        <button type="button" aria-label="Mark as helpful" aria-pressed={vote === "up"} onClick={() => setVote(vote === "up" ? null : "up")} className={`${voteButton} ${vote === "up" ? "bg-muted text-foreground" : ""}`}>
          <ThumbsUp className="size-3.5" aria-hidden /> {review.helpful + (vote === "up" ? 1 : 0)}
        </button>
        <button type="button" aria-label="Mark as not helpful" aria-pressed={vote === "down"} onClick={() => setVote(vote === "down" ? null : "down")} className={`${voteButton} ${vote === "down" ? "bg-muted text-foreground" : ""}`}>
          <ThumbsDown className="size-3.5" aria-hidden /> {review.unhelpful + (vote === "down" ? 1 : 0)}
        </button>
        <button type="button" className={`${voteButton} ml-auto`}><Flag className="size-3.5" aria-hidden /> Report</button>
      </div>
    </article>
  );
}

function Reviews({ product }: { product: Product }) {
  const reviews = product.reviews;
  const average = reviews.length > 0 ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0;
  return (
    <section className={`${container} mt-16`}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Customer Reviews</h2>
          <p className="mt-1 inline-flex items-center gap-2 text-sm text-muted-foreground"><Stars value={average} /> {average.toFixed(1)} · ({reviews.length})</p>
        </div>
        <Link to="/reviews" className={ghostButton}>Write a Review</Link>
      </div>
      {reviews.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-border p-10 text-center">
          <h3 className="text-lg font-semibold">No Reviews Yet</h3>
          <p className="mt-1 text-sm text-muted-foreground">Be the first to review this product</p>
          <Link to="/reviews" className={`${primaryButton} mt-5`}>Write a Review</Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 lg:grid-cols-[18rem_minmax(0,1fr)]">
          <div className="rounded-2xl border border-border bg-card p-5 lg:self-start">
            <p className="text-5xl font-bold tracking-tight">{average.toFixed(1)}</p>
            <div className="mt-2"><Stars value={average} className="size-5" /></div>
            <p className="mt-1 text-sm text-muted-foreground">{reviews.length} {reviews.length === 1 ? "review" : "reviews"}</p>
            <h4 className="mt-5 text-sm font-semibold">Rating Distribution</h4>
            <ul className="mt-2 flex flex-col gap-1.5">
              {[5, 4, 3, 2, 1].map((stars) => {
                const count = reviews.filter((review) => Math.round(review.rating) === stars).length;
                return (
                  <li key={stars} className="grid grid-cols-[3.5rem_minmax(0,1fr)_1.5rem] items-center gap-2 text-xs text-muted-foreground">
                    <span>{stars} {stars === 1 ? "star" : "stars"}</span>
                    <span className="h-2 overflow-hidden rounded-full bg-muted"><span className="block h-full rounded-full bg-gold" style={{ width: `${(count / reviews.length) * 100}%` }} /></span>
                    <span className="text-right tabular-nums">{count}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="min-w-0">
            <h3 className="text-lg font-semibold">{reviews.length} {reviews.length === 1 ? "Review" : "Reviews"}</h3>
            <div className="mt-3 flex flex-col gap-3">{reviews.map((review) => <ReviewCard key={review.title} review={review} />)}</div>
          </div>
        </div>
      )}
      <Link to="/reviews" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-tint hover:underline">Read all store reviews <ArrowRight className="size-4" aria-hidden /></Link>
    </section>
  );
}

function Similar({ product }: { product: Product }) {
  const row = useRef<HTMLDivElement>(null);
  if (product.similar.length === 0) return null;
  const scroll = (direction: number) => row.current?.scrollBy({ left: direction * row.current.clientWidth * 0.8, behavior: "smooth" });
  const arrow = `grid size-10 place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-muted ${focus}`;
  return (
    <section className={`${container} mt-16`}>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Similar Products</h2>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous slide" onClick={() => scroll(-1)} className={arrow}><ChevronLeft className="size-4" aria-hidden /></button>
          <button type="button" aria-label="Next slide" onClick={() => scroll(1)} className={arrow}><ChevronRight className="size-4" aria-hidden /></button>
        </div>
      </div>
      <div ref={row} className="mt-5 flex snap-x gap-3 overflow-x-auto pb-2">
        {product.similar.map((slug) => {
          const other = getProduct(slug);
          return (
            <div key={slug} className="flex w-[46%] shrink-0 snap-start sm:w-56">
              <ProductCard item={{ key: slug, product: other, ...startingPrice(other) }} />
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function ProductPage({ slug }: { slug: string }) {
  const product = getProduct(slug);
  const only = product.variants.length === 1 ? product.variants[0] : undefined;
  const [picks, setPicks] = useState<Record<string, string>>(only?.picks ?? {});
  const [quantity, setQuantity] = useState(1);
  const [lens, setLens] = useState<{ choice?: LensChoice; ready: boolean; price: number }>({ ready: true, price: 0 });
  const changeLens = useCallback((choice: LensChoice | undefined, ready: boolean, price: number) => {
    setLens(choice ? { choice, ready, price } : { ready, price });
    setAdded(false);
  }, []);
  const [wished, setWished] = useState(false);
  const [added, setAdded] = useState(false);
  const [tab, setTab] = useState<"description" | "faqs">("description");

  const matching = matchingVariants(product, picks);
  const selected = matching.length === 1 ? matching[0] : undefined;
  const shownPicks = selected?.picks ?? picks;
  const from = startingPrice(product);
  /** Price of one pair with the chosen lenses. */
  const unit = selected ? selected.price + lens.price : 0;
  const measures = frameMeasures(shownPicks);
  const change = (label: string, value: string) => { setPicks(choosePick(product, picks, label, value)); setAdded(false); };

  const addToCart = () => {
    if (!selected || !lens.ready) return;
    const line = { slug: product.slug, sku: selected.sku, quantity };
    cart.add(lens.choice ? { ...line, lens: lens.choice } : line);
    setAdded(true);
  };

  const cartButton = (className: string) => (
    <button type="button" disabled={!selected || !lens.ready} onClick={addToCart} className={`${primaryButton} ${className}`}>
      {added ? <Check className="size-4" aria-hidden /> : <ShoppingCart className="size-4" aria-hidden />} {added ? "Added to Cart" : "Add to Cart"}
    </button>
  );

  return (
    <main className="site-shell bg-background pb-32 pt-24 text-foreground md:pt-28 lg:pb-24">
      <nav aria-label="Breadcrumb" className={`${container} flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground`}>
        <Link to="/" className="hover:text-foreground">Home</Link><ChevronRight className="size-3" aria-hidden />
        <Link to="/store" className="hover:text-foreground">Shop</Link><ChevronRight className="size-3" aria-hidden />
        <span className="min-w-0 truncate text-foreground">{product.name}</span>
      </nav>

      <div className={`${container} mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10`}>
        <Gallery product={product} />

        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-tight tracking-tight md:text-4xl">{product.name}</h1>
          <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span>Category: <span className="text-foreground">{product.category} ({product.group})</span></span>
            {product.brand && <span>Brand: <span className="text-foreground">{product.brand}</span></span>}
            {product.variants.length > 1 && <span>Variants Available: <span className="text-foreground">{product.variants.length} variants</span></span>}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-foreground/85">{product.summary}</p>

          {/* Price */}
          <div className="mt-5 rounded-2xl border border-border bg-card p-4 md:p-5">
            <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
              {!selected && <span className="pb-1 text-sm text-muted-foreground">from</span>}
              <span className="text-3xl font-bold tracking-tight md:text-4xl">{formatPrice(selected?.price ?? from.price)}</span>
              {selected?.was !== undefined && (
                <>
                  <span className="pb-1 text-base text-muted-foreground line-through">{formatPrice(selected.was)}</span>
                  <span className="mb-1.5 rounded-md bg-gold px-1.5 py-0.5 text-xs font-bold text-panel">-{discountPercent(selected.price, selected.was)}%</span>
                </>
              )}
            </div>
            <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-sm">
              <dt className="text-muted-foreground">{selected ? "Selected variant:" : `Matching variants: ${matching.length}`}</dt><dd />
              <dt className="font-semibold">SKU:</dt><dd className="min-w-0 truncate text-foreground/85">{selected?.sku ?? "Make a variant choice"}</dd>
              <dt className="font-semibold">Unit Price:</dt><dd className="text-foreground/85">{selected ? formatPrice(selected.price) : "Make a variant choice"}</dd>
            </dl>
          </div>

          {/* Options */}
          {product.options.length > 0 && (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {product.options.map((option) => (
                <fieldset key={option.label} className="min-w-0">
                  <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{option.label}</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {option.values.map((value) => {
                      const on = shownPicks[option.label] === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          aria-pressed={on}
                          onClick={() => change(option.label, value)}
                          className={`inline-flex h-10 items-center rounded-full border px-4 text-sm font-medium transition-colors ${focus} ${on ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground hover:bg-muted"}`}
                        >
                          {value}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>
          )}

          {measures && <FrameSize measures={measures} />}
          {product.prescription && <LensPicker onChange={changeLens} />}

          {/* Quantity and total */}
          <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-border pt-5">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Quantity</h3>
              <div className="mt-2 inline-flex items-center rounded-full border border-border">
                <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity(quantity - 1)} className={`grid size-11 place-items-center rounded-full disabled:opacity-40 ${focus}`}><Minus className="size-4" aria-hidden /></button>
                <span className="w-10 text-center text-base font-semibold tabular-nums" aria-live="polite">{quantity}</span>
                <button type="button" aria-label="Increase quantity" disabled={quantity >= MAX_QUANTITY} onClick={() => setQuantity(quantity + 1)} className={`grid size-11 place-items-center rounded-full disabled:opacity-40 ${focus}`}><Plus className="size-4" aria-hidden /></button>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Total Payable:</p>
              <p className="mt-1 text-2xl font-bold tracking-tight" data-testid="total-payable">{selected ? formatPrice(unit * quantity) : `from ${formatPrice(from.price)}`}</p>
              {selected?.was !== undefined && <p className="text-sm text-muted-foreground line-through">{formatPrice((selected.was + lens.price) * quantity)}</p>}
            </div>
          </div>


          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {cartButton("w-full")}
            <button type="button" aria-pressed={wished} onClick={() => setWished(!wished)} className={`${ghostButton} w-full`}>
              <Heart className={`size-4 ${wished ? "fill-current" : ""}`} aria-hidden /> {wished ? "Added to Wishlist" : "Add to Wishlist"}
            </button>
          </div>
          {!selected && <p className="mt-2 text-xs text-muted-foreground">Choose an option to add to cart</p>}
          {selected && !lens.ready && <p className="mt-2 text-xs text-muted-foreground">Finish your prescription details to add to cart</p>}
          {added && <p className="mt-2 text-xs text-muted-foreground" role="status">Added to your cart. <Link to="/cart" className="font-semibold text-tint hover:underline">View cart</Link></p>}

          <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
            {[
              { icon: RotateCcw, title: "Free Returns", text: "30-day money-back guarantee" },
              { icon: Truck, title: "Delivery nationwide", text: "Priced by your location" },
              { icon: ShieldCheck, title: "Quality guaranteed", text: "Premium materials, checked" },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 bg-background p-3.5">
                <Icon className="size-5 shrink-0 text-tint" aria-hidden />
                <div className="min-w-0">
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="text-xs text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6"><ShareRow product={product} /></div>
        </div>
      </div>

      {/* Description and FAQs */}
      <section className={`${container} mt-14`}>
        <div role="tablist" aria-label="Product details" className="flex gap-1 border-b border-border">
          {(["description", "faqs"] as const).map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={tab === id}
              aria-controls={`panel-${id}`}
              onClick={() => setTab(id)}
              className={`-mb-px h-12 border-b-2 px-4 text-sm font-semibold transition-colors ${focus} ${tab === id ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
            >
              {id === "description" ? "Description" : "FAQs"}
            </button>
          ))}
        </div>
        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="max-w-3xl pt-5 text-sm leading-relaxed text-foreground/85">
          {tab === "description" ? <p>{product.description}</p> : <p className="text-muted-foreground">No questions have been added for this product yet.</p>}
        </div>
      </section>

      <Similar product={product} />
      <Reviews product={product} />

      {/* Buy bar on phones */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-panel/95 px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <p className="min-w-0">
            <span className="block truncate text-xs text-muted-foreground">{product.name}</span>
            <span className="block text-lg font-bold tracking-tight">{selected ? formatPrice(unit * quantity) : `from ${formatPrice(from.price)}`}</span>
          </p>
          {cartButton("")}
        </div>
      </div>
    </main>
  );
}
