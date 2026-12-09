import { Link, Outlet, createFileRoute, useNavigate, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { LogOut, ShoppingBag } from "lucide-react";
import { DARK_DOCUMENT, Page, container, ghostButton, primaryButton } from "@/components/site/page-kit";
import { firstName, initials } from "@/lib/account";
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

const TABS = [
  { to: "/account", label: "For you", exact: true },
  { to: "/account/orders", label: "Orders", exact: false },
  { to: "/account/wishlist", label: "Saved frames", exact: false },
  { to: "/account/addresses", label: "Addresses", exact: false },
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

/** The customer's own corner of the shop: a slim greeting, then tabs. It sits inside the normal shop menu and footer. */
function AccountShell() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: profile } = useSuspenseQuery(profileQuery);
  const name = firstName(profile.fullName);

  const signOut = async () => {
    await signOutCustomer(queryClient);
    await navigate({ to: "/", replace: true });
  };

  return (
    <Page>
      <div className={container}>
        <header className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-4 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
          {profile.avatarUrl
            ? <img src={profile.avatarUrl} alt="" width={56} height={56} referrerPolicy="no-referrer" className="size-14 shrink-0 rounded-full object-cover" />
            : <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full bg-primary text-lg font-bold text-primary-foreground">{initials(profile.fullName, profile.email)}</span>}
          <div className="min-w-0">
            <h1 className="truncate text-2xl font-semibold tracking-tight text-foreground md:text-3xl">{name ? `Hi, ${name}` : "Hi there"}</h1>
            <p className="truncate text-sm text-muted-foreground">{profile.email}</p>
          </div>
          <div className="col-span-2 flex gap-2 sm:col-span-1">
            <Link to="/store" className={`${primaryButton} h-11 grow sm:grow-0`}><ShoppingBag className="size-4" aria-hidden /> Keep shopping</Link>
            <button type="button" onClick={() => void signOut()} className={`${ghostButton} h-11 px-4`}><LogOut className="size-4" aria-hidden /> Sign out</button>
          </div>
        </header>

        <nav aria-label="Account" className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0">
          {TABS.map((tab) => (
            <Link key={tab.to} to={tab.to} activeOptions={{ exact: tab.exact }} className="inline-flex h-10 shrink-0 items-center rounded-full border border-border px-4 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-[current=page]:border-primary aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground">{tab.label}</Link>
          ))}
        </nav>

        <div className="mt-6"><Outlet /></div>
      </div>
    </Page>
  );
}
