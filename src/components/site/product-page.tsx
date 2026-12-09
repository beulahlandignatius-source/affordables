import { useCallback, useEffect, useRef, useState, type MouseEvent, type TouchEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Flag, Heart, ImageOff, Link2, Minus, Plus, RotateCcw, ShieldCheck, ShoppingCart, ThumbsDown, ThumbsUp, Truck } from "lucide-react";
import { ProductCard } from "@/components/site/product-card";
import { FrameSize, LensPicker } from "@/components/site/lens-picker";
import { MAX_QUANTITY } from "@/lib/cart";
import { addToCart as flyToCart } from "@/lib/fly";
import { useWishlist } from "@/hooks/use-wishlist";
import { recordView } from "@/lib/shopper";
import { frameMeasures, type LensChoice } from "@/lib/lenses";
import { COLOUR_LABELS, SWATCHES, choosePick, discountPercent, formatPrice, getProduct, matchingVariants, startingPrice, type Product, type ProductReview } from "@/lib/catalog";

const container = "mx-auto w-full max-w-7xl min-[1700px]:max-w-[90rem] px-4 md:px-8";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const primaryButton = `inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 active:scale-[0.97] disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 ${focus}`;
const ghostButton = `inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted ${focus}`;

/** A rating as a plain number out of five. */
function Rating({ value, className = "text-xs" }: { value: number; className?: string }) {
  return (
    <span role="img" aria-label={`Rated ${value.toFixed(1)} out of 5`} className={`inline-flex items-baseline gap-1 rounded-full bg-gold/15 px-2.5 py-0.5 font-bold tabular-nums text-gold ${className}`}>
      {value.toFixed(1)}<span className="font-medium text-gold/90">/ 5</span>
    </span>
  );
}

/** `show` is the photo to jump to, set when the shopper picks a colour; swiping, the arrows and the small photos move freely after that. */
function Gallery({ product, show }: { product: Product; show?: string }) {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<number | null>(null);
  const count = product.images.length;
  const image = product.images[index] ?? product.images[0];
  const step = (by: number) => setIndex((index + by + count) % count);
  useEffect(() => {
    const wanted = product.images.findIndex((entry) => entry.src === show);
    if (wanted >= 0) setIndex(wanted);
  }, [product, show]);
  const onTouchStart = (event: TouchEvent) => { touchStart.current = event.touches[0]?.clientX ?? null; };
  const onTouchEnd = (event: TouchEvent) => {
    const from = touchStart.current;
    const to = event.changedTouches[0]?.clientX;
    touchStart.current = null;
    if (count < 2 || from === null || to === undefined || Math.abs(to - from) < 40) return;
    step(to < from ? 1 : -1);
  };
  const arrow = `glass-chip absolute top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full transition-[background-color,scale] hover:bg-muted active:scale-90 ${focus}`;
  return (
    <div className="min-w-0 lg:sticky lg:top-36 lg:self-start">
      <div onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} data-fly-source className="group/gallery relative aspect-square touch-pan-y overflow-hidden rounded-[2rem] border border-border bg-muted">
        {image ? (
          <img key={image.src} src={image.src} alt={product.name} width={image.width} height={image.height} fetchPriority="high" decoding="async" className="anim-swap size-full object-cover transition-transform duration-[900ms] ease-out group-hover/gallery:scale-[1.05] motion-reduce:transition-none" />
        ) : (
          <div className="grid size-full place-items-center text-muted-foreground">
            <span className="flex flex-col items-center gap-3 text-sm"><ImageOff className="size-10" aria-hidden /> No product image available</span>
          </div>
        )}
        {product.badge && <span className="glass-chip absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold">{product.badge}</span>}
        {count > 1 && (
          <>
            <button type="button" aria-label="Previous image" onClick={() => step(-1)} className={`${arrow} left-3`}><ChevronLeft className="size-5" aria-hidden /></button>
            <button type="button" aria-label="Next image" onClick={() => step(1)} className={`${arrow} right-3`}><ChevronRight className="size-5" aria-hidden /></button>
            <span className="glass-chip absolute bottom-4 right-4 rounded-full px-3 py-1 text-xs font-semibold tabular-nums">{index + 1} / {count}</span>
          </>
        )}
      </div>
      {count > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto p-1">
          {product.images.map((thumb, position) => (
            <button
              key={`${thumb.src}-${position}`}
              type="button"
              aria-label={`${product.name} - image ${position + 1}`}
              aria-current={position === index}
              onClick={() => setIndex(position)}
              className={`size-18 shrink-0 overflow-hidden rounded-2xl border-2 bg-muted transition-[border-color,opacity,scale] duration-300 motion-reduce:transition-none ${position === index ? "scale-100 border-primary" : "scale-95 border-transparent opacity-60 hover:opacity-100"} ${focus}`}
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
    <article className="rounded-3xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <Rating value={review.rating} />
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
          <p className="mt-1 inline-flex items-center gap-2 text-sm text-muted-foreground">{reviews.length > 0 && <Rating value={average} />} {reviews.length} {reviews.length === 1 ? "review" : "reviews"}</p>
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
          <div className="rounded-3xl border border-border bg-card p-5 lg:self-start">
            <p className="text-5xl font-bold tracking-tight">{average.toFixed(1)}</p>
            <p className="mt-1 text-sm text-muted-foreground">out of 5 · {reviews.length} {reviews.length === 1 ? "review" : "reviews"}</p>
            <h4 className="mt-5 text-sm font-semibold">Rating Distribution</h4>
            <ul className="mt-2 flex flex-col gap-1.5">
              {[5, 4, 3, 2, 1].map((stars) => {
                const count = reviews.filter((review) => Math.round(review.rating) === stars).length;
                return (
                  <li key={stars} className="grid grid-cols-[3.5rem_minmax(0,1fr)_1.5rem] items-center gap-2 text-xs text-muted-foreground">
                    <span>{stars} of 5</span>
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
  /** With colour as the only choice the first colour starts selected; with more to choose (size too) nothing is preselected. */
  const preselected = product.options.filter((option) => option.values.length > 1).length <= 1 ? product.variants[0] : only;
  const [picks, setPicks] = useState<Record<string, string>>(preselected?.picks ?? {});
  const [quantity, setQuantity] = useState(1);
  const [lens, setLens] = useState<{ choice?: LensChoice; ready: boolean; price: number }>({ ready: true, price: 0 });
  const changeLens = useCallback((choice: LensChoice | undefined, ready: boolean, price: number) => {
    setLens(choice ? { choice, ready, price } : { ready, price });
    setAdded(false);
  }, []);
  const wishlist = useWishlist();
  const wished = wishlist.has(product.slug);
  // Opening a product puts it in the shopper's "Recently viewed".
  useEffect(() => recordView(product.slug), [product.slug]);
  const [added, setAdded] = useState(false);
  const [tab, setTab] = useState<"description" | "faqs">("description");

  const matching = matchingVariants(product, picks);
  const selected = matching.length === 1 ? matching[0] : undefined;
  const shownPicks = selected?.picks ?? picks;
  const from = startingPrice(product);
  /** Price of one pair with the chosen lenses. */
  const unit = selected ? selected.price + lens.price : 0;
  const measures = frameMeasures(shownPicks);
  /** Options with a real choice become buttons; the rest are plain facts about the frame. */
  const choices = product.options.filter((option) => option.values.length > 1);
  const facts: [string, string][] = [
    ["Category", product.category],
    ...product.options.filter((option) => option.values.length === 1).map((option): [string, string] => [option.label, option.values[0] ?? ""]),
    ["Product code", selected?.sku ?? "Choose an option"],
  ];
  const pickedColour = COLOUR_LABELS.map((label) => shownPicks[label]).find((value) => value !== undefined);
  const colourPhoto = pickedColour === undefined ? undefined : product.colourPhotos?.[pickedColour];
  const change = (label: string, value: string) => { setPicks(choosePick(product, picks, label, value)); setAdded(false); };

  const addToCart = (event: MouseEvent<HTMLButtonElement>) => {
    if (!selected || !lens.ready) return;
    const line = { slug: product.slug, sku: selected.sku, quantity };
    // The chosen colour's photo flies from the gallery, or from the button when the gallery is out of view.
    if (flyToCart(lens.choice ? { ...line, lens: lens.choice } : line, document.querySelector("[data-fly-source]"), event.currentTarget)) setAdded(true);
  };

  const cartButton = (className: string) => (
    <button type="button" disabled={!selected || !lens.ready} onClick={addToCart} className={`${primaryButton} ${className}`}>
      {added ? <Check className="anim-pop size-4" aria-hidden /> : <ShoppingCart className="size-4" aria-hidden />} {added ? "Added to Cart" : "Add to Cart"}
    </button>
  );

  return (
    <main className="site-shell bg-background pb-32 pt-24 text-foreground md:pt-28 lg:pb-24">
      <nav aria-label="Breadcrumb" className={`${container} flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground`}>
        <Link to="/" className="hover:text-foreground">Home</Link><ChevronRight className="size-3" aria-hidden />
        <Link to="/store" className="hover:text-foreground">Shop</Link><ChevronRight className="size-3" aria-hidden />
        <span className="min-w-0 truncate text-foreground">{product.name}</span>
      </nav>

      <div className={`${container} mt-4 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14`}>
        <Gallery product={product} {...(colourPhoto ? { show: colourPhoto.src } : {})} />

        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-tint">{[product.brand, product.group].filter(Boolean).join(" · ")}</p>
          <h1 className="mt-2 text-3xl font-semibold leading-[1.08] tracking-[-0.03em] md:text-[2.75rem]">{product.name}</h1>

          {/* Price */}
          <div key={selected?.sku ?? "from"} className="anim-swap mt-4 flex flex-wrap items-end gap-x-3 gap-y-1">
            {!selected && <span className="pb-1 text-sm text-muted-foreground">from</span>}
            <span className="text-3xl font-bold tracking-tight md:text-4xl">{formatPrice(selected?.price ?? from.price)}</span>
            {selected?.was !== undefined && (
              <>
                <span className="pb-1 text-base text-muted-foreground line-through">{formatPrice(selected.was)}</span>
                <span className="mb-1.5 rounded-full bg-gold px-2 py-0.5 text-xs font-bold text-panel">-{discountPercent(selected.price, selected.was)}%</span>
              </>
            )}
          </div>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">{product.summary}</p>

          {/* Facts about the frame */}
          <dl className="mt-6 grid gap-x-10 border-t border-border text-sm sm:grid-cols-2">
            {facts.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-4 border-b border-border py-2.5">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="min-w-0 truncate text-right font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          {product.variants.length > 1 && !selected && <p className="mt-3 text-xs text-muted-foreground">{matching.length} of {product.variants.length} versions match your choice so far.</p>}

          {/* Options */}
          {choices.length > 0 && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {choices.map((option) => (
                <fieldset key={option.label} className="min-w-0">
                  <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{option.label}</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {option.values.map((value) => {
                      const on = shownPicks[option.label] === value;
                      const paint = COLOUR_LABELS.includes(option.label) ? SWATCHES[value] : undefined;
                      return (
                        <button
                          key={value}
                          type="button"
                          aria-pressed={on}
                          onClick={() => change(option.label, value)}
                          className={`inline-flex h-10 items-center rounded-full border px-4 text-sm font-medium transition-[background-color,border-color,color,scale] duration-300 active:scale-95 ${focus} ${on ? "border-primary bg-primary text-primary-foreground" : "border-border text-foreground hover:bg-muted"}`}
                        >
                          {paint && <span aria-hidden style={{ backgroundColor: paint }} className="-ml-1.5 mr-2 block size-5 rounded-full border border-foreground/25" />}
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
            {wishlist.ready && !wishlist.signedIn ? (
              <Link to="/auth" search={{ next: product.to }} className={`${ghostButton} w-full`}><Heart className="size-4" aria-hidden /> Sign in to save</Link>
            ) : (
              <button type="button" aria-pressed={wished} disabled={!wishlist.ready} onClick={() => wishlist.toggle(product.slug, !wished)} className={`${ghostButton} w-full`}>
                <Heart key={String(wished)} className={`size-4 ${wished ? "anim-pop fill-gold text-gold" : ""}`} aria-hidden /> {wished ? "Added to Wishlist" : "Add to Wishlist"}
              </button>
            )}
          </div>
          {!selected && <p className="mt-2 text-xs text-muted-foreground">Choose an option to add to cart</p>}
          {selected && !lens.ready && <p className="mt-2 text-xs text-muted-foreground">Finish your prescription details to add to cart</p>}
          {added && <p className="mt-2 text-xs text-muted-foreground" role="status">Added to your cart. <Link to="/cart" className="font-semibold text-tint hover:underline">View cart</Link></p>}

          <ul className="mt-6 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-3">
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
        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="max-w-3xl pt-6 text-base leading-relaxed text-foreground/85">
          {tab === "description" ? <p key="description" className="anim-swap">{product.description}</p> : <p key="faqs" className="anim-swap text-muted-foreground">No questions have been added for this product yet.</p>}
        </div>
      </section>

      <Similar product={product} />
      <Reviews product={product} />

      {/* Buy bar on phones */}
      <div className="glass-bar fixed inset-x-0 bottom-0 z-30 border-t border-border px-4 py-3 lg:hidden">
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
