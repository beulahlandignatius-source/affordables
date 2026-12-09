import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ChevronDown, Package, RotateCcw, Store, Truck } from "lucide-react";
import { EmptyState, ItemThumb, StatusBadge, panel } from "@/components/site/account-kit";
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
  /** The moving journey is drawn only while the details are open, so it plays each time they are opened. */
  const [open, setOpen] = useState(startOpen);
  const [again, setAgain] = useState<string>();
  const buyAgain = () => {
    const { lines, skipped } = reorderLines(order.items);
    lines.forEach((line) => cart.add(line));
    setAgain(lines.length === 0 ? "These items need choosing again in the shop." : skipped > 0 ? "Added to your cart. Frames with lenses need their lenses chosen again." : "Added to your cart.");
  };
  const place = destinationLines(order.destination, branchName);
  return (
    <li className={panel}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold text-foreground">{order.reference}</h2>
          <p className="text-xs text-muted-foreground">{formatWhen(order.placedAt)}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <ul className="mt-4 grid gap-3">
        {order.items.map((item, index) => (
          <li key={`${item.sku}-${index}`} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3">
            <ItemThumb sku={item.sku} name={item.name} />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">{item.name}</p>
              <p className="truncate text-xs text-muted-foreground">{[item.detail, item.lens, `Qty ${item.quantity}`].filter(Boolean).join(" · ")}</p>
            </div>
            <p className="text-sm font-semibold tabular-nums text-foreground">{formatPrice(item.total)}</p>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4 text-xs font-medium text-foreground">
        <span className="rounded-full bg-muted px-3 py-1">{PAYMENT_LABELS[order.paymentMethod] ?? "Payment"}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1">{place.pickup ? <Store className="size-3.5" aria-hidden /> : <Truck className="size-3.5" aria-hidden />}{place.pickup ? "Branch pickup" : "Home delivery"}</span>
        <span className="ml-auto text-lg font-bold tracking-tight tabular-nums">{formatPrice(order.total)}</span>
      </div>

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <p role="status" className="min-w-0 text-xs text-muted-foreground">{again}</p>
        <button type="button" onClick={buyAgain} className={`${ghostButton} h-10 px-4`}><RotateCcw className="size-4" aria-hidden /> Buy again</button>
      </div>

      <details open={open} onToggle={(event) => setOpen(event.currentTarget.open)} className="group mt-4 rounded-2xl border border-border">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">Follow this order <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden /></summary>
        {open && <div className="border-t border-border p-2 md:p-3"><Journey lookup={{ state: "found", order: { reference: order.reference, status: order.status, updatedAt: order.events.at(-1)?.at ?? order.placedAt, events: order.events } }} /></div>}
        <div className="border-t border-border p-4">
          <div className="grid content-start gap-5 text-sm md:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{place.pickup ? "Collect from" : "Deliver to"}</h3>
              <p className="mt-2 leading-relaxed text-foreground">{place.lines.length > 0 ? place.lines.join(", ") : "—"}</p>
            </div>
            <dl className="grid gap-1.5">
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Subtotal</dt><dd className="tabular-nums text-foreground">{formatPrice(order.subtotal)}</dd></div>
              {order.discount > 0 && <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Discount{order.promo ? ` (${order.promo})` : ""}</dt><dd className="tabular-nums text-foreground">−{formatPrice(order.discount)}</dd></div>}
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">{place.pickup ? "Pickup" : "Delivery"}</dt><dd className="tabular-nums text-foreground">{order.deliveryFee > 0 ? formatPrice(order.deliveryFee) : "Free"}</dd></div>
              <div className="mt-1 flex justify-between gap-4 border-t border-border pt-2 font-semibold"><dt className="text-foreground">Total</dt><dd className="tabular-nums text-foreground">{formatPrice(order.total)}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Payment</dt><dd className="text-foreground">{order.paymentStatus === "paid" ? "Paid" : "Not paid yet"}</dd></div>
            </dl>
          </div>
        </div>
      </details>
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
    <div className="grid gap-5">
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
