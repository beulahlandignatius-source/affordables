import { Link, createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Check, ChevronDown, Package, Store, Truck } from "lucide-react";
import { EmptyState, ItemThumb, StatusBadge, panel } from "@/components/site/account-kit";
import { DARK_DOCUMENT, chip, chipOff, chipOn, primaryButton } from "@/components/site/page-kit";
import { ORDER_FILTERS, PAYMENT_LABELS, STATUS_LABELS, destinationLines, formatWhen, orderMatches, type OrderFilter } from "@/lib/account";
import { ordersQuery, type AccountOrder } from "@/lib/account-data";
import { formatPrice } from "@/lib/catalog";
import { BRANCHES } from "@/lib/checkout";
import { ORDER_STATUSES, stageIndex, stageTimes } from "@/lib/order-status";

export const Route = createFileRoute("/_authenticated/account/orders")({
  head: () => ({ meta: [{ title: "My Orders — Affordables" }, { name: "description", content: "Your Affordables order history and delivery progress." }, { name: "robots", content: "noindex" }] }),
  staticData: DARK_DOCUMENT,
  validateSearch: (search: Record<string, unknown>): { show?: string } => {
    const show = search["show"];
    return typeof show === "string" ? { show } : {};
  },
  component: Orders,
});

const branchName = (id: string) => BRANCHES.find((branch) => branch.id === id)?.name;

function OrderCard({ order }: { order: AccountOrder }) {
  const place = destinationLines(order.destination, branchName);
  const times = stageTimes({ reference: order.reference, status: order.status, updatedAt: order.placedAt, events: order.events });
  const current = stageIndex(order.status);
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

      <details className="group mt-4 rounded-2xl border border-border">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">Progress and details <ChevronDown className="size-4 transition-transform group-open:rotate-180" aria-hidden /></summary>
        <div className="grid gap-6 border-t border-border p-4 md:grid-cols-2">
          <ol className="grid gap-0">
            {ORDER_STATUSES.map((status, index) => {
              const reached = index <= current;
              const at = times[index];
              return (
                <li key={status} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                  <span className="flex flex-col items-center">
                    <span className={`grid size-6 place-items-center rounded-full border text-[10px] ${reached ? "border-gold bg-gold text-panel" : "border-border text-muted-foreground"}`}>{reached ? <Check className="size-3.5" aria-hidden /> : index + 1}</span>
                    {index < ORDER_STATUSES.length - 1 && <span aria-hidden className={`w-px grow ${index < current ? "bg-gold" : "bg-border"}`} />}
                  </span>
                  <span className="pb-4">
                    <span className={`block text-sm font-medium ${reached ? "text-foreground" : "text-muted-foreground"}`}>{STATUS_LABELS[status]}{index === current && <span className="sr-only"> (current step)</span>}</span>
                    {at && <span className="block text-xs text-muted-foreground">{formatWhen(at)}</span>}
                  </span>
                </li>
              );
            })}
          </ol>
          <div className="grid content-start gap-5 text-sm">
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
  const { show } = Route.useSearch();
  const filter: OrderFilter = ORDER_FILTERS.find((item) => item.id === show)?.id ?? "all";
  const shown = orders.filter((order) => orderMatches(order.status, filter));

  if (orders.length === 0) {
    return <EmptyState icon={<Package className="size-5" aria-hidden />} title="No orders yet" text="Orders you place while signed in appear here, with their delivery progress."><Link to="/store" className={`${primaryButton} h-11`}>Start shopping</Link></EmptyState>;
  }
  return (
    <div className="grid gap-5">
      <div role="group" aria-label="Show orders" className="flex flex-wrap gap-2">
        {ORDER_FILTERS.map((item) => (
          <Link key={item.id} to="/account/orders" search={item.id === "all" ? {} : { show: item.id }} aria-pressed={filter === item.id} className={`${chip} ${filter === item.id ? chipOn : chipOff}`}>{item.label}</Link>
        ))}
      </div>
      {shown.length === 0
        ? <p className={`${panel} text-sm text-muted-foreground`}>No {filter} orders right now.</p>
        : <ul className="grid gap-4">{shown.map((order) => <OrderCard key={order.reference} order={order} />)}</ul>}
    </div>
  );
}
