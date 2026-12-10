import { Link, createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Banknote, CreditCard, Landmark, ReceiptText, Smartphone } from "lucide-react";
import { EmptyState, PaymentBadge, panel } from "@/components/site/account-kit";
import { DARK_DOCUMENT, pageHead, primaryButton } from "@/components/site/page-kit";
import { railLink } from "@/components/site/shopper";
import { PAYMENT_LABELS, formatWhen } from "@/lib/account";
import { ordersQuery } from "@/lib/account-data";
import { formatPrice } from "@/lib/catalog";
import { PAYMENT_METHODS } from "@/lib/checkout";

export const Route = createFileRoute("/_authenticated/account/payments")({
  head: () => ({ meta: [...pageHead("Payments — Affordables", "Payments for your Affordables orders.").meta, { name: "robots", content: "noindex" }] }),
  staticData: DARK_DOCUMENT,
  component: Payments,
});

const METHOD_ICONS = { momo: Smartphone, card: CreditCard, bank: Landmark, cod: Banknote } as const;
const methodIcon = (id: string) => (id in METHOD_ICONS ? METHOD_ICONS[id as keyof typeof METHOD_ICONS] : ReceiptText);

/** Every order is one payment: what it cost, how the customer chose to pay and whether the shop has received it. */
function Payments() {
  const { data: orders } = useSuspenseQuery(ordersQuery);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
      <section aria-labelledby="history-title">
        <h2 id="history-title" className="text-lg font-semibold tracking-tight text-foreground md:text-xl">Payment history</h2>
        {orders.length === 0 ? (
          <div className="mt-4"><EmptyState icon={<ReceiptText className="size-5" aria-hidden />} title="No payments yet" text="When you place an order while signed in, its payment shows here."><Link to="/store" className={`${primaryButton} h-11`}>Start shopping</Link></EmptyState></div>
        ) : (
          <ul className="mt-4 overflow-hidden rounded-[1.75rem] border border-border bg-card">
            {orders.map((order) => {
              const Icon = methodIcon(order.paymentMethod);
              return (
                <li key={order.reference} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-b border-border px-5 py-4 last:border-b-0 md:px-7">
                  <span className="grid size-11 place-items-center rounded-full bg-muted text-tint"><Icon className="size-5" aria-hidden /></span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">{PAYMENT_LABELS[order.paymentMethod] ?? "Payment"}</p>
                    <p className="truncate text-xs text-muted-foreground">Ref. {order.reference}</p>
                    <p className="truncate text-xs text-muted-foreground">{formatWhen(order.placedAt)}</p>
                  </div>
                  <p className="whitespace-nowrap text-right text-base font-bold tabular-nums text-foreground">{formatPrice(order.total)}</p>
                  <div className="col-span-3 flex flex-wrap items-center justify-between gap-2 pl-[3.75rem]">
                    <PaymentBadge status={order.paymentStatus} />
                    <Link to="/account/orders" search={{ open: order.reference }} className={railLink}>View order <ArrowRight className="size-4" aria-hidden /></Link>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-labelledby="methods-title">
        <h2 id="methods-title" className="text-lg font-semibold tracking-tight text-foreground md:text-xl">Ways to pay</h2>
        <p className="mt-1 text-sm text-muted-foreground">You choose how to pay at checkout. We don't keep card or wallet details on your account.</p>
        <ul className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
          {PAYMENT_METHODS.map((method) => {
            const Icon = methodIcon(method.id);
            return (
              <li key={method.id} className={`${panel} grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 p-4 md:p-5`}>
                <span className="grid size-11 place-items-center rounded-full bg-muted text-tint"><Icon className="size-5" aria-hidden /></span>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-foreground">{method.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{method.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
