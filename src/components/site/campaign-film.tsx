import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import film from "@/assets/home/campaign-film-3.mp4.asset.json";
import poster from "@/assets/home/campaign-poster.webp.asset.json";
import { colourOption, formatPrice, getProduct, startingPrice } from "@/lib/catalog";

/**
 * The film's three scenes. Each opens wide with the headline, then at `close` the picture pushes
 * in, the headline steps back and the scene's frame slides up as a product panel.
 */
const SCENES = [
  { start: 0, close: 3.5, label: "Made by hand", frame: "test-product-featured", origin: "50% 45%" },
  { start: 6.9, close: 8.7, label: "Packed with care", frame: "test-product-featured", origin: "50% 55%" },
  { start: 10.55, close: 12.7, label: "Worn your way", frame: "gavyn-sunnies-602600", origin: "52% 32%" },
];
const HEADLINE = [
  { words: ["Made", "piece", "by", "piece."], soft: false, from: 0 },
  { words: ["Worn", "your", "way."], soft: true, from: 4 },
];

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const ease = "ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none";

/** Home top section: a short campaign film (parts assemble, the case, then a slow push-in on a photo of someone in sunglasses) with the headline and shop buttons. */
/** The film always starts by itself (the owner asked for it), rests while off screen, and has a pause button. */
export function CampaignFilm() {
  const video = useRef<HTMLVideoElement>(null);
  /** Whether the visitor wants the film running; scrolling away only rests it. */
  const wanted = useRef(false);
  const [scene, setScene] = useState(0);
  const [close, setClose] = useState(false);
  const [playing, setPlaying] = useState(false);

  const sync = () => {
    const node = video.current;
    if (!node) return;
    const time = node.currentTime;
    let index = 0;
    SCENES.forEach((entry, at) => { if (time >= entry.start) index = at; });
    setScene(index);
    setClose(time >= (SCENES[index]?.close ?? 0));
  };

  useEffect(() => {
    const node = video.current;
    if (!node) return;
    wanted.current = true;
    // The film may already be running before the page becomes interactive.
    setPlaying(!node.paused);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.some((entry) => entry.isIntersecting);
      if (visible && wanted.current) void node.play().catch(() => undefined);
      if (!visible) node.pause();
    }, { threshold: 0.15 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const node = video.current;
    if (!node) return;
    wanted.current = node.paused;
    if (node.paused) void node.play().catch(() => undefined);
    else node.pause();
  };

  const current = SCENES[scene] ?? SCENES[0];
  const frame = getProduct(current?.frame ?? "test-product-featured");
  const colours = colourOption(frame)?.values.length ?? 0;
  const facts = [
    { label: "Type", value: frame.category },
    ...(colours > 1 ? [{ label: "Colours", value: `${colours} to choose` }] : []),
    ...(frame.prescription ? [{ label: "Lenses", value: "Prescription-ready" }] : []),
  ];

  return (
    <section aria-labelledby="campaign-title" className="relative isolate overflow-hidden bg-background">
      <div className="relative mt-24 aspect-[4/5] w-full sm:aspect-video lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-[62%]">
        <div className="film-mask absolute inset-0 overflow-hidden">
          <div style={{ transformOrigin: current?.origin ?? "50% 50%" }} className={`absolute inset-0 transition-transform duration-[2200ms] ${ease} ${close ? "scale-[1.18]" : "scale-100"}`}>
            <img src={poster.url} alt="" width={1280} height={720} fetchPriority="high" decoding="async" className="absolute inset-0 size-full object-cover" />
            <video
              ref={video}
              src={film.url}
              poster={poster.url}
              muted
              autoPlay
              loop
              playsInline
              preload="auto"
              aria-label="Campaign film: the parts of a frame come together, the glasses rest in their case, then a close-up of a person lowering dark sunglasses"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onTimeUpdate={sync}
              onSeeked={sync}
              className="absolute inset-0 size-full object-cover"
            />
          </div>
        </div>

        <button type="button" onClick={toggle} aria-label={playing ? "Pause film" : "Play film"} className={`glass-chip absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full transition-[scale] active:scale-90 lg:right-8 lg:top-32 ${focus}`}>
          {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
        </button>

        {/* The frame of the current scene, sliding up as the picture pushes in. */}
        <div inert={!close} className={`absolute inset-x-3 bottom-4 z-10 transition-[translate,opacity] duration-700 sm:inset-x-6 lg:inset-x-auto lg:bottom-8 lg:right-8 lg:w-[34rem] ${ease} ${close ? "translate-y-0 opacity-100 delay-500" : "translate-y-[130%] opacity-0"}`}>
          <Link key={frame.slug} to={frame.to} className={`group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-3xl border border-border bg-card p-4 text-card-foreground shadow-(--shadow-float) lg:p-5 ${focus}`}>
            <span className="min-w-0">
              <span className="block truncate text-base font-semibold tracking-tight lg:text-lg">{frame.name}</span>
              <span className="mt-0.5 block text-sm text-muted-foreground">From {formatPrice(startingPrice(frame).price)}</span>
              <span className="mt-3 hidden gap-x-6 gap-y-1 border-t border-border pt-3 sm:flex sm:flex-wrap">
                {facts.map((fact) => (
                  <span key={fact.label} className="min-w-0">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">{fact.label}</span>
                    <span className="block text-sm font-medium">{fact.value}</span>
                  </span>
                ))}
              </span>
            </span>
            <span className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-foreground px-4 text-sm font-semibold text-background transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none">
              Shop <ArrowUpRight className="size-4" aria-hidden />
            </span>
          </Link>
        </div>
      </div>

      <div className="pointer-events-none relative mx-auto flex w-full max-w-6xl flex-col px-4 pb-10 pt-6 md:px-8 lg:h-[min(86svh,42rem)] lg:justify-center lg:pb-16 lg:pt-28">
        <div className="pointer-events-auto max-w-xl lg:max-w-[27rem]">
          <div className={`transition-[opacity,translate] duration-700 ${ease} ${close ? "lg:-translate-x-6 lg:opacity-0" : ""}`}>
            <p key={scene} className="anim-swap flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              <span aria-hidden className="h-px w-8 bg-gold/60" />
              {current?.label}
            </p>
            <h1 id="campaign-title" className="mt-4 text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-[3.75rem]">
              {HEADLINE.map((line) => (
                <span key={line.words[0]} className={line.soft ? "text-foreground/55" : undefined}>
                  {line.words.map((text, at) => (
                    <span key={text}><span className="inline-block overflow-hidden pb-[0.08em] align-bottom"><span key={scene} style={{ "--i": line.from + at } as CSSProperties} className="anim-rise inline-block">{text}</span></span>{" "}</span>
                  ))}
                </span>
              ))}
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">Quality lenses, fashionable frames, and expert prescriptions.</p>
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
