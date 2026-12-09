import { Link, Outlet, createFileRoute, useNavigate, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { LogOut } from "lucide-react";
import { DARK_DOCUMENT, Page, container, ghostButton, primaryButton } from "@/components/site/page-kit";
import { supabase } from "@/integrations/supabase/client";
import { initials, memberSince } from "@/lib/account";
import { addressesQuery, ordersQuery, profileQuery, wishlistQuery } from "@/lib/account-data";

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

const TABS = [
  { to: "/account", label: "Overview", exact: true },
  { to: "/account/orders", label: "Orders", exact: false },
  { to: "/account/addresses", label: "Addresses", exact: false },
  { to: "/account/wishlist", label: "Wishlist", exact: false },
  { to: "/account/notifications", label: "Notifications", exact: false },
  { to: "/account/settings", label: "Settings", exact: false },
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

function AccountShell() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: profile } = useSuspenseQuery(profileQuery);
  const { data: orders } = useSuspenseQuery(ordersQuery);
  const since = memberSince(profile.createdAt);

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  };

  return (
    <Page>
      <div className={container}>
        <header className="grid gap-5 rounded-[1.75rem] border border-border bg-card p-5 md:p-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <div className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
            {profile.avatarUrl
              ? <img src={profile.avatarUrl} alt="" width={64} height={64} referrerPolicy="no-referrer" className="size-16 shrink-0 rounded-full object-cover" />
              : <span aria-hidden className="grid size-16 shrink-0 place-items-center rounded-full bg-primary text-xl font-bold text-primary-foreground">{initials(profile.fullName, profile.email)}</span>}
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-tint">My account</p>
              <h1 className="mt-1 truncate text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{profile.fullName ? `Welcome, ${profile.fullName.split(/\s+/)[0] ?? ""}` : "Welcome"}</h1>
              <p className="truncate text-sm text-muted-foreground">{profile.email}</p>
              <p className="mt-2 flex flex-wrap gap-2 text-xs font-medium text-foreground">
                <span className="rounded-full bg-muted px-3 py-1">{orders.length} {orders.length === 1 ? "order" : "orders"}</span>
                {since && <span className="rounded-full bg-muted px-3 py-1">Member since {since}</span>}
              </p>
            </div>
          </div>
          <button type="button" onClick={() => void signOut()} className={`${ghostButton} h-11`}><LogOut className="size-4" aria-hidden /> Sign out</button>
        </header>

        <nav aria-label="Account" className="-mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0">
          {TABS.map((tab) => (
            <Link key={tab.to} to={tab.to} activeOptions={{ exact: tab.exact }} className="inline-flex h-10 shrink-0 items-center rounded-full border border-border px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[current=page]:border-primary aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground">{tab.label}</Link>
          ))}
        </nav>

        <div className="mt-6"><Outlet /></div>
      </div>
    </Page>
  );
}
