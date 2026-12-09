import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Pause, Play } from "lucide-react";
import { discountPercent, formatPrice, startingPrice, type Product } from "@/lib/catalog";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const TONES = ["var(--tone-1)", "var(--tone-2)", "var(--tone-3)", "var(--tone-4)", "var(--tone-5)"];

/** Shop front slider: one colour card per product; it moves on by itself and can be swiped or paused. */
export function ShowcaseSlider({ products }: { products: Product[] }) {
  const row = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  const go = (index: number) => {
    const list = row.current;
    const card = list?.children[index];
    if (!list || !(card instanceof HTMLElement)) return;
    list.scrollTo({ left: card.offsetLeft - list.offsetLeft, behavior: "smooth" });
  };

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => go((active + 1) % products.length), 3600);
    return () => window.clearInterval(timer);
  }, [playing, active, products.length]);

  const onScroll = () => {
    const list = row.current;
    if (!list) return;
    let nearest = 0;
    let best = Infinity;
    Array.from(list.children).forEach((child, index) => {
      if (!(child instanceof HTMLElement)) return;
      const distance = Math.abs(child.offsetLeft - list.offsetLeft - list.scrollLeft);
      if (distance < best) { best = distance; nearest = index; }
    });
    setActive(nearest);
  };

  return (
    <div className="relative min-w-0 overflow-hidden rounded-3xl border border-border bg-card py-4 md:py-5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 md:px-5">
        <p className="truncate text-sm font-semibold tracking-tight md:text-base">Trending this week</p>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {products.map((product, index) => (
              <button key={product.slug} type="button" aria-label={`Show ${product.name}`} aria-current={index === active ? "true" : undefined} onClick={() => go(index)} className={`grid h-8 place-items-center px-0.5 ${focus}`}>
                <span className={`block h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${index === active ? "w-5 bg-brand-bright" : "w-1.5 bg-foreground/25"}`} />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Pause the slider" : "Play the slider"} className={`grid size-8 place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-muted ${focus}`}>
            {playing ? <Pause className="size-3.5" aria-hidden /> : <Play className="size-3.5" aria-hidden />}
          </button>
        </div>
      </div>
      <ol ref={row} onScroll={onScroll} className="relative mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-1 [scrollbar-width:none] md:scroll-px-5 md:px-5">
        {products.map((product, index) => {
          const image = product.cardImage ?? product.images[0];
          const { price, was } = startingPrice(product);
          const on = index === active;
          return (
            <li key={product.slug} className="w-[78%] shrink-0 snap-start sm:w-[19rem]">
              <Link
                to={product.to}
                style={{ "--tone": TONES[index % TONES.length] } as CSSProperties}
                className={`group relative block h-52 overflow-hidden rounded-3xl bg-(--tone) p-4 text-brand-foreground transition-[transform,opacity] duration-500 ease-out motion-reduce:transition-none md:h-56 lg:h-[17rem] ${on ? "" : "scale-[0.94] opacity-70"} ${focus}`}
              >
                <span aria-hidden className="absolute -right-10 -top-10 size-40 rounded-full bg-brand-foreground/10" />
                <span className="relative block max-w-[62%]">
                  <span className="block text-lg font-bold leading-tight tracking-tight">{product.name}</span>
                  <span className="mt-1.5 flex flex-wrap items-baseline gap-x-2 text-sm">
                    <span className="font-semibold">{formatPrice(price)}</span>
                    {was !== undefined && <span className="text-xs line-through opacity-75">{formatPrice(was)}</span>}
                    {was !== undefined && <span className="rounded-md bg-brand-foreground px-1.5 py-0.5 text-[11px] font-bold text-background">-{discountPercent(price, was)}%</span>}
                  </span>
                </span>
                <span className="absolute bottom-4 left-4 inline-flex h-9 items-center gap-1.5 rounded-full bg-brand-foreground px-3.5 text-xs font-semibold text-background">
                  Shop now <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden />
                </span>
                {image && (
                  <img
                    src={image.src}
                    alt=""
                    width={image.width}
                    height={image.height}
                    loading={index < 2 ? "eager" : "lazy"}
                    decoding="async"
                    className={`absolute -bottom-3 -right-3 size-36 rounded-3xl border-4 border-brand-foreground/25 object-cover shadow-float transition-transform duration-500 ease-out motion-reduce:transition-none md:size-40 ${on ? "-rotate-6 group-hover:-rotate-3 group-hover:scale-105" : "translate-x-4 rotate-3"}`}
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
