import type { ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Heart, LogOut, MapPin, Package, Settings, UserRound } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useShopperName } from "@/components/site/shopper";
import { isActiveOrder } from "@/lib/account";
import { ordersQuery, signOutCustomer, wishlistQuery } from "@/lib/account-data";
import { useSession } from "@/lib/auth-session";

const item = "h-11 cursor-pointer gap-3 rounded-xl px-3 text-sm text-foreground focus:bg-muted focus:text-foreground";
const count = "ml-auto rounded-full bg-muted px-2 py-0.5 text-xs font-semibold tabular-nums text-foreground";

/**
 * The header's account control. Signed out it is a link to sign in that comes back to this page;
 * signed in it opens a small menu with the customer's orders, saved frames, addresses and sign out.
 */
export function AccountMenu({ className, children }: { className: string; children: ReactNode }) {
  const { user } = useSession();
  const name = useShopperName();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const here = useRouterState({ select: (state) => state.location.href });
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const orders = useQuery({ ...ordersQuery, enabled: user !== null });
  const saved = useQuery({ ...wishlistQuery, enabled: user !== null });

  if (!user) return <Link to="/auth" search={{ next: here }} aria-label="Sign in" className={className}>{children}</Link>;

  const active = (orders.data ?? []).filter((order) => isActiveOrder(order.status)).length;
  const savedCount = (saved.data ?? []).length;
  const signOut = async () => {
    await signOutCustomer(queryClient);
    // Stay on the shop page they were on; leave only pages that need an account.
    if (pathname.startsWith("/account")) await navigate({ to: "/", replace: true });
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label="My account" className={className}>{children}</DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={10} className="site-shell glass-sheet z-[70] w-64 rounded-2xl border border-border p-2 text-foreground">
        <DropdownMenuLabel className="px-3 py-2">
          <span className="block truncate text-sm font-semibold text-foreground">{name ? `Hi, ${name}` : "Your account"}</span>
          <span className="block truncate text-xs font-normal text-muted-foreground">{user.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-border" />
        <DropdownMenuItem asChild className={item}><Link to="/account"><UserRound className="size-4 text-tint" aria-hidden /> For you</Link></DropdownMenuItem>
        <DropdownMenuItem asChild className={item}><Link to="/account/orders"><Package className="size-4 text-tint" aria-hidden /> My orders{active > 0 && <span className={count}>{active} in progress</span>}</Link></DropdownMenuItem>
        <DropdownMenuItem asChild className={item}><Link to="/account/wishlist"><Heart className="size-4 text-tint" aria-hidden /> Saved frames{savedCount > 0 && <span className={count}>{savedCount}</span>}</Link></DropdownMenuItem>
        <DropdownMenuItem asChild className={item}><Link to="/account/addresses"><MapPin className="size-4 text-tint" aria-hidden /> Addresses</Link></DropdownMenuItem>
        <DropdownMenuItem asChild className={item}><Link to="/account/settings"><Settings className="size-4 text-tint" aria-hidden /> Settings</Link></DropdownMenuItem>
        <DropdownMenuSeparator className="bg-border" />
        <DropdownMenuItem onSelect={() => void signOut()} className={item}><LogOut className="size-4 text-muted-foreground" aria-hidden /> Sign out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** The header's saved-frames heart with a live count. Signed out it leads to sign in, then on to the saved frames. */
export function WishlistLink({ className, children }: { className: string; children: ReactNode }) {
  const { user } = useSession();
  const saved = useQuery({ ...wishlistQuery, enabled: user !== null });
  const total = user ? (saved.data ?? []).length : 0;
  const badge = total > 0 && (
    <span key={total} aria-hidden className="cart-bump absolute right-0 top-0 grid h-[1.125rem] min-w-[1.125rem] place-items-center rounded-full bg-gold px-1 text-[10px] font-bold leading-none tabular-nums text-panel">
      {total > 99 ? "99+" : total}
    </span>
  );
  if (!user) return <Link to="/auth" search={{ next: "/account/wishlist" }} aria-label="Saved frames" className={className}>{children}</Link>;
  return <Link to="/account/wishlist" aria-label={total > 0 ? `Saved frames, ${total}` : "Saved frames"} className={className}>{children}{badge}</Link>;
}

const tab = "relative grid h-14 min-w-0 place-items-center content-center gap-0.5 text-[11px] font-medium text-muted-foreground transition-colors aria-[current=page]:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring";

/** Bottom tabs for phones, shown only when the shop runs as the installed app (never in a browser tab). */
export function AppTabs({ pathname, cartCount, icons }: { pathname: string; cartCount: number; icons: { home: ReactNode; shop: ReactNode; saved: ReactNode; cart: ReactNode; me: ReactNode } }) {
  const signedIn = useSession().user !== null;
  const current = (on: boolean) => (on ? "page" as const : undefined);
  return (
    <>
      <div aria-hidden className="hidden h-[calc(3.5rem+env(safe-area-inset-bottom))] [@media(display-mode:standalone)]:block lg:[@media(display-mode:standalone)]:hidden" />
      <nav data-site-shell="" aria-label="App" className="site-shell glass-bar fixed inset-x-0 bottom-0 z-40 hidden grid-cols-5 border-t border-border pb-[env(safe-area-inset-bottom)] [@media(display-mode:standalone)]:grid lg:[@media(display-mode:standalone)]:hidden">
        <Link to="/" aria-current={current(pathname === "/")} className={tab}>{icons.home}Home</Link>
        <Link to="/store" aria-current={current(pathname === "/store" || pathname.startsWith("/products"))} className={tab}>{icons.shop}Shop</Link>
        {signedIn
          ? <Link to="/account/wishlist" aria-current={current(pathname === "/account/wishlist")} className={tab}>{icons.saved}Saved</Link>
          : <Link to="/auth" search={{ next: "/account/wishlist" }} className={tab}>{icons.saved}Saved</Link>}
        <Link to="/cart" data-cart-target aria-current={current(pathname === "/cart" || pathname === "/checkout")} className={tab}>
          <span className="relative">{icons.cart}{cartCount > 0 && <span className="absolute -right-2.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-panel">{cartCount}</span>}</span>Cart
        </Link>
        {signedIn
          ? <Link to="/account" aria-current={current(pathname.startsWith("/account") && pathname !== "/account/wishlist")} className={tab}>{icons.me}Me</Link>
          : <Link to="/auth" search={{ next: "/account" }} className={tab}>{icons.me}Me</Link>}
      </nav>
    </>
  );
}
