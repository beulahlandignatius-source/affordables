import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import film from "@/assets/home/hero-worn.mp4.asset.json";
import poster from "@/assets/home/hero-worn-poster.webp.asset.json";
import manThinker from "@/assets/home/hero-man-thinker.webp.asset.json";
import manTrench from "@/assets/home/hero-man-trench.webp.asset.json";
import manWrap from "@/assets/home/hero-man-wrap.webp.asset.json";
import wornBold from "@/assets/home/hero-worn-bold.webp.asset.json";
import wornGolden from "@/assets/home/hero-worn-golden.webp.asset.json";
import wornPink from "@/assets/home/hero-worn-pink.webp.asset.json";
import wornSquare from "@/assets/home/hero-worn-square.webp.asset.json";
import { formatPrice, getProduct, startingPrice, colourOption } from "@/lib/catalog";

/**
 * The film's scenes (one today: the worn close-up; the making and case scenes moved to order tracking).
 * A scene opens wide with the headline, then at `close` the picture pushes in and the scene's frame
 * slides up as a product panel. `origin` is where the push-in aims.
 */
const SCENES = [
  { start: 0, close: 1.7, label: "Worn your way", frame: "gavyn-sunnies-602600", origin: "52% 32%" },
];

/**
 * Portraits shown after the film, one at a time. `at` is the point of the photo kept in view on
 * every screen shape (the face and frames) and where the slow push-in aims.
 */
const STILLS = [
  { src: wornSquare.url, width: 736, height: 1104, at: "45% 30%", label: "Bold and clear", frame: "test-product-featured", alt: "Woman with a sleek ponytail wearing bold black square glasses" },
  { src: manThinker.url, width: 736, height: 920, at: "52% 34%", label: "Sharp at work", frame: "test-product-alpha", alt: "Man in a dark suit wearing black glasses, hand on his chin" },
  { src: wornPink.url, width: 736, height: 1102, at: "55% 42%", label: "Colour your day", frame: "gavyn-sunnies-602600", alt: "Woman in a pink knit wearing dark sunglasses with rose lenses" },
  { src: manTrench.url, width: 736, height: 981, at: "42% 32%", label: "Easy confidence", frame: "quavo-frames-824191", alt: "Man in a trench coat wearing dark tinted glasses" },
  { src: wornGolden.url, width: 735, height: 1105, at: "48% 34%", label: "Golden hour", frame: "test-product-beta", alt: "Woman in warm evening light wearing oversized black square glasses" },
  { src: manWrap.url, width: 736, height: 920, at: "45% 32%", label: "Turn every head", frame: "gavyn-sunnies-602600", alt: "Man resting his face in his hands, wearing silver wraparound sunglasses" },
  { src: wornBold.url, width: 736, height: 676, at: "52% 40%", label: "Made to be noticed", frame: "quavo-frames-824191", alt: "Woman wearing large black statement glasses" },
];
/** How long each portrait stays, and when its push-in starts. */
const STILL_MS = 5200;
const STILL_CLOSE_MS = 1500;

const HEADLINE = [
  { words: ["See", "clearly."], soft: false, from: 0 },
  { words: ["Look", "unforgettable."], soft: true, from: 2 },
];

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const ease = "ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none";

/**
 * Home top section: a short campaign film (a push-in on someone in sunglasses), then seven portraits that each drift in and push in, then the film again.
 * It starts by itself (the owner asked for it), rests while off screen, and has a pause button.
 * On phones the words sit over the lower, faded part of the picture; from `lg` they sit beside it.
 */
export function CampaignFilm() {
  const video = useRef<HTMLVideoElement>(null);
  /** Whether the visitor wants motion; scrolling away only rests it. */
  const [running, setRunning] = useState(true);
  const [visible, setVisible] = useState(true);
  /** Which portrait is showing; -1 while the film plays. */
  const [still, setStill] = useState(-1);
  const [scene, setScene] = useState(0);
  const [close, setClose] = useState(false);

  const sync = () => {
    const node = video.current;
    if (!node || still >= 0) return;
    const time = node.currentTime;
    let index = 0;
    SCENES.forEach((entry, at) => { if (time >= entry.start) index = at; });
    setScene(index);
    setClose(time >= (SCENES[index]?.close ?? 0));
  };

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    const observer = new IntersectionObserver((entries) => setVisible(entries.some((entry) => entry.isIntersecting)), { threshold: 0.15 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // The film runs only while it is the picture on show, wanted and on screen.
  useEffect(() => {
    const node = video.current;
    if (!node) return;
    if (still < 0 && running && visible) void node.play().catch(() => undefined);
    else node.pause();
  }, [still, running, visible]);

  // A portrait opens wide, pushes in, then hands over to the next one, or back to the film.
  useEffect(() => {
    if (still < 0 || !running || !visible) return;
    const push = window.setTimeout(() => setClose(true), STILL_CLOSE_MS);
    const next = window.setTimeout(() => {
      setClose(false);
      if (still + 1 < STILLS.length) return setStill(still + 1);
      const node = video.current;
      if (node) node.currentTime = 0;
      setScene(0);
      setStill(-1);
    }, STILL_MS);
    return () => { window.clearTimeout(push); window.clearTimeout(next); };
  }, [still, running, visible]);

  const filmEnded = () => {
    const node = video.current;
    // Visitors who prefer less motion keep the one film; nothing swaps on a timer for them.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (node) { node.currentTime = 0; void node.play().catch(() => undefined); }
      return;
    }
    setClose(false);
    setStill(0);
  };

  const portrait = still >= 0 ? STILLS[still] : undefined;
  const current = SCENES[scene] ?? SCENES[0];
  const label = portrait?.label ?? current?.label ?? "";
  const frame = getProduct(portrait?.frame ?? current?.frame ?? "test-product-featured");
  const colours = colourOption(frame)?.values.length ?? 0;
  const facts = [
    { label: "Type", value: frame.category },
    ...(colours > 1 ? [{ label: "Colours", value: `${colours} to choose` }] : []),
    ...(frame.prescription ? [{ label: "Lenses", value: "Prescription-ready" }] : []),
  ];
  /** Swaps the small label whenever the picture changes; the headline stays put so it can always be read. */
  const beat = still >= 0 ? `still-${still}` : `scene-${scene}`;
  const shopPill = "inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-foreground px-4 text-sm font-semibold text-background transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none";

  return (
    <section aria-labelledby="campaign-title" className="relative isolate overflow-hidden bg-background">
      <div className="absolute inset-x-0 top-0 h-[34rem] sm:h-[40rem] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-auto lg:w-[62%]">
        <div className="film-mask absolute inset-0 overflow-hidden">
          <div style={{ transformOrigin: portrait?.at ?? current?.origin ?? "50% 50%" }} className={`absolute inset-0 transition-transform duration-[2200ms] ${ease} ${close ? "scale-[1.18]" : "scale-100"}`}>
            <img src={poster.url} alt="" width={1280} height={720} fetchPriority="high" decoding="async" className="absolute inset-0 size-full object-cover" />
            <video
              ref={video}
              src={film.url}
              poster={poster.url}
              muted
              autoPlay
              playsInline
              preload="auto"
              aria-label="Campaign film: a slow close-up of a person lowering dark sunglasses"
              onTimeUpdate={sync}
              onSeeked={sync}
              onEnded={filmEnded}
              className="absolute inset-0 size-full object-cover"
            />
            {STILLS.map((entry, index) => (
              <img
                key={entry.src}
                src={entry.src}
                alt={index === still ? entry.alt : ""}
                aria-hidden={index !== still}
                width={entry.width}
                height={entry.height}
                fetchPriority="low"
                decoding="async"
                style={{ objectPosition: entry.at }}
                className={`absolute inset-0 size-full object-cover transition-[opacity,scale] duration-[1100ms] ${ease} ${index === still ? "scale-100 opacity-100" : "scale-[1.08] opacity-0"}`}
              />
            ))}
          </div>
        </div>
        {/* Keeps the words readable where they sit over the picture on phones. */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-background from-25% via-background/80 via-60% to-transparent lg:hidden" />

        <button type="button" onClick={() => setRunning((value) => !value)} aria-label={running ? "Pause film" : "Play film"} className={`glass-chip absolute right-3 top-28 z-10 grid size-10 place-items-center rounded-full transition-[scale] active:scale-90 lg:right-8 lg:top-32 ${focus}`}>
          {running ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
        </button>

        {/* From laptops up: the frame on show slides up as the picture pushes in. */}
        <div inert={!close} className={`absolute bottom-8 right-8 z-10 hidden w-[34rem] transition-[translate,opacity] duration-700 lg:block ${ease} ${close ? "translate-y-0 opacity-100 delay-500" : "translate-y-[130%] opacity-0"}`}>
          <Link key={frame.slug} to={frame.to} className={`group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-3xl border border-border bg-card p-5 text-card-foreground shadow-(--shadow-float) ${focus}`}>
            <span className="min-w-0">
              <span className="block truncate text-lg font-semibold tracking-tight">{frame.name}</span>
              <span className="mt-0.5 block text-sm text-muted-foreground">From {formatPrice(startingPrice(frame).price)}</span>
              <span className="mt-3 flex flex-wrap gap-x-6 gap-y-1 border-t border-border pt-3">
                {facts.map((fact) => (
                  <span key={fact.label} className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{fact.label}</span>
                    <span className="block text-sm font-medium">{fact.value}</span>
                  </span>
                ))}
              </span>
            </span>
            <span className={shopPill}>Shop <ArrowUpRight className="size-4" aria-hidden /></span>
          </Link>
        </div>
      </div>

      <div className="pointer-events-none relative mx-auto flex w-full max-w-6xl flex-col px-4 pb-10 pt-[19.5rem] sm:pt-[24rem] md:px-8 lg:h-[min(86svh,42rem)] lg:justify-center lg:pb-16 lg:pt-28">
        <div className="pointer-events-auto max-w-xl lg:max-w-[27rem]">
          <div className={`transition-[opacity,translate] duration-700 ${ease} ${close ? "lg:-translate-x-6 lg:opacity-0" : ""}`}>
            <p key={beat} className="anim-swap flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              <span aria-hidden className="h-px w-8 bg-gold/60" />
              {label}
            </p>
            <h1 id="campaign-title" className="mt-4 text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-[3.75rem]">
              {HEADLINE.map((line) => (
                <span key={line.words[0]} className={`block ${line.soft ? "text-foreground/65" : ""}`}>
                  {line.words.map((text, at) => (
                    <span key={text}><span className="inline-block overflow-hidden pb-[0.12em] align-bottom"><span style={{ "--i": line.from + at } as CSSProperties} className="anim-rise inline-block">{text}</span></span>{" "}</span>
                  ))}
                </span>
              ))}
            </h1>
            {/* On phones the frame on show takes the place of this line while the picture pushes in. */}
            <div className="relative mt-5 max-w-md">
              <p className={`text-base leading-relaxed text-foreground/80 transition-opacity duration-500 md:text-lg ${ease} ${close ? "opacity-0 lg:opacity-100" : ""}`}>Frames you’ll love wearing and lenses made for your eyes, at prices that leave room for a second pair. Delivered anywhere in Ghana.</p>
              <Link key={frame.slug} to={frame.to} inert={!close} className={`group absolute inset-x-0 top-0 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-border bg-card p-3 pl-4 text-card-foreground shadow-(--shadow-float) transition-[opacity,translate] duration-500 lg:hidden ${ease} ${close ? "translate-y-0 opacity-100 delay-300" : "translate-y-3 opacity-0"} ${focus}`}>
                <span className="min-w-0">
                  <span className="block truncate text-base font-semibold tracking-tight">{frame.name}</span>
                  <span className="block text-sm text-muted-foreground">From {formatPrice(startingPrice(frame).price)}</span>
                </span>
                <span className={shopPill}>Shop <ArrowUpRight className="size-4" aria-hidden /></span>
              </Link>
            </div>
          </div>
          <div style={{ "--i": 2 } as CSSProperties} className="anim-rise mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
            <Link to="/store" className={`inline-flex h-12 items-center justify-center rounded-full bg-gold px-4 text-center text-[13px] font-semibold leading-tight text-panel transition-transform hover:-translate-y-0.5 active:scale-[0.97] motion-reduce:transition-none sm:px-6 sm:text-sm ${focus}`}>Shop Women’s Eyewear</Link>
            <Link to="/store" className={`inline-flex h-12 items-center justify-center rounded-full border border-border bg-card px-4 text-center text-[13px] font-semibold leading-tight text-card-foreground transition-[background-color,scale] hover:bg-muted active:scale-[0.97] sm:px-6 sm:text-sm ${focus}`}>Shop Men’s Eyewear</Link>
            <Link to="/store" className={`group col-span-2 inline-flex h-12 items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold text-foreground/85 hover:text-foreground sm:justify-start ${focus}`}>
              Explore Collection <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
