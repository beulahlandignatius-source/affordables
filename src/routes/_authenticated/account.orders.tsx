import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Package, ReceiptText, RotateCcw, Store, Truck } from "lucide-react";
import { EmptyState, ItemThumb, OrderSteps, PaymentBadge, StatusBadge, panel, paymentStatusLabel } from "@/components/site/account-kit";
import { DARK_DOCUMENT, pageHead, chip, chipOff, chipOn, ghostButton, primaryButton } from "@/components/site/page-kit";
import { Journey } from "@/components/site/order-journey";
import { ORDER_FILTERS, PAYMENT_LABELS, destinationLines, formatWhen, orderMatches, reorderLines, type OrderFilter } from "@/lib/account";
import { cart } from "@/lib/cart";
import { ordersQuery, type AccountOrder } from "@/lib/account-data";
import { formatPrice } from "@/lib/catalog";
import { BRANCHES } from "@/lib/checkout";

export const Route = createFileRoute("/_authenticated/account/orders")({
  head: () => ({ meta: [...pageHead("My Orders — Affordables", "Your Affordables order history and delivery progress.").meta, { name: "robots", content: "noindex" }] }),
  staticData: DARK_DOCUMENT,
  validateSearch: (search: Record<string, unknown>): { show?: string; open?: string } => {
    const show = search["show"];
    const open = search["open"];
    return { ...(typeof show === "string" ? { show } : {}), ...(typeof open === "string" ? { open } : {}) };
  },
  component: Orders,
});

const branchName = (id: string) => BRANCHES.find((branch) => branch.id === id)?.name;

function OrderCard({ order, startOpen }: { order: AccountOrder; startOpen: boolean }) {
  /** One panel at a time: the moving journey, or the order's details. The journey is drawn only while open, so it plays each time. */
  const [view, setView] = useState<"track" | "details" | undefined>(startOpen ? "track" : undefined);
  const [again, setAgain] = useState<string>();
  const buyAgain = () => {
    const { lines, skipped } = reorderLines(order.items);
    lines.forEach((line) => cart.add(line));
    setAgain(lines.length === 0 ? "These items need choosing again in the shop." : skipped > 0 ? "Added to your cart. Frames with lenses need their lenses chosen again." : "Added to your cart.");
  };
  const place = destinationLines(order.destination, branchName);
  const pieces = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const toggle = (next: "track" | "details") => setView((now) => (now === next ? undefined : next));
  return (
    <li className="overflow-hidden rounded-[1.75rem] border border-border bg-card">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-muted/50 px-5 py-3 md:px-7">
        <div className="min-w-0">
          <h2 className="truncate text-sm font-semibold text-foreground">Order {order.reference}</h2>
          <p className="truncate text-xs text-muted-foreground">{formatWhen(order.placedAt)}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="grid gap-5 p-5 md:p-7">
        <OrderSteps reference={order.reference} status={order.status} placedAt={order.placedAt} events={order.events} />

        <ul className="grid gap-3">
          {order.items.map((item, index) => (
            <li key={`${item.sku}-${index}`} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
              <ItemThumb sku={item.sku} name={item.name} />
              <div className="min-w-0">
                <p className="line-clamp-2 text-sm font-medium text-foreground">{item.name}</p>
                <p className="truncate text-xs text-muted-foreground">{[item.detail, item.lens].filter(Boolean).join(" · ")}</p>
                <p className="text-xs text-muted-foreground">Qty {item.quantity}</p>
              </div>
              <p className="shrink-0 whitespace-nowrap text-sm font-semibold tabular-nums text-foreground">{formatPrice(item.total)}</p>
            </li>
          ))}
        </ul>

        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 border-t border-border pt-4">
          <div className="flex min-w-0 flex-wrap items-center gap-2 text-xs font-medium text-foreground">
            <PaymentBadge status={order.paymentStatus} />
            <span className="inline-flex h-7 items-center rounded-full bg-muted px-3">{PAYMENT_LABELS[order.paymentMethod] ?? "Payment"}</span>
            <span className="inline-flex h-7 items-center gap-1.5 rounded-full bg-muted px-3">{place.pickup ? <Store className="size-3.5" aria-hidden /> : <Truck className="size-3.5" aria-hidden />}{place.pickup ? "Branch pickup" : "Home delivery"}</span>
          </div>
          <p className="text-right">
            <span className="block text-xs text-muted-foreground">{pieces} {pieces === 1 ? "item" : "items"}</span>
            <span className="block whitespace-nowrap text-xl font-bold tracking-tight tabular-nums text-foreground">{formatPrice(order.total)}</span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-end">
          <button type="button" aria-expanded={view === "track"} onClick={() => toggle("track")} className={`${primaryButton} col-span-2 h-11 px-5`}><Truck className="size-4" aria-hidden /> Track order</button>
          <button type="button" aria-expanded={view === "details"} onClick={() => toggle("details")} className={`${ghostButton} h-11 px-3 sm:px-4`}><ReceiptText className="size-4" aria-hidden /> View details</button>
          <button type="button" onClick={buyAgain} className={`${ghostButton} h-11 px-3 sm:px-4`}><RotateCcw className="size-4" aria-hidden /> Buy again</button>
        </div>
        <p role="status" className="-mt-2 text-right text-xs text-muted-foreground empty:hidden">{again}</p>

        {view === "track" && (
          <div className="anim-drop rounded-2xl border border-border p-2 md:p-3"><Journey lookup={{ state: "found", order: { reference: order.reference, status: order.status, updatedAt: order.events.at(-1)?.at ?? order.placedAt, events: order.events } }} /></div>
        )}
        {view === "details" && (
          <div className="anim-drop grid content-start gap-5 rounded-2xl border border-border p-4 text-sm md:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{place.pickup ? "Collect from" : "Deliver to"}</h3>
              <p className="mt-2 leading-relaxed text-foreground">{place.lines.length > 0 ? place.lines.join(", ") : "—"}</p>
            </div>
            <dl className="grid gap-1.5">
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Subtotal</dt><dd className="shrink-0 whitespace-nowrap tabular-nums text-foreground">{formatPrice(order.subtotal)}</dd></div>
              {order.discount > 0 && <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Discount{order.promo ? ` (${order.promo})` : ""}</dt><dd className="shrink-0 whitespace-nowrap tabular-nums text-foreground">−{formatPrice(order.discount)}</dd></div>}
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">{place.pickup ? "Pickup" : "Delivery"}</dt><dd className="shrink-0 whitespace-nowrap tabular-nums text-foreground">{order.deliveryFee > 0 ? formatPrice(order.deliveryFee) : "Free"}</dd></div>
              <div className="mt-1 flex justify-between gap-4 border-t border-border pt-2 font-semibold"><dt className="text-foreground">Total</dt><dd className="shrink-0 whitespace-nowrap tabular-nums text-foreground">{formatPrice(order.total)}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Payment</dt><dd className="text-foreground">{paymentStatusLabel(order.paymentStatus)}</dd></div>
            </dl>
          </div>
        )}
      </div>
    </li>
  );
}

function Orders() {
  const { data: orders } = useSuspenseQuery(ordersQuery);
  const { show, open } = Route.useSearch();
  const filter: OrderFilter = ORDER_FILTERS.find((item) => item.id === show)?.id ?? "all";
  const shown = orders.filter((order) => orderMatches(order.status, filter));

  if (orders.length === 0) {
    return <EmptyState icon={<Package className="size-5" aria-hidden />} title="No orders yet" text="Orders you place while signed in appear here, with their delivery progress."><Link to="/store" className={`${primaryButton} h-11`}>Start shopping</Link></EmptyState>;
  }
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
      <div role="group" aria-label="Show orders" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
        {ORDER_FILTERS.map((item) => (
          <Link key={item.id} to="/account/orders" search={item.id === "all" ? {} : { show: item.id }} aria-pressed={filter === item.id} className={`${chip} gap-2 ${filter === item.id ? chipOn : chipOff}`}>{item.label}<span className="text-xs tabular-nums opacity-70">{orders.filter((order) => orderMatches(order.status, item.id)).length}</span></Link>
        ))}
      </div>
      {shown.length === 0
        ? <p className={`${panel} text-sm text-muted-foreground`}>No orders at this step right now.</p>
        : <ul className="grid gap-4">{shown.map((order) => <OrderCard key={order.reference} order={order} startOpen={order.reference === open} />)}</ul>}
    </div>
  );
}
