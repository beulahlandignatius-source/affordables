import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PackageSearch } from "lucide-react";
import { DARK_DOCUMENT, Page, PageHero, PreviewNote, card, container, field, label, pageHead, primaryButton, sectionTitle } from "@/components/site/page-kit";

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
  const [checked, setChecked] = useState(false);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setChecked(true);
  };
  return (
    <Page>
      <PageHero kicker="Orders" title="Track Your Order" text="See where your order is, from being prepared to being delivered or collected" />
      <div className={`${container} mt-12 grid gap-5 md:mt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]`}>
        <section className={`${card} p-6 md:p-10`}>
          <span className="grid size-12 place-items-center rounded-full bg-muted text-tint"><PackageSearch className="size-6" aria-hidden /></span>
          <h2 className={`${sectionTitle} mt-6`}>Track Your Order</h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">Enter the order number from your receipt or WhatsApp message and the email address the order was placed with.</p>
          <form onSubmit={onSubmit} className="mt-8 grid gap-5">
            <div><label htmlFor="order-reference" className={label}>Order number</label><input id="order-reference" name="reference" type="text" placeholder="e.g. AGH-7K3M9P" required className={field} /></div>
            <div><label htmlFor="order-email" className={label}>Email</label><input id="order-email" name="email" type="email" placeholder="The email the order was placed with" required className={field} /></div>
            {checked && <PreviewNote>This is a design preview, so orders can't be looked up yet.</PreviewNote>}
            <div><button type="submit" className={primaryButton}>Track Order</button></div>
          </form>
        </section>
        <section className="min-w-0">
          <h2 className={sectionTitle}>Frequently Asked Questions</h2>
          <ul className="mt-6 grid gap-4">
            {QUESTIONS.map(([question, answer]) => (
              <li key={question} className={`${card} p-6`}>
                <h3 className="text-base font-semibold text-foreground">{question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{answer}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Page>
  );
}
