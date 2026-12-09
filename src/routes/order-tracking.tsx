import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Check, ClipboardCheck, Glasses, MapPin, PackageCheck, PackageSearch, Truck } from "lucide-react";
import { Journey, type Lookup } from "@/components/site/order-journey";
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
