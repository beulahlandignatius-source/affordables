import { Link, createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Glasses, Heart, MapPin, Package, PackageSearch, Truck } from "lucide-react";
import { ItemThumb, StatusBadge, panel } from "@/components/site/account-kit";
import { DARK_DOCUMENT, ghostButton, primaryButton } from "@/components/site/page-kit";
import { formatWhen, isActiveOrder } from "@/lib/account";
import { addressesQuery, ordersQuery, wishlistQuery } from "@/lib/account-data";
import { formatPrice } from "@/lib/catalog";

export const Route = createFileRoute("/_authenticated/account/")({
  head: () => ({ meta: [{ title: "My Account — Affordables" }, { name: "description", content: "Your Affordables orders, saved frames and delivery addresses." }, { name: "robots", content: "noindex" }] }),
  staticData: DARK_DOCUMENT,
  component: Overview,
});

function Overview() {
  const { data: orders } = useSuspenseQuery(ordersQuery);
  const { data: addresses } = useSuspenseQuery(addressesQuery);
  const { data: wishlist } = useSuspenseQuery(wishlistQuery);
  const latest = orders[0];
  const stats = [
    { icon: Package, label: "Total orders", value: orders.length, to: "/account/orders" },
    { icon: Truck, label: "Active deliveries", value: orders.filter((order) => isActiveOrder(order.status)).length, to: "/account/orders" },
    { icon: MapPin, label: "Saved addresses", value: addresses.length, to: "/account/addresses" },
    { icon: Heart, label: "Saved frames", value: wishlist.length, to: "/account/wishlist" },
  ] as const;
  const actions = [
    { icon: Glasses, label: "Browse the newest frames", to: "/store" },
    { icon: PackageSearch, label: "Track an order by number", to: "/order-tracking" },
    { icon: MapPin, label: "Update a delivery address", to: "/account/addresses" },
  ] as const;
  return (
    <div className="grid gap-6">
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <li key={stat.label}>
            <Link to={stat.to} className="block rounded-3xl border border-border bg-card p-4 transition-colors hover:border-foreground/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:p-5">
              <stat.icon className="size-5 text-tint" aria-hidden />
              <p className="mt-3 text-3xl font-bold tracking-tight tabular-nums text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </Link>
          </li>
        ))}
      </ul>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-start">
        <section className={panel}>
          <h2 className="text-lg font-semibold tracking-tight text-foreground">Latest order</h2>
          {latest ? (
            <>
              <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold text-foreground">{latest.reference}</p>
                  <p className="text-xs text-muted-foreground">{formatWhen(latest.placedAt)}</p>
                </div>
                <StatusBadge status={latest.status} />
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {latest.items.slice(0, 5).map((item, index) => <li key={`${item.sku}-${index}`}><ItemThumb sku={item.sku} name={item.name} /></li>)}
              </ul>
              <div className="mt-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
                <p className="text-lg font-bold tracking-tight tabular-nums text-foreground">{formatPrice(latest.total)}</p>
                <Link to="/account/orders" className={`${primaryButton} h-11`}>Track order <ArrowRight className="size-4" aria-hidden /></Link>
              </div>
            </>
          ) : (
            <>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">You haven't placed an order with this account yet. Orders you place while signed in show up here.</p>
              <Link to="/store" className={`${primaryButton} mt-5 h-11`}>Start shopping <ArrowRight className="size-4" aria-hidden /></Link>
            </>
          )}
        </section>

        <section className={panel}>
          <h2 className="text-lg font-semibold tracking-tight text-foreground">Quick actions</h2>
          <ul className="mt-4 grid gap-2">
            {actions.map((action) => (
              <li key={action.label}><Link to={action.to} className={`${ghostButton} w-full justify-start rounded-2xl px-4`}><action.icon className="size-4 shrink-0 text-tint" aria-hidden /><span className="min-w-0 truncate">{action.label}</span><ArrowRight className="ml-auto size-4 shrink-0 text-muted-foreground" aria-hidden /></Link></li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
