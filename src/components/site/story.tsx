import { useEffect, useRef, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import manCoat from "@/assets/home/shop-man-coat.webp.asset.json";
import manReach from "@/assets/home/shop-man-reach.webp.asset.json";
import manThinker from "@/assets/home/hero-man-thinker.webp.asset.json";
import wornGolden from "@/assets/home/hero-worn-golden.webp.asset.json";
import wornPink from "@/assets/home/hero-worn-pink.webp.asset.json";
import wornSquare from "@/assets/home/hero-worn-square.webp.asset.json";
import { usePeek } from "@/components/site/product-peek";
import { formatPrice, getProduct, startingPrice } from "@/lib/catalog";

/** Each chapter: a large portrait (slow layer), a smaller photo (middle layer), a product from the shop (fast layer) and two headline lines. */
const CHAPTERS = [
  { lines: ["Made to be", "noticed."], text: "Bold shapes that frame your face before you say a word.", back: wornGolden.url, backAt: "50% 30%", backAlt: "Woman in warm evening light wearing oversized black glasses", side: wornPink.url, sideAt: "55% 35%", frame: "test-product-beta" },
  { lines: ["Sharp from", "every angle."], text: "Dark lenses, clean lines, and a fit that stays put all day.", back: manCoat.url, backAt: "50% 22%", backAlt: "Man in a black coat wearing black sunglasses", side: manThinker.url, sideAt: "52% 30%", frame: "gavyn-sunnies-602600" },
  { lines: ["Yours,", "every day."], text: "Light frames with your own lenses, made for work, weekends and everything between.", back: wornSquare.url, backAt: "45% 28%", backAlt: "Woman with a sleek ponytail wearing bold black square glasses", side: manReach.url, sideAt: "45% 25%", frame: "test-product-featured" },
];

const clamp = (value: number) => Math.min(1, Math.max(0, value));

function Chapter({ chapter, index }: { chapter: (typeof CHAPTERS)[number]; index: number }) {
  const product = getProduct(chapter.frame);
  const peek = usePeek(product);
  const photo = product.cardImage ?? product.images[0];
  const { price } = startingPrice(product);
  return (
    <article data-story-chapter data-deep style={{ "--in": index === 0 ? 1 : 0, "--out": 0, zIndex: index } as CSSProperties} className={`absolute inset-0 overflow-hidden bg-panel text-panel-foreground motion-reduce:relative motion-reduce:h-[88svh] ${index === 0 ? "" : "story-wipe"}`}>
      {/* Slow layer: the portrait */}
      <div className="story-back absolute inset-0 lg:left-auto lg:w-[60%]">
        <img src={chapter.back} alt={chapter.backAlt} width={736} height={1104} loading="lazy" decoding="async" style={{ objectPosition: chapter.backAt }} className="size-full object-cover" />
      </div>
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-panel via-panel/55 to-panel/10 lg:bg-linear-to-r lg:from-panel lg:via-panel/80 lg:to-transparent" />

      {/* Middle layer: a second photo, moving faster than the portrait */}
      <div aria-hidden className="story-mid absolute right-4 top-24 w-[30%] max-w-36 overflow-hidden rounded-3xl border border-panel-foreground/20 shadow-float sm:max-w-44 lg:left-[50%] lg:right-auto lg:top-[14%] lg:w-[14%] lg:max-w-none">
        <img src={chapter.side} alt="" width={736} height={920} loading="lazy" decoding="async" style={{ objectPosition: chapter.sideAt }} className="aspect-[3/4] size-full object-cover" />
      </div>

      <div className="absolute inset-x-0 bottom-0 mx-auto grid w-full max-w-6xl min-[1700px]:max-w-7xl gap-5 px-5 pb-10 md:px-8 lg:inset-y-0 lg:content-center lg:pb-0">
        <p className="story-fade text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">Chapter 0{index + 1} / 0{CHAPTERS.length}</p>
        <h3 className="text-[3.1rem] font-semibold leading-[0.95] tracking-[-0.045em] sm:text-7xl lg:max-w-[46%] lg:text-[4.5rem] xl:text-[5.5rem]">
          <span className="story-line-a block">{chapter.lines[0]}</span>
          <span className="story-line-b block text-tint">{chapter.lines[1]}</span>
        </h3>
        <p className="story-fade max-w-xs text-sm leading-relaxed text-panel-foreground/80 md:text-base lg:max-w-sm">{chapter.text}</p>

        {/* Fast layer: the frame itself, straight from the shop */}
        <Link to={product.to} onClick={peek} className="story-float group grid w-full max-w-xs grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-3xl border border-border bg-card p-2 pr-3 text-foreground shadow-float focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:absolute lg:bottom-[14%] lg:right-[6%] lg:w-72">
          <span className="size-20 overflow-hidden rounded-2xl bg-muted lg:size-24">{photo && <img src={photo.src} alt="" width={photo.width} height={photo.height} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 group-hover:scale-110 motion-reduce:transition-none" />}</span>
          <span className="min-w-0">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Shop this frame</span>
            <span className="mt-0.5 block truncate text-sm font-semibold">{product.name}</span>
            <span className="block text-sm font-bold tabular-nums">{formatPrice(price)}</span>
          </span>
          <span aria-hidden className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none"><ArrowUpRight className="size-4" /></span>
        </Link>
      </div>
    </article>
  );
}

/**
 * Scroll story: the stage stays put while the page scrolls through it; each chapter wipes in over the last,
 * and its portrait, second photo, product and headline move at different speeds. Under reduced motion the
 * chapters are simply stacked.
 */
export function Story() {
  const track = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = track.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const chapters = Array.from(node.querySelectorAll<HTMLElement>("[data-story-chapter]"));
    let frame = 0;
    const write = () => {
      frame = 0;
      const box = node.getBoundingClientRect();
      const view = window.innerHeight;
      if (box.bottom < -view || box.top > view * 2) return;
      const travel = Math.max(1, box.height - view);
      const at = clamp(-box.top / travel) * (chapters.length - 1);
      // The first chapter drifts into place while the section scrolls up into view.
      const arrive = clamp(1 - box.top / view);
      chapters.forEach((chapter, index) => {
        chapter.style.setProperty("--in", String(index === 0 ? arrive : clamp(at - index + 1)));
        chapter.style.setProperty("--out", String(clamp(at - index)));
      });
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(write); };
    write();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); window.cancelAnimationFrame(frame); };
  }, []);
  return (
    <section ref={track} aria-labelledby="story-title" style={{ "--chapters": CHAPTERS.length } as CSSProperties} className="relative mt-14 h-[calc(var(--chapters)*100svh)] motion-reduce:h-auto md:mt-24">
      <h2 id="story-title" className="sr-only">The Affordables look, in three chapters</h2>
      <div className="sticky top-0 h-svh overflow-hidden motion-reduce:static motion-reduce:h-auto">
        {CHAPTERS.map((chapter, index) => <Chapter key={chapter.frame} chapter={chapter} index={index} />)}
      </div>
    </section>
  );
}
