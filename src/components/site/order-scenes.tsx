import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import film from "@/assets/home/order-prepare.mp4.asset.json";
import poster from "@/assets/home/order-prepare-poster.webp.asset.json";

/**
 * The picture shown for each step of an order: a slip being ticked, the film of the frame coming
 * together and resting in its case, the carton being packed and sealed, a dispatch rider on the
 * road, and the parcel at the door. Drawn scenes take their colours from the theme tokens.
 */

const part = (scene: string, extra: Record<string, string> = {}) => ({ "--scene": scene, ...extra }) as CSSProperties;
const box = "relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-muted";

function Drawing({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={box}>
      <svg viewBox="0 0 400 225" role="img" aria-label={label} className="size-full">{children}</svg>
    </div>
  );
}

/** The frame's parts coming together, then the glasses resting in their case. Starts by itself unless the visitor prefers less motion. */
export function PrepareFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const node = video.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void node.play().catch(() => undefined);
  }, []);
  const toggle = () => {
    const node = video.current;
    if (!node) return;
    if (node.paused) void node.play().catch(() => undefined);
    else node.pause();
  };
  return (
    <div className={box}>
      <video
        ref={video}
        src={film.url}
        poster={poster.url}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Film: the parts of a frame come together, then the finished glasses rest in their case"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      />
      <button type="button" onClick={toggle} aria-label={playing ? "Pause film" : "Play film"} className="glass-chip absolute right-3 top-3 grid size-10 place-items-center rounded-full transition-[scale] active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
        {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
      </button>
    </div>
  );
}

/** Order placed: the order slip fills in and gets its tick. */
export function PlacedScene() {
  return (
    <Drawing label="Your order slip being confirmed">
      <rect x="130" y="28" width="140" height="170" rx="14" className="fill-card stroke-border" strokeWidth="1.5" />
      <rect x="150" y="50" width="62" height="10" rx="5" className="fill-tint" />
      {[82, 104, 126].map((y, index) => (
        <rect key={y} x="150" y={y} width={index === 2 ? 70 : 100} height="7" rx="3.5" style={part("scene-grow", { "--origin": "0% 50%", "--d": `${0.25 + index * 0.18}s` })} className="scene-once fill-muted-foreground/40" />
      ))}
      <rect x="150" y="160" width="46" height="18" rx="9" style={part("scene-grow", { "--origin": "0% 50%", "--d": "0.85s" })} className="scene-once fill-gold" />
      <g style={part("scene-pop", { "--d": "1.1s" })} className="scene-once">
        <circle cx="262" cy="188" r="24" className="fill-tint" />
        <path d="M251 188l8 8 14-16" fill="none" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" className="stroke-background" />
      </g>
    </Drawing>
  );
}

/** Packed: the glasses case drops into the carton, the flaps fold shut, tape seals it and the checked stamp lands. */
export function BoxScene() {
  return (
    <Drawing label="Your glasses case going into an Affordables carton, which is closed and sealed">
      <g style={part("scene-loop-fade", { "--scene-ease": "linear" })} className="scene-part">
        <ellipse cx="200" cy="196" rx="112" ry="7" className="fill-foreground/10" />
        {/* inside of the carton */}
        <rect x="118" y="92" width="164" height="100" rx="4" className="fill-gold/30" />
        {/* the glasses case */}
        <g style={part("scene-case-drop")} className="scene-part">
          <rect x="158" y="34" width="84" height="30" rx="15" className="fill-tint" />
          <rect x="158" y="47" width="84" height="2.5" className="fill-background/40" />
          <rect x="194" y="44" width="12" height="8" rx="2" className="fill-background/70" />
        </g>
        {/* front of the carton, drawn over the case */}
        <rect x="118" y="96" width="164" height="96" rx="4" className="fill-gold stroke-panel/25" strokeWidth="1.5" />
        <text x="200" y="158" textAnchor="middle" fontSize="15" fontWeight="700" letterSpacing="3" className="fill-panel">AFFORDABLES</text>
        <rect x="170" y="168" width="60" height="4" rx="2" className="fill-panel/35" />
        {/* flaps */}
        <rect x="118" y="90" width="82" height="7" rx="2" style={part("scene-flap-left", { "--origin": "0% 50%" })} className="scene-part fill-gold stroke-panel/25" strokeWidth="1" />
        <rect x="200" y="90" width="82" height="7" rx="2" style={part("scene-flap-right", { "--origin": "100% 50%" })} className="scene-part fill-gold stroke-panel/25" strokeWidth="1" />
        {/* tape */}
        <rect x="190" y="89" width="20" height="44" style={part("scene-tape", { "--origin": "50% 0%" })} className="scene-part fill-tint" />
        {/* checked stamp */}
        <g style={part("scene-stamp")} className="scene-part">
          <circle cx="288" cy="88" r="22" className="fill-card stroke-tint" strokeWidth="3" />
          <path d="M278 88l7 7 13-15" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="stroke-tint" />
        </g>
      </g>
    </Drawing>
  );
}

/** On the way: a dispatch rider carries the carton past the town. */
export function CourierScene() {
  const town = (offset: number) => (
    <g transform={`translate(${offset} 0)`}>
      <rect x="20" y="84" width="46" height="76" rx="3" className="fill-foreground/10" />
      <rect x="30" y="96" width="9" height="9" className="fill-foreground/15" /><rect x="47" y="96" width="9" height="9" className="fill-foreground/15" />
      <rect x="92" y="108" width="60" height="52" rx="3" className="fill-foreground/[0.07]" />
      <rect x="180" y="70" width="40" height="90" rx="3" className="fill-foreground/10" />
      <rect x="189" y="82" width="8" height="8" className="fill-foreground/15" /><rect x="203" y="82" width="8" height="8" className="fill-foreground/15" />
      {/* a palm */}
      <rect x="268" y="104" width="4" height="56" rx="2" className="fill-foreground/15" />
      <path d="M270 104c-18-14-30-6-34 4 14-8 24-6 34-4zm0 0c18-14 30-6 34 4-14-8-24-6-34-4zm0 0c-4-20 6-28 14-30-8 10-10 20-14 30z" className="fill-foreground/15" />
      <rect x="318" y="96" width="54" height="64" rx="3" className="fill-foreground/[0.07]" />
    </g>
  );
  return (
    <Drawing label="A dispatch rider carrying your Affordables parcel along the road">
      <g style={part("scene-slide", { "--t": "9s", "--scene-ease": "linear" })} className="scene-part [transform-box:view-box]">{town(0)}{town(400)}</g>
      <rect x="0" y="160" width="400" height="65" className="fill-foreground/[0.06]" />
      <line x1="0" y1="194" x2="456" y2="194" strokeWidth="3" strokeDasharray="28 28" style={part("scene-road", { "--t": "0.5s", "--scene-ease": "linear" })} className="scene-part stroke-foreground/25" />
      {[112, 134, 150].map((y, index) => (
        <rect key={y} x="70" y={y} width={index === 1 ? 34 : 22} height="3" rx="1.5" style={part("scene-streak", { "--t": "0.9s", "--d": `${index * 0.22}s`, "--scene-ease": "linear" })} className="scene-part fill-tint" />
      ))}
      <g style={part("scene-bob", { "--t": "0.55s", "--scene-ease": "ease-in-out" })} className="scene-part">
        {/* carton on the carrier */}
        <rect x="138" y="96" width="46" height="40" rx="4" className="fill-gold stroke-panel/25" strokeWidth="1.5" />
        <rect x="157" y="96" width="8" height="40" className="fill-tint" />
        <text x="161" y="128" textAnchor="middle" fontSize="6" fontWeight="700" letterSpacing="0.6" className="fill-panel">AFFORDABLES</text>
        {/* bike body */}
        <path d="M150 140h74l18-22h14l8 26" fill="none" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" className="stroke-primary" />
        <path d="M250 112l12-8" strokeWidth="5" strokeLinecap="round" className="stroke-primary" />
        <rect x="186" y="128" width="42" height="9" rx="4.5" className="fill-foreground/70" />
        {/* rider */}
        <path d="M204 128l6-34 20 6 22 12" fill="none" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" className="stroke-tint" />
        <path d="M206 132l22 6-4 22" fill="none" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" className="stroke-foreground/70" />
        <circle cx="214" cy="78" r="15" className="fill-gold" />
        <path d="M216 76h14a15 15 0 0 1-3 10h-11z" className="fill-panel/70" />
      </g>
      {[154, 266].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="170" r="21" className="fill-background stroke-foreground" strokeWidth="6" />
          <g style={part("scene-spin", { "--t": "0.7s", "--scene-ease": "linear" })} className="scene-part">
            <path d={`M${cx - 15} 170h30M${cx} 155v30`} strokeWidth="2.5" className="stroke-foreground/50" />
          </g>
          <circle cx={cx} cy="170" r="4" className="fill-tint" />
        </g>
      ))}
    </Drawing>
  );
}

/** Delivered or collected: the parcel lands at the door and gets its tick. */
export function DeliveredScene() {
  return (
    <Drawing label="Your Affordables parcel delivered at the door">
      <rect x="0" y="182" width="400" height="43" className="fill-foreground/[0.06]" />
      <rect x="216" y="38" width="96" height="146" rx="6" className="fill-card stroke-border" strokeWidth="2" />
      <rect x="230" y="54" width="68" height="46" rx="4" className="fill-foreground/[0.07]" />
      <circle cx="296" cy="118" r="5" className="fill-gold" />
      <rect x="196" y="182" width="136" height="8" rx="4" className="fill-foreground/20" />
      <g style={part("scene-land", { "--t": "0.7s", "--d": "0.2s" })} className="scene-once">
        <rect x="98" y="118" width="104" height="66" rx="4" className="fill-gold stroke-panel/25" strokeWidth="1.5" />
        <rect x="142" y="118" width="16" height="66" className="fill-tint" />
        <text x="150" y="168" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="1.4" className="fill-panel">AFFORDABLES</text>
      </g>
      <g style={part("scene-pop", { "--d": "0.9s" })} className="scene-once">
        <circle cx="204" cy="112" r="24" className="fill-tint" />
        <path d="M193 112l8 8 14-16" fill="none" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" className="stroke-background" />
      </g>
    </Drawing>
  );
}

/** The picture for a journey step (0 placed … 4 delivered); before an order is found, the film. */
export function OrderScene({ step }: { step: number }) {
  if (step === 0) return <PlacedScene />;
  if (step === 2) return <BoxScene />;
  if (step === 3) return <CourierScene />;
  if (step === 4) return <DeliveredScene />;
  return <PrepareFilm />;
}
