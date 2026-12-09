import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Check, ClipboardCheck, Glasses, MapPin, PackageCheck, PackageSearch, Truck } from "lucide-react";
import { stageIndex, stageTimes, type TrackedOrder } from "@/lib/order-status";
import { trackOrder } from "@/lib/orders.functions";
import { DARK_DOCUMENT, Page, PageHero, card, container, field, label, pageHead, primaryButton, sectionTitle } from "@/components/site/page-kit";

export const Route = createFileRoute("/order-tracking")({
  head: () => pageHead("Track Your Order — Affordables", "See where your order is, from being prepared to being delivered or collected."),
  staticData: DARK_DOCUMENT,
  component: OrderTracking,
});

const QUESTIONS = [
  ["Where do I find my order number?", "It starts with AGH- and is on your payment page, in the confirmation we sent when you placed the order and in our WhatsApp messages."],
  ["Can I change my shipping address?", "You can change your shipping address within 24 hours of placing your order by contacting our customer service team."],
  ["What if I'm not home for delivery?", "Our carrier will leave a delivery notice and attempt delivery again the next business day or leave your package in a secure location."],
] as const;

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

type Lookup = { state: "idle" } | { state: "loading" } | { state: "found"; order: TrackedOrder } | { state: "missing"; reference: string } | { state: "error" };

function Journey({ lookup }: { lookup: Lookup }) {
  const order = lookup.state === "found" ? lookup.order : undefined;
  const target = order ? stageIndex(order.status) : -1;
  const [step, setStep] = useState(-1);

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
    <section aria-labelledby="journey-title" className={`${card} relative overflow-hidden p-6 md:p-8`}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-tint">{order ? `Order ${order.reference}` : "Order journey"}</p>
          <h2 id="journey-title" aria-live="polite" className="mt-2 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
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
                <span key={now ? "now" : "done"} className={`anim-rise rounded-full px-2.5 py-1 text-[11px] font-semibold ${now ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  {now ? "Now" : "Done"}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function OrderTracking() {
  const track = useServerFn(trackOrder);
  const [lookup, setLookup] = useState<Lookup>({ state: "idle" });
  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const reference = String(form.get("reference") ?? "").trim().toUpperCase();
    const email = String(form.get("email") ?? "").trim();
    setLookup({ state: "loading" });
    document.getElementById("journey")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    try {
      const { order } = await track({ data: { reference, email } });
      setLookup(order ? { state: "found", order } : { state: "missing", reference });
    } catch {
      setLookup({ state: "error" });
    }
  };
  const busy = lookup.state === "loading";
  return (
    <Page>
      <PageHero kicker="Orders" title="Track Your Order" text="See where your order is, from being prepared to being delivered or collected" />
      <div className={`${container} mt-12 grid gap-5 md:mt-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start`}>
        <section style={{ "--i": 1 } as CSSProperties} className={`${card} anim-rise p-6 md:p-8`}>
          <h2 className={sectionTitle}>Track Your Order</h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">Enter the order number from your receipt or WhatsApp message and the email address the order was placed with.</p>
          <form onSubmit={onSubmit} className="mt-8 grid gap-5">
            <div><label htmlFor="order-reference" className={label}>Order number</label><input id="order-reference" name="reference" type="text" placeholder="e.g. AGH-7K3M9P" required minLength={3} maxLength={40} className={field} /></div>
            <div><label htmlFor="order-email" className={label}>Email</label><input id="order-email" name="email" type="email" placeholder="The email the order was placed with" required maxLength={254} className={field} /></div>
            <div><button type="submit" disabled={busy} className={`${primaryButton} disabled:opacity-60`}><PackageSearch className="size-4" aria-hidden /> {busy ? "Checking…" : "Track Order"}</button></div>
          </form>
        </section>
        <div id="journey" style={{ "--i": 3 } as CSSProperties} className="anim-rise min-w-0 scroll-mt-20 lg:scroll-mt-32">
          <Journey lookup={lookup} />
        </div>
      </div>
      <section className={`${container} mt-16 md:mt-20`}>
        <h2 className={sectionTitle}>Frequently Asked Questions</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {QUESTIONS.map(([question, answer], index) => (
            <li key={question} style={{ "--i": index } as CSSProperties} className={`${card} anim-rise p-6 transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none`}>
              <h3 className="text-base font-semibold text-foreground">{question}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{answer}</p>
            </li>
          ))}
        </ul>
      </section>
    </Page>
  );
}
