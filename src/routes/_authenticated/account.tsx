import { Link, Outlet, createFileRoute, useNavigate, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { Bell, Headphones, Heart, LogOut, MapPin, MessageSquareText, Package, ReceiptText, Settings, ShoppingBag, UserRound } from "lucide-react";
import { DARK_DOCUMENT, Page, container, primaryButton } from "@/components/site/page-kit";
import { firstName, initials, isActiveOrder, memberSince } from "@/lib/account";
import { addressesQuery, ordersQuery, profileQuery, signOutCustomer, wishlistQuery } from "@/lib/account-data";

export const Route = createFileRoute("/_authenticated/account")({
  staticData: DARK_DOCUMENT,
  loader: ({ context }) => Promise.all([
    context.queryClient.ensureQueryData(profileQuery),
    context.queryClient.ensureQueryData(ordersQuery),
    context.queryClient.ensureQueryData(addressesQuery),
    context.queryClient.ensureQueryData(wishlistQuery),
  ]).then(() => null),
  component: AccountShell,
  errorComponent: AccountError,
  notFoundComponent: () => <Page><div className={container}><p className="text-sm text-muted-foreground">This account page doesn't exist.</p><Link to="/account" className={`${primaryButton} mt-6`}>Back to my account</Link></div></Page>,
});

const SECTIONS = [
  { to: "/account", label: "For you", icon: UserRound, exact: true },
  { to: "/account/orders", label: "My orders", icon: Package, exact: false },
  { to: "/account/wishlist", label: "Saved frames", icon: Heart, exact: false },
  { to: "/account/reviews", label: "My reviews", icon: MessageSquareText, exact: false },
  { to: "/account/payments", label: "Payments", icon: ReceiptText, exact: false },
  { to: "/account/addresses", label: "Addresses", icon: MapPin, exact: false },
  { to: "/account/notifications", label: "Notifications", icon: Bell, exact: false },
  { to: "/account/settings", label: "Profile & security", icon: Settings, exact: false },
  { to: "/account/help", label: "Help & support", icon: Headphones, exact: false },
] as const;

function AccountError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <Page>
      <div className={container}>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Your account didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">Please check your connection and try again.</p>
        <button type="button" onClick={() => { void router.invalidate(); reset(); }} className={`${primaryButton} mt-6`}>Try again</button>
      </div>
    </Page>
  );
}

/**
 * The customer's own corner of the shop, inside the normal shop menu and footer: a greeting band,
 * then the sections as a side list on wide screens and as a row of round shortcuts on phones.
 */
function AccountShell() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: profile } = useSuspenseQuery(profileQuery);
  const { data: orders } = useSuspenseQuery(ordersQuery);
  const { data: wishlist } = useSuspenseQuery(wishlistQuery);
  const name = firstName(profile.fullName);
  const since = memberSince(profile.createdAt);
  const counts: Partial<Record<(typeof SECTIONS)[number]["to"], number>> = {
    "/account/orders": orders.filter((order) => isActiveOrder(order.status)).length,
    "/account/wishlist": wishlist.length,
  };

  const signOut = async () => {
    await signOutCustomer(queryClient);
    await navigate({ to: "/", replace: true });
  };

  return (
    <Page>
      <div className={container}>
        <header data-deep="" className="relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-4 overflow-hidden rounded-[1.75rem] bg-panel p-5 text-panel-foreground sm:grid-cols-[auto_minmax(0,1fr)_auto] md:p-7">
          <span aria-hidden className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full bg-gold/15 blur-3xl" />
          <span aria-hidden className="pointer-events-none absolute -bottom-28 left-1/3 size-64 rounded-full bg-aqua/10 blur-3xl" />
          {profile.avatarUrl
            ? <img src={profile.avatarUrl} alt="" width={64} height={64} referrerPolicy="no-referrer" className="relative size-14 shrink-0 rounded-full object-cover ring-2 ring-gold/60 md:size-16" />
            : <span aria-hidden className="relative grid size-14 shrink-0 place-items-center rounded-full bg-gold text-lg font-bold text-panel md:size-16 md:text-xl">{initials(profile.fullName, profile.email)}</span>}
          <div className="relative min-w-0">
            <h1 className="truncate text-2xl font-semibold tracking-tight md:text-3xl">{name ? `Hi, ${name}` : "Hi there"}</h1>
            <p className="truncate text-sm text-panel-foreground/70">{profile.email}{since && <span className="hidden sm:inline"> · Shopping with us since {since}</span>}</p>
          </div>
          <div className="relative col-span-2 flex gap-2 sm:col-span-1">
            <Link to="/store" className="inline-flex h-11 grow items-center justify-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-panel transition-transform hover:-translate-y-0.5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none sm:grow-0"><ShoppingBag className="size-4" aria-hidden /> Keep shopping</Link>
            <button type="button" onClick={() => void signOut()} className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-panel-foreground/25 px-4 text-sm font-semibold text-panel-foreground transition-colors hover:bg-panel-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"><LogOut className="size-4" aria-hidden /> Sign out</button>
          </div>
        </header>

        <div className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:items-start lg:gap-8">
          <nav aria-label="Account" className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:px-0 lg:sticky lg:top-36 lg:grid lg:gap-0.5 lg:overflow-visible lg:rounded-[1.75rem] lg:border lg:border-border lg:bg-card lg:p-2">
            {SECTIONS.map(({ to, label, icon: Icon, exact }) => {
              const count = counts[to] ?? 0;
              return (
                <Link key={to} to={to} activeOptions={{ exact }} className="group/tab relative grid w-[4.75rem] shrink-0 justify-items-center gap-1.5 rounded-2xl px-1 py-2 text-center text-[11px] font-medium leading-tight text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring aria-[current=page]:text-foreground lg:flex lg:h-11 lg:w-auto lg:items-center lg:gap-3 lg:px-3 lg:py-0 lg:text-left lg:text-sm lg:hover:bg-muted lg:aria-[current=page]:bg-muted lg:aria-[current=page]:font-semibold">
                  <span className="relative grid size-12 place-items-center rounded-full border border-border bg-card text-tint transition-[background-color,color,border-color,scale] group-active/tab:scale-95 group-aria-[current=page]/tab:border-primary group-aria-[current=page]/tab:bg-primary group-aria-[current=page]/tab:text-primary-foreground lg:size-auto lg:border-0 lg:bg-transparent lg:group-aria-[current=page]/tab:bg-transparent lg:group-aria-[current=page]/tab:text-tint">
                    <Icon className="size-5 lg:size-[1.125rem]" aria-hidden />
                    {count > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] font-bold tabular-nums text-panel lg:hidden">{count}</span>}
                  </span>
                  <span className="lg:grow">{label}</span>
                  {count > 0 && <span className="hidden rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold tabular-nums text-panel lg:block">{count}</span>}
                </Link>
              );
            })}
          </nav>

          <div className="anim-page min-w-0"><Outlet /></div>
        </div>
      </div>
    </Page>
  );
}
