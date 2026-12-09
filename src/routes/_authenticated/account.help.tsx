import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowUpRight, CircleHelp, Glasses, Mail, MessageCircle, PackageSearch, RotateCcw } from "lucide-react";
import { panel } from "@/components/site/account-kit";
import { DARK_DOCUMENT, field, label, pageHead, primaryButton } from "@/components/site/page-kit";
import { STATUS_LABELS, formatWhen } from "@/lib/account";
import { ordersQuery } from "@/lib/account-data";
import { WHATSAPP } from "@/lib/site-content";

export const Route = createFileRoute("/_authenticated/account/help")({
  head: () => ({ meta: [...pageHead("Help & Support — Affordables", "Get help with your Affordables orders, returns and prescriptions.").meta, { name: "robots", content: "noindex" }] }),
  staticData: DARK_DOCUMENT,
  component: Help,
});

const tile = "group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-3xl border border-border bg-card p-4 transition-colors hover:border-foreground/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const tileIcon = "grid size-11 place-items-center rounded-full bg-muted text-tint";
const tileArrow = "size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none";

const LINKS = [
  { to: "/frequently-asked-questions", icon: CircleHelp, title: "Frequently asked questions", text: "Quick answers about ordering, lenses and delivery." },
  { to: "/returns-policy", icon: RotateCcw, title: "Returns and refunds", text: "How to send something back and when refunds are paid." },
  { to: "/guides/how-to-read-your-prescription", icon: Glasses, title: "Help with prescriptions", text: "Read your prescription and order the right lenses." },
  { to: "/order-tracking", icon: PackageSearch, title: "Track an order", text: "Look up any order with its number and email." },
  { to: "/contact-us", icon: Mail, title: "Contact us", text: "Send us a message and we'll get back to you." },
] as const;

function Help() {
  const { data: orders } = useSuspenseQuery(ordersQuery);
  const [reference, setReference] = useState(orders[0]?.reference ?? "");
  const message = reference ? `Hello Affordables, I need help with my order ${reference}.` : "Hello Affordables, I need help with my account.";
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
      <section aria-labelledby="issue-title" className={panel}>
        <h2 id="issue-title" className="text-lg font-semibold tracking-tight text-foreground md:text-xl">Report a problem with an order</h2>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Choose the order and message us on WhatsApp ({WHATSAPP.number}). Your order number is filled in for you.</p>
        <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          {orders.length > 0 ? (
            <div className="min-w-0">
              <label htmlFor="issue-order" className={label}>Order</label>
              <select id="issue-order" value={reference} onChange={(event) => setReference(event.target.value)} className={field}>
                {orders.map((order) => <option key={order.reference} value={order.reference}>{order.reference} · {STATUS_LABELS[order.status]} · {formatWhen(order.placedAt)}</option>)}
              </select>
            </div>
          ) : <p className="text-sm text-muted-foreground">You have no orders on this account yet, so we'll start a general chat.</p>}
          <a href={`${WHATSAPP.href}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" className={`${primaryButton} h-12`}><MessageCircle className="size-4" aria-hidden /> Message us on WhatsApp</a>
        </div>
      </section>

      <section aria-labelledby="help-title">
        <h2 id="help-title" className="text-lg font-semibold tracking-tight text-foreground md:text-xl">Find an answer</h2>
        <ul className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-2">
          {LINKS.map(({ to, icon: Icon, title, text }) => (
            <li key={to} className="min-w-0">
              <Link to={to} className={tile}>
                <span className={tileIcon}><Icon className="size-5" aria-hidden /></span>
                <span className="min-w-0"><span className="block text-sm font-semibold text-foreground">{title}</span><span className="block text-xs leading-relaxed text-muted-foreground">{text}</span></span>
                <ArrowUpRight className={tileArrow} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
