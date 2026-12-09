import { useEffect, useId, useState, type CSSProperties } from "react";
import { Check, ClipboardCheck, Glasses, MapPin, PackageCheck, PackageSearch, Play, Truck } from "lucide-react";
import { stageIndex, stageTimes, type TrackedOrder } from "@/lib/order-status";
import { OrderScene } from "@/components/site/order-scenes";
import { card } from "@/components/site/page-kit";

/** The journey every order follows, in order. */
const STAGES = [
  { icon: ClipboardCheck, title: "Order placed", text: "We have your order and your payment." },
  { icon: Glasses, title: "Being prepared", text: "Your frames and lenses are being fitted and checked." },
  { icon: PackageCheck, title: "Packed", text: "Your eyewear is boxed and ready to leave." },
  { icon: Truck, title: "On the way", text: "Your parcel is travelling to you." },
  { icon: MapPin, title: "Delivered or collected", text: "Your order is in your hands." },
] as const;

const STEP_MS = 850;
const WHEN = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

export type Lookup = { state: "idle" } | { state: "loading" } | { state: "found"; order: TrackedOrder } | { state: "missing"; reference: string } | { state: "error" };

export function Journey({ lookup }: { lookup: Lookup }) {
  const order = lookup.state === "found" ? lookup.order : undefined;
  const target = order ? stageIndex(order.status) : -1;
  const [step, setStep] = useState(-1);
  const titleId = useId();
  /** A finished step the shopper chose to watch again; otherwise the picture follows the journey. */
  const [view, setView] = useState<number>();
  useEffect(() => setView(undefined), [order, step]);

  // Drive the truck from the first step to the order's real step, one step at a time.
  useEffect(() => {
    if (target < 0) {
      setStep(-1);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(target);
      return;
    }
    setStep(0);
    // The first move waits a little longer so the card has scrolled into view on phones.
    const timers = Array.from({ length: target }, (_, index) => window.setTimeout(() => setStep(index + 1), 400 + STEP_MS * (index + 1)));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [order, target]);

  const idle = !order || step < 0;
  const shown = view !== undefined && view <= step ? view : step;
  const moving = lookup.state === "loading" || (!idle && step < target);
  const finished = !idle && step === STAGES.length - 1;
  const percent = idle ? 0 : (step / (STAGES.length - 1)) * 100;
  const current = idle ? undefined : STAGES[step];
  const SceneIcon = finished ? Check : current?.icon ?? PackageSearch;
  const times = order ? stageTimes(order) : [];
  const heading = lookup.state === "loading" ? "Finding your order…" : lookup.state === "missing" ? "Order not found" : lookup.state === "error" ? "Something went wrong" : current ? current.title : "Follow every step";
  const detail =
    lookup.state === "loading" ? "Checking the latest status." :
    lookup.state === "missing" ? `We couldn't find order ${lookup.reference} with that email. Check both and try again.` :
    lookup.state === "error" ? "We couldn't check your order just now. Please try again in a moment." :
    current ? current.text : "Enter your order number to watch your eyewear move from our workshop to your door.";

  return (
    <section aria-labelledby={titleId} className={`${card} relative overflow-hidden p-6 md:p-8`}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-tint">{order ? `Order ${order.reference}` : "Order journey"}</p>
          <h2 id={titleId} aria-live="polite" className="mt-2 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
            <span key={heading} className="anim-rise block truncate">{heading}</span>
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
          {order && !idle && step === target && <p className="anim-rise mt-2 text-xs text-muted-foreground">Last updated {WHEN.format(new Date(order.updatedAt))}</p>}
        </div>
        <span aria-hidden className="relative grid size-16 shrink-0 place-items-center md:size-20">
          <span className={`absolute inset-0 rounded-full border border-dashed border-tint/60 ${finished ? "" : "anim-spin"}`} />
          <span className={`absolute inset-2 rounded-full bg-muted ${moving ? "anim-pulse" : ""}`} />
          <SceneIcon key={heading} className="anim-pop relative size-7 text-tint md:size-8" />
        </span>
      </div>

      {/* The picture for the step on show: film, carton, dispatch rider, doorstep */}
      <div key={idle ? "idle" : shown} className="anim-swap mt-6"><OrderScene step={idle ? 1 : shown} /></div>
      {!idle && step === target && target > 0 && <p className="mt-2 text-xs text-muted-foreground">Tap a finished step below to watch it again.</p>}

      {/* Truck on the road */}
      <div aria-hidden className="relative mx-5 mt-10 h-16">
        <div className={`absolute inset-x-0 bottom-0 h-0.5 ${finished ? "bg-border" : "anim-road"}`} />
        <div className="absolute inset-x-0 bottom-5 h-1.5 overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-linear-to-r from-tint/50 to-tint transition-[width] duration-700 ease-out motion-reduce:transition-none" style={{ width: `${percent}%` }} />
        </div>
        {STAGES.map((stage, index) => {
          const done = !idle && index <= step;
          return (
            <span
              key={stage.title}
              style={{ left: `${(index / (STAGES.length - 1)) * 100}%` }}
              className={`absolute bottom-[1.4375rem] grid size-4 -translate-x-1/2 translate-y-1/2 place-items-center rounded-full border-2 transition-colors duration-500 ${done ? "border-tint bg-tint" : "border-border bg-card"} ${!idle && !finished && index === step ? "anim-pulse" : ""}`}
            />
          );
        })}
        <span
          style={{ left: `${percent}%` }}
          className="absolute bottom-8 grid size-10 -translate-x-1/2 place-items-center rounded-full bg-primary text-primary-foreground shadow-float transition-[left] duration-700 ease-out motion-reduce:transition-none"
        >
          {moving && [0, 1, 2].map((index) => <span key={index} style={{ "--i": index, top: `${28 + index * 22}%` } as CSSProperties} className="anim-streak absolute right-full mr-1 h-0.5 w-3 rounded-full bg-tint" />)}
          {finished ? <MapPin key="arrived" className="anim-pop size-5" /> : <Truck className={`size-5 ${moving ? "anim-bob -rotate-3" : "anim-bob"}`} />}
          {finished && <span className="anim-pulse absolute inset-0 rounded-full" />}
        </span>
      </div>

      {/* Step by step */}
      <ol className="mt-8 grid gap-1">
        {STAGES.map((stage, index) => {
          const Icon = stage.icon;
          const done = !idle && (index < step || (finished && index === step));
          const now = !idle && !done && index === step;
          const time = times[index];
          return (
            <li key={stage.title} style={{ "--i": index } as CSSProperties} className={`anim-rise grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl px-2 py-2.5 transition-colors duration-500 ${now ? "bg-muted/60" : ""}`}>
              <span className={`relative grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-500 ${done ? "border-tint bg-tint text-background" : now ? "anim-pulse border-tint bg-muted text-tint" : "border-border text-muted-foreground"}`}>
                {index < STAGES.length - 1 && (
                  <span aria-hidden className="absolute left-1/2 top-full z-0 mt-px h-6 w-px -translate-x-1/2 bg-border">
                    <span style={{ scale: `1 ${!idle && index < step ? 1 : 0}` }} className="block size-full origin-top bg-tint transition-[scale] duration-700 ease-out motion-reduce:transition-none" />
                  </span>
                )}
                {done ? <Check key="done" className="anim-pop size-5" aria-hidden /> : <Icon className="size-5" aria-hidden />}
              </span>
              <div className={`min-w-0 transition-opacity duration-500 ${done || now ? "opacity-100" : "opacity-55"}`}>
                <p className="truncate text-sm font-semibold text-foreground">{stage.title}</p>
                <p className="truncate text-xs text-muted-foreground">{(done || now) && time ? WHEN.format(new Date(time)) : stage.text}</p>
              </div>
              {(done || now) && (
                <button
                  key={now ? "now" : "done"}
                  type="button"
                  onClick={() => setView(index)}
                  aria-pressed={shown === index}
                  aria-label={`${now ? "Now" : "Done"}: show the ${stage.title} picture`}
                  className={`anim-rise inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${shown === index ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}
                >
                  <Play className="size-3" aria-hidden /> {now ? "Now" : "Done"}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
