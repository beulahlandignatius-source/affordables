import { useEffect, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CircleCheck, PackageSearch, Printer } from "lucide-react";
import { DARK_DOCUMENT, Page, card, container, eyebrow, ghostButton, pageHead, primaryButton } from "@/components/site/page-kit";
import { formatPrice } from "@/lib/catalog";
import { useSession } from "@/lib/auth-session";
import { destinationLines, paymentLabel, paymentNextStep, readPlacedOrders, type PlacedOrder } from "@/lib/checkout";

export const Route = createFileRoute("/order-confirmed/$reference")({
  head: () => ({ meta: [...pageHead("Order confirmed — Affordables", "Your AffordablesGH order confirmation and invoice.").meta, { name: "robots", content: "noindex" }] }),
  staticData: DARK_DOCUMENT,
  component: OrderConfirmed,
});

const dateFormat = new Intl.DateTimeFormat("en-GH", { dateStyle: "long", timeStyle: "short" });

function OrderConfirmed() {
  const { reference } = Route.useParams();
  const signedIn = useSession().user !== null;
  // The full order is kept on the device it was placed from; `null` means it is not on this one.
  const [order, setOrder] = useState<PlacedOrder | null>();
  useEffect(() => { setOrder(readPlacedOrders().find((item) => item.reference === reference.toUpperCase()) ?? null); }, [reference]);

  if (order === undefined) return <Page><section className={`${container} min-h-[60dvh]`} aria-busy="true" /></Page>;

  if (order === null) {
    return (
      <Page>
        <section className={container}>
          <div className={`${card} mx-auto grid max-w-2xl place-items-center px-6 py-16 text-center`}>
            <span className="grid size-20 place-items-center rounded-full bg-muted text-tint"><PackageSearch className="size-9" aria-hidden /></span>
            <h1 className="mt-8 text-3xl font-semibold tracking-tight text-foreground">Looking for order {reference.toUpperCase()}?</h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">The invoice opens on the phone or computer the order was placed from. On any device, you can follow the order with its number and your email.</p>
            <Link to="/order-tracking" className={`${primaryButton} mt-8`}>Track this order <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
        </section>
      </Page>
    );
  }

  return (
    <Page>
      <section className={`${container} max-w-4xl`}>
        <div data-no-print className="text-center">
          <span className="anim-rise mx-auto grid size-20 place-items-center rounded-full bg-gold/15 text-gold"><CircleCheck className="size-10" aria-hidden /></span>
          <p className={`${eyebrow} mt-6`}>Order confirmed</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">Thank you, {order.name.split(" ")[0]}</h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">Your order number is <span className="font-semibold tracking-wider text-foreground">{order.reference}</span>. Keep it with your email address to follow your order.</p>
          <p className="mx-auto mt-5 max-w-xl rounded-2xl border border-border bg-card px-5 py-4 text-sm leading-relaxed text-foreground" role="status">{paymentNextStep(order)}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {signedIn
              ? <Link to="/account/orders" className={primaryButton}><PackageSearch className="size-4" aria-hidden /> See it in my orders</Link>
              : <Link to="/order-tracking" className={primaryButton}><PackageSearch className="size-4" aria-hidden /> Track order</Link>}
            <button type="button" onClick={() => window.print()} className={ghostButton}><Printer className="size-4" aria-hidden /> Print invoice</button>
          </div>
        </div>

        <article aria-label="Invoice" className={`${card} mt-10 p-6 md:p-10`}>
          <header className="grid gap-4 border-b border-border pb-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
            <div>
              <p className="text-xl font-semibold tracking-tight text-foreground">AffordablesGH</p>
              <p className="mt-1 text-sm text-muted-foreground">Invoice</p>
            </div>
            <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 text-sm sm:text-right">
              <dt className="text-muted-foreground">Order</dt><dd className="font-semibold tracking-wider text-foreground">{order.reference}</dd>
              <dt className="text-muted-foreground">Date</dt><dd className="text-foreground">{dateFormat.format(new Date(order.placedAt))}</dd>
            </dl>
          </header>

          <div className="grid gap-6 border-b border-border py-6 text-sm sm:grid-cols-3">
            <div className="min-w-0"><h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Billed to</h2><p className="mt-2 font-semibold text-foreground">{order.name}</p><p className="break-words text-muted-foreground">{order.email}</p><p className="text-muted-foreground">{order.phone}</p></div>
            <div className="min-w-0"><h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{order.destination.mode === "pickup" ? "Pickup" : "Deliver to"}</h2>{destinationLines(order).map((line, index) => <p key={line} className={index === 0 ? "mt-2 font-semibold text-foreground" : "text-muted-foreground"}>{line}</p>)}</div>
            <div className="min-w-0"><h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Payment</h2><p className="mt-2 font-semibold text-foreground">{paymentLabel(order.payment)}</p><p className="text-muted-foreground">Awaiting payment</p></div>
          </div>

          <table className="mt-6 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-[0.14em] text-muted-foreground">
                <th scope="col" className="pb-3 font-semibold">Item</th>
                <th scope="col" className="pb-3 text-center font-semibold">Qty</th>
                <th scope="col" className="hidden pb-3 text-right font-semibold sm:table-cell">Price</th>
                <th scope="col" className="pb-3 text-right font-semibold">Total</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, index) => (
                <tr key={index} className="border-b border-border align-top">
                  <td className="py-3 pr-3"><p className="font-semibold text-foreground">{item.name}</p><p className="text-xs text-muted-foreground">{item.detail} · {item.sku}</p>{item.lens && <p className="text-xs text-muted-foreground">{item.lens} · {item.prescription}</p>}</td>
                  <td className="py-3 text-center tabular-nums text-foreground">{item.quantity}</td>
                  <td className="hidden py-3 text-right tabular-nums text-foreground sm:table-cell">{formatPrice(item.unit)}</td>
                  <td className="py-3 text-right font-semibold tabular-nums text-foreground">{formatPrice(item.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <dl className="ml-auto mt-6 grid max-w-xs gap-2 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Subtotal</dt><dd className="shrink-0 whitespace-nowrap tabular-nums text-foreground">{formatPrice(order.subtotal)}</dd></div>
            {order.promo && <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Discount ({order.promo})</dt><dd className="shrink-0 whitespace-nowrap tabular-nums text-foreground">-{formatPrice(order.discount)}</dd></div>}
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">{order.destination.mode === "pickup" ? "Pickup" : "Delivery"}</dt><dd className="shrink-0 whitespace-nowrap tabular-nums text-foreground">{order.deliveryFee === 0 ? "Free" : formatPrice(order.deliveryFee)}</dd></div>
            <div className="mt-2 flex items-baseline justify-between gap-4 border-t border-border pt-3"><dt className="text-base font-semibold text-foreground">Total</dt><dd className="text-2xl font-bold tracking-tight shrink-0 whitespace-nowrap tabular-nums text-foreground" data-testid="invoice-total">{formatPrice(order.total)}</dd></div>
          </dl>
        </article>

        <p data-no-print className="mt-8 text-center"><Link to="/store" className="text-sm font-semibold text-tint underline-offset-4 hover:underline">Continue shopping</Link></p>
      </section>
    </Page>
  );
}
