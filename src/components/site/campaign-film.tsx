import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import film from "@/assets/home/campaign-film-2.mp4.asset.json";
import poster from "@/assets/home/campaign-poster.webp.asset.json";
import { formatPrice, getProduct, startingPrice } from "@/lib/catalog";

/** The film's three scenes and the second each one starts at. */
const SCENES = [
  { start: 0, label: "Crafted", line: "Every piece comes together" },
  { start: 6.9, label: "Cased", line: "Kept safe on the way to you" },
  { start: 11.05, label: "Worn", line: "Then it becomes yours" },
];
const LENGTH = 18.2;
/** From this second the film shows the second look (the sunglasses). */
const SECOND_FRAME_AT = 14.5;
const FRAMES = ["test-product-featured", "gavyn-sunnies-602600"];

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** Home top section: a short campaign film (parts assemble, the case, then slow push-ins on photos of people in eyewear) beside the headline and shop buttons. */
/** The film always starts by itself (the owner asked for it), rests while off screen, and has a pause button and scene buttons. */
export function CampaignFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const controls = useRef<HTMLDivElement>(null);
  /** Whether the visitor wants the film running; scrolling away only rests it. */
  const wanted = useRef(false);
  const [scene, setScene] = useState(0);
  const [second, setSecond] = useState(false);
  const [playing, setPlaying] = useState(false);

  const sync = () => {
    const node = video.current;
    if (!node) return;
    const time = node.currentTime;
    let index = 0;
    SCENES.forEach((entry, at) => { if (time >= entry.start) index = at; });
    const from = SCENES[index]?.start ?? 0;
    const to = SCENES[index + 1]?.start ?? LENGTH;
    controls.current?.style.setProperty("--p", String(Math.min(1, Math.max(0, (time - from) / (to - from)))));
    setScene(index);
    setSecond(time >= SECOND_FRAME_AT);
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

  useEffect(() => {
    if (!playing) return;
    let frame = window.requestAnimationFrame(function tick() {
      sync();
      frame = window.requestAnimationFrame(tick);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [playing]);

  const toggle = () => {
    const node = video.current;
    if (!node) return;
    wanted.current = node.paused;
    if (node.paused) void node.play().catch(() => undefined);
    else node.pause();
  };
  const show = (index: number) => {
    const node = video.current;
    if (!node) return;
    node.currentTime = (SCENES[index]?.start ?? 0) + 0.05;
    sync();
  };

  const worn = getProduct(FRAMES[second ? 1 : 0] ?? "test-product-featured");
  const current = SCENES[scene] ?? SCENES[0];

  return (
    <section aria-labelledby="campaign-title" className="relative isolate overflow-hidden bg-background">
      <div className="relative mt-24 aspect-[4/3] w-full sm:aspect-video lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:aspect-auto lg:w-[72%]">
        <div className="film-mask absolute inset-0">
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
            aria-label="Campaign film: the parts of a frame come together, the glasses rest in their case, then close-ups of two people wearing glasses and sunglasses"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onSeeked={sync}
            className="absolute inset-0 size-full object-cover"
          />
        </div>
        <Link key={worn.slug} to={worn.to} className={`anim-swap glass-chip absolute right-3 top-3 z-10 grid max-w-[12.5rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-2xl py-1.5 pl-3 pr-1.5 lg:max-w-[15rem] lg:gap-3 lg:py-2 lg:pl-3.5 lg:pr-2 transition-transform hover:-translate-y-0.5 motion-reduce:transition-none lg:bottom-28 lg:right-8 lg:top-auto ${focus}`}>
          <span className="min-w-0">
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground/65 lg:block">Shop the look</span>
            <span className="block truncate text-sm font-semibold">{worn.name}</span>
            <span className="block text-xs text-foreground/80">{formatPrice(startingPrice(worn).price)}</span>
          </span>
          <span aria-hidden className="grid size-8 place-items-center rounded-full bg-foreground text-background"><ArrowUpRight className="size-4" /></span>
        </Link>
        <div ref={controls} role="group" aria-label="Campaign film scenes" className="glass-bar absolute inset-x-3 bottom-3 z-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-full border border-foreground/10 py-1.5 pl-4 pr-1.5 sm:inset-x-6 lg:inset-x-auto lg:bottom-8 lg:right-8 lg:w-[25rem]">
          <div className="grid grid-cols-3 gap-2">
            {SCENES.map((entry, index) => (
              <button key={entry.label} type="button" onClick={() => show(index)} aria-current={index === scene ? "true" : undefined} className={`group min-w-0 rounded-lg py-1.5 text-left ${focus}`}>
                <span className={`block truncate text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${index === scene ? "text-foreground" : "text-foreground/55 group-hover:text-foreground"}`}>{entry.label}</span>
                <span className="mt-1.5 block h-0.5 overflow-hidden rounded-full bg-foreground/20">
                  <span style={{ scale: index < scene ? "1 1" : index === scene ? "var(--p, 0) 1" : "0 1" }} className="block h-full origin-left bg-foreground" />
                </span>
              </button>
            ))}
          </div>
          <button type="button" onClick={toggle} aria-label={playing ? "Pause film" : "Play film"} className={`grid size-10 place-items-center rounded-full bg-foreground/10 transition-[background-color,scale] hover:bg-foreground/20 active:scale-90 ${focus}`}>
            {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
          </button>
        </div>
      </div>

      <div className="pointer-events-none relative mx-auto flex w-full max-w-6xl flex-col px-4 pb-10 pt-6 md:px-8 lg:h-[min(84svh,40rem)] lg:justify-center lg:pb-16 lg:pt-28">
        <div className="pointer-events-auto max-w-xl lg:max-w-[30rem]">
          <p key={scene} className="anim-swap flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            <span className="tabular-nums">0{scene + 1}</span>
            <span aria-hidden className="h-px w-8 bg-gold/60" />
            {current?.line}
          </p>
          <h1 id="campaign-title" className="anim-rise mt-4 text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-[4.25rem]">
            Made piece by piece. <span className="text-foreground/50">Worn your way.</span>
          </h1>
          <p style={{ "--i": 1 } as CSSProperties} className="anim-rise mt-5 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">Quality lenses, fashionable frames, and expert prescriptions.</p>
          <div style={{ "--i": 2 } as CSSProperties} className="anim-rise mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
            <Link to="/store" className={`inline-flex h-12 items-center justify-center rounded-full bg-gold px-4 text-center text-[13px] font-semibold leading-tight text-panel transition-transform hover:-translate-y-0.5 active:scale-[0.97] motion-reduce:transition-none sm:px-6 sm:text-sm ${focus}`}>Shop Women’s Eyewear</Link>
            <Link to="/store" className={`glass-chip inline-flex h-12 items-center justify-center rounded-full px-4 text-center text-[13px] font-semibold leading-tight transition-[background-color,scale] hover:bg-muted active:scale-[0.97] sm:px-6 sm:text-sm ${focus}`}>Shop Men’s Eyewear</Link>
            <Link to="/store" className={`group col-span-2 inline-flex h-12 items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold text-foreground/85 hover:text-foreground sm:justify-start ${focus}`}>
              Explore Collection <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden />
            </Link>
          </div>
        </div>
      </div>

    </section>
  );
}
