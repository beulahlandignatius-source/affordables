import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, ArrowUpRight, Flame, Home, ScanFace, Store, Mail, Menu, PackageSearch, Phone, Search, ShoppingBag, Truck, RotateCcw, User, X } from "lucide-react";
import { useEffect, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { FOOTER_COLUMNS, PRIMARY_NAV, SECONDARY_NAV, isBarePath, searchSite, type SearchEntry } from "@/lib/site-nav";

/*
 * Every utility here carries the important flag (`!`): imported pages still load their captured
 * stylesheet, whose reset would otherwise win over normal utilities. Colours come from the
 * `.site-shell` token scope in src/styles.css.
 */

const ANNOUNCEMENT_HEIGHT = 40;
const LOGO_MASK: CSSProperties = {
  maskImage: "url(/brand/logo-mask.png)",
  maskSize: "contain",
  maskRepeat: "no-repeat",
  maskPosition: "left center",
  WebkitMaskImage: "url(/brand/logo-mask.png)",
  WebkitMaskSize: "contain",
  WebkitMaskRepeat: "no-repeat",
  WebkitMaskPosition: "left center",
};

function Logo({ className }: { className: string }) {
  return <span role="img" aria-label="AffordablesGH" style={LOGO_MASK} className={`inline-block! aspect-[450/149]! bg-current! ${className}`} />;
}

function isActive(pathname: string, to: string) {
  if (to === "/") return pathname === "/";
  if (to === "/store") return pathname === "/store" || pathname.startsWith("/products/");
  return pathname === to || pathname.startsWith(`${to}/`);
}

function AnnouncementBar({ onClose }: { onClose: () => void }) {
  return (
    <div data-site-shell="" className="site-shell relative! z-40! flex! h-10! items-center! justify-center! gap-6! bg-panel! px-12! text-xs! text-panel-foreground!">
      <span className="hidden! items-center! gap-1.5! text-panel-foreground/70! lg:flex!"><Truck className="size-3.5!" aria-hidden /> Delivery nationwide</span>
      <p className="truncate! tracking-wide!">
        5% off everything this season <span className="mx-1.5! text-panel-foreground/50!">·</span> Use code{" "}
        <span className="rounded-full! bg-panel-foreground/15! px-2! py-0.5! font-semibold! tracking-widest!">WELCOME5</span>
        <Link to="/promotions" className="ml-3! font-medium! text-panel-foreground! underline! underline-offset-4! hover:text-gold!">Details</Link>
      </p>
      <span className="hidden! items-center! gap-1.5! text-panel-foreground/70! lg:flex!"><RotateCcw className="size-3.5!" aria-hidden /> 30-day returns</span>
      <button type="button" onClick={onClose} aria-label="Dismiss announcement" className="absolute! right-3! top-1/2! grid! size-7! -translate-y-1/2! place-items-center! rounded-full! text-panel-foreground/70! transition-colors! hover:bg-panel-foreground/15! hover:text-panel-foreground!">
        <X className="size-3.5!" aria-hidden />
      </button>
    </div>
  );
}

const iconButton = "grid! size-10! shrink-0! place-items-center! rounded-full! text-foreground/80! transition-colors! hover:bg-muted! hover:text-foreground! focus-visible:outline-2! focus-visible:outline-ring!";

function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const results = searchSite(query);
  const groups = results.reduce<{ group: SearchEntry["group"]; items: { entry: SearchEntry; index: number }[] }[]>((acc, entry, index) => {
    const last = acc.at(-1);
    if (last && last.group === entry.group) last.items.push({ entry, index });
    else acc.push({ group: entry.group, items: [{ entry, index }] });
    return acc;
  }, []);

  function close() {
    onOpenChange(false);
    setQuery("");
    setActive(0);
  }
  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") { event.preventDefault(); setActive((i) => Math.min(i + 1, results.length - 1)); }
    else if (event.key === "ArrowUp") { event.preventDefault(); setActive((i) => Math.max(i - 1, 0)); }
    else if (event.key === "Enter") {
      const entry = results[active];
      if (!entry) return;
      event.preventDefault();
      close();
      void navigate({ to: entry.to });
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={(next) => (next ? onOpenChange(true) : close())}>
      <Dialog.Portal>
        <Dialog.Overlay className="site-shell fixed! inset-0! z-[60]! bg-panel/70! backdrop-blur-sm!" />
        <Dialog.Content aria-describedby={undefined} className="site-shell fixed! left-1/2! top-20! z-[61]! w-[calc(100%-1.5rem)]! max-w-xl! -translate-x-1/2! overflow-hidden! rounded-3xl! border! border-border! bg-background! text-foreground! shadow-float! outline-hidden!">
          <Dialog.Title className="sr-only!">Search AffordablesGH</Dialog.Title>
          <div className="flex! items-center! gap-3! border-b! border-border! px-5!">
            <Search className="size-4.5! shrink-0! text-muted-foreground!" aria-hidden />
            <input
              autoFocus
              value={query}
              onChange={(event) => { setQuery(event.target.value); setActive(0); }}
              onKeyDown={onKeyDown}
              placeholder="Search frames, pages and guides"
              aria-label="Search"
              className="h-14! w-full! min-w-0! border-0! bg-transparent! px-0! text-base! text-foreground! outline-hidden! [box-shadow:none]! placeholder:text-muted-foreground!"
            />
            <Dialog.Close aria-label="Close search" className="rounded-md! border! border-border! px-1.5! py-0.5! text-[11px]! font-medium! text-muted-foreground! hover:text-foreground!">Esc</Dialog.Close>
          </div>
          <div className="max-h-[60vh]! overflow-y-auto! p-2!">
            {results.length === 0 && <p className="px-4! py-10! text-center! text-sm! text-muted-foreground!">Nothing matches “{query}”.</p>}
            {groups.map(({ group, items }) => (
              <div key={group} className="pb-1!">
                <p className="px-3! pb-1! pt-3! text-[11px]! font-semibold! uppercase! tracking-[0.14em]! text-muted-foreground!">{group}</p>
                {items.map(({ entry, index }) => (
                  <Link
                    key={entry.to}
                    to={entry.to}
                    onClick={close}
                    onMouseEnter={() => setActive(index)}
                    data-active={index === active ? "true" : undefined}
                    className="flex! items-center! gap-3! rounded-2xl! px-3! py-2.5! text-sm! text-foreground! data-[active=true]:bg-muted!"
                  >
                    <span className="min-w-0! truncate! font-medium!">{entry.label}</span>
                    {entry.hint && <span className="ml-auto! hidden! shrink-0! text-xs! text-muted-foreground! sm:block!">{entry.hint}</span>}
                    <ArrowRight className={`size-4! shrink-0! text-muted-foreground! ${entry.hint ? "" : "ml-auto!"}`} aria-hidden />
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function MobileMenu({ open, onOpenChange, pathname, onSearch }: { open: boolean; onOpenChange: (open: boolean) => void; pathname: string; onSearch: () => void }) {
  const close = () => onOpenChange(false);
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="site-shell fixed! inset-0! z-[60]! bg-panel/70! backdrop-blur-sm! lg:hidden!" />
        <Dialog.Content aria-describedby={undefined} className="site-shell fixed! inset-x-3! top-3! z-[61]! flex! max-h-[calc(100dvh-1.5rem)]! flex-col! overflow-y-auto! rounded-[1.75rem]! border! border-border! bg-background! p-5! text-foreground! shadow-float! outline-hidden! lg:hidden!">
          <Dialog.Title className="sr-only!">Menu</Dialog.Title>
          <div className="flex! items-center! justify-between!">
            <Link to="/" onClick={close} aria-label="AffordablesGH home" className="flex! text-primary!"><Logo className="h-7!" /></Link>
            <Dialog.Close aria-label="Close menu" className={iconButton}><X className="size-5!" aria-hidden /></Dialog.Close>
          </div>
          <button type="button" onClick={() => { close(); onSearch(); }} className="mt-5! flex! h-12! w-full! items-center! gap-3! rounded-full! bg-muted! px-5! text-left! text-sm! text-muted-foreground!">
            <Search className="size-4! shrink-0!" aria-hidden /> Search frames, pages and guides
          </button>
          <nav aria-label="Main" className="mt-4! flex! flex-col!">
            {PRIMARY_NAV.map((item) => (
              <Link key={item.to} to={item.to} onClick={close} aria-current={isActive(pathname, item.to) ? "page" : undefined}
                className="flex! items-center! justify-between! border-b! border-border! py-3.5! text-2xl! font-semibold! tracking-tight! text-foreground! aria-[current=page]:text-tint!">
                {item.label}
                <ArrowUpRight className="size-5! text-muted-foreground!" aria-hidden />
              </Link>
            ))}
          </nav>
          <div className="mt-5! grid! grid-cols-2! gap-x-4! gap-y-3!">
            {SECONDARY_NAV.map((item) => (
              <Link key={item.to} to={item.to} onClick={close} className="text-sm! text-muted-foreground! hover:text-foreground!">{item.label}</Link>
            ))}
          </div>
          <div className="mt-6! grid! grid-cols-2! gap-3!">
            <Link to="/auth" onClick={close} className="flex! h-12! items-center! justify-center! gap-2! rounded-full! border! border-border! text-sm! font-medium! text-foreground!"><User className="size-4!" aria-hidden /> Sign in</Link>
            <Link to="/cart" onClick={close} className="flex! h-12! items-center! justify-center! gap-2! rounded-full! bg-primary! text-sm! font-medium! text-primary-foreground!"><ShoppingBag className="size-4!" aria-hidden /> Cart</Link>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

const SEARCH_HINTS = ["blue light glasses", "sunglasses", "Aspen frames", "virtual try-on", "order tracking"];
const headerAction = "group/action relative grid h-11 min-w-11 shrink-0 place-items-center rounded-full px-2 text-foreground/80 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring lg:h-12 lg:grid-flow-row lg:gap-0.5 lg:rounded-2xl lg:px-3 lg:hover:bg-muted";
const headerActionIcon = "size-5 transition-transform duration-300 group-hover/action:-translate-y-0.5 motion-reduce:transition-none";
const headerActionLabel = "hidden text-[11px] font-medium leading-none lg:block";
const navLink = "relative inline-flex h-11 items-center px-3 text-sm font-medium text-foreground/70 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-tint after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:text-foreground aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none";

/** Home menu: clear over the top section, solid once the page scrolls. */
const homeLink = "inline-flex h-10 items-center whitespace-nowrap rounded-full px-3.5 text-[15px] font-semibold text-foreground/80 transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:bg-foreground/10 aria-[current=page]:text-gold";
const homeIcon = "grid size-10 shrink-0 place-items-center rounded-full text-foreground/85 transition-colors hover:bg-foreground/10 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring";

function SiteHeader({ top, pathname, stuck }: { top: number; pathname: string; stuck: boolean }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hint, setHint] = useState(0);

  useEffect(() => {
    function onKey(event: globalThis.KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((value) => !value);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setHint((value) => (value + 1) % SEARCH_HINTS.length), 3200);
    return () => window.clearInterval(timer);
  }, []);

  if (pathname === "/") {
    return (
      <>
        <header
          data-site-shell=""
          data-stuck={stuck ? "true" : undefined}
          style={{ top }}
          className="site-shell fixed inset-x-0 z-50 border-b border-transparent text-foreground transition-[background-color,box-shadow,border-color] duration-300 data-[stuck=true]:border-border data-[stuck=true]:bg-background/90 data-[stuck=true]:shadow-float data-[stuck=true]:backdrop-blur-xl"
        >
          <div className="mx-auto grid h-16 w-full max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 md:px-8 lg:h-[72px] lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-6">
            <Link to="/" aria-label="AffordablesGH home" className="flex min-w-0 items-center text-primary transition-opacity hover:opacity-80"><Logo className="h-7 lg:h-8" /></Link>

            <nav aria-label="Main" className="hidden items-center justify-center gap-0.5 lg:flex">
              {PRIMARY_NAV.map((item) => (
                <Link key={item.to} to={item.to} aria-current={isActive(pathname, item.to) ? "page" : undefined} className={homeLink}>{item.label}</Link>
              ))}
            </nav>

            <div className="flex items-center gap-0.5">
              <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search" className={homeIcon}><Search className="size-5" aria-hidden /></button>
              <Link to="/cart" aria-label="Cart" className={homeIcon}><ShoppingBag className="size-5" aria-hidden /></Link>
              <Link to="/auth" className={`${homeLink} ml-1 hidden sm:inline-flex`}>Sign in</Link>
              <Link to="/store" className="ml-1 hidden h-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-5 text-[15px] font-semibold text-panel transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none sm:inline-flex">
                Shop now <ArrowRight className="size-4" aria-hidden />
              </Link>
              <button type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu" className={`${homeIcon} lg:hidden`}><Menu className="size-5" aria-hidden /></button>
            </div>
          </div>
        </header>
        <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
        <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} pathname={pathname} onSearch={() => setSearchOpen(true)} />
      </>
    );
  }

  return (
    <>
      <header
        data-site-shell=""
        data-stuck={stuck ? "true" : undefined}
        style={{ top }}
        className="site-shell fixed inset-x-0 z-50 border-b border-border bg-background/85 text-foreground backdrop-blur-xl transition-shadow duration-300 data-[stuck=true]:shadow-float"
      >
        <div className="mx-auto grid h-14 w-full max-w-7xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-3 sm:gap-3 md:px-8 lg:h-16 lg:gap-8">
          <Link to="/" aria-label="AffordablesGH home" className="flex min-w-0 items-center text-primary transition-opacity hover:opacity-80"><Logo className="h-7 lg:h-8" /></Link>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
            className="group/search grid h-10 min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 rounded-full border border-border bg-muted/70 pl-3.5 pr-1 text-left text-sm text-muted-foreground transition-colors hover:border-tint/60 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring lg:h-11 lg:max-w-2xl lg:justify-self-center lg:w-full"
          >
            <Search className="size-4 shrink-0" aria-hidden />
            <span className="block h-5 min-w-0 overflow-hidden">
              <span key={hint} className="anim-rise block truncate leading-5">Search {SEARCH_HINTS[hint]}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="hidden rounded-md border border-border bg-background px-1.5 py-0.5 font-sans text-[11px] font-medium xl:block">Ctrl K</kbd>
              <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover/search:scale-105 lg:size-9"><Search className="size-4" aria-hidden /></span>
            </span>
          </button>

          <div className="flex items-center lg:gap-1">
            <Link to="/order-tracking" aria-label="Track order" className={`${headerAction} hidden lg:grid`}>
              <PackageSearch className={headerActionIcon} aria-hidden /><span className={headerActionLabel}>Track order</span>
            </Link>
            <Link to="/auth" aria-label="Account" className={`${headerAction} hidden sm:grid`}>
              <User className={headerActionIcon} aria-hidden /><span className={headerActionLabel}>Account</span>
            </Link>
            <Link to="/cart" aria-label="Cart" className={headerAction}>
              <ShoppingBag className={headerActionIcon} aria-hidden /><span className={headerActionLabel}>Cart</span>
            </Link>
            <button type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu" className="ml-1 grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform active:scale-95 lg:hidden"><Menu className="size-[1.125rem]" aria-hidden /></button>
          </div>
        </div>

        <div className="hidden border-t border-border lg:block">
          <div className="mx-auto grid h-11 w-full max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-6 px-8">
            <nav aria-label="Main" className="-ml-3 flex items-center">
              {PRIMARY_NAV.map((item) => (
                <Link key={item.to} to={item.to} aria-current={isActive(pathname, item.to) ? "page" : undefined} className={navLink}>{item.label}</Link>
              ))}
            </nav>
            <div className="flex items-center gap-5 text-sm">
              <Link to="/promotions" className="inline-flex h-8 items-center gap-1.5 rounded-full bg-gold/15 px-3 font-semibold text-gold transition-colors hover:bg-gold/25">
                <Flame className="anim-bob size-4" aria-hidden /> Promotions
              </Link>
              <Link to="/reviews" className="text-foreground/70 transition-colors hover:text-foreground">Customer reviews</Link>
              <Link to="/help" className="text-foreground/70 transition-colors hover:text-foreground">Support &amp; help</Link>
            </div>
          </div>
        </div>
      </header>
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
      <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} pathname={pathname} onSearch={() => setSearchOpen(true)} />
    </>
  );
}

function SiteFooter() {
  return (
    <footer data-site-shell="" className="site-shell relative! overflow-hidden! bg-panel! text-panel-foreground!">
      <div className="mx-auto! max-w-6xl! px-5! md:px-8!">
        <div className="grid! gap-8! border-b! border-panel-foreground/15! py-14! md:grid-cols-[minmax(0,1fr)_auto]! md:items-end! md:py-20!">
          <div>
            <p className="text-[11px]! font-semibold! uppercase! tracking-[0.22em]! text-gold!">AffordablesGH</p>
            <h2 className="mt-4! max-w-2xl! text-4xl! font-semibold! leading-[1.05]! tracking-tight! text-panel-foreground! md:text-6xl!">Premium eyewear for every style.</h2>
            <p className="mt-5! max-w-md! text-base! leading-relaxed! text-panel-foreground/70!">Quality lenses, fashionable frames, and expert prescriptions.</p>
          </div>
          <div className="flex! flex-wrap! gap-3!">
            <Link to="/store" className="inline-flex! h-12! items-center! gap-2! rounded-full! bg-panel-foreground! px-6! text-sm! font-semibold! text-panel! transition-transform! hover:-translate-y-0.5!">Shop the collection <ArrowRight className="size-4!" aria-hidden /></Link>
            <Link to="/virtual-try-on" className="inline-flex! h-12! items-center! rounded-full! border! border-panel-foreground/30! px-6! text-sm! font-semibold! text-panel-foreground! transition-colors! hover:bg-panel-foreground/10!">Try on virtually</Link>
          </div>
        </div>

        <div className="grid! grid-cols-2! gap-x-6! gap-y-10! py-14! md:grid-cols-[1.3fr_1fr_1fr_1fr]!">
          <div className="col-span-2! md:col-span-1!">
            <p className="text-[11px]! font-semibold! uppercase! tracking-[0.18em]! text-panel-foreground/50!">Contact us</p>
            <ul className="mt-5! flex! flex-col! gap-3! text-sm!">
              <li><a href="tel:+233300000001" className="inline-flex! items-center! gap-2.5! text-panel-foreground/80! transition-colors! hover:text-panel-foreground!"><Phone className="size-4!" aria-hidden /> +233 30 000 0001</a></li>
              <li><a href="mailto:hello@affordablesgh.com" className="inline-flex! items-center! gap-2.5! text-panel-foreground/80! transition-colors! hover:text-panel-foreground!"><Mail className="size-4!" aria-hidden /> hello@affordablesgh.com</a></li>
            </ul>
          </div>
          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-[11px]! font-semibold! uppercase! tracking-[0.18em]! text-panel-foreground/50!">{column.title}</p>
              <ul className="mt-5! flex! flex-col! gap-3! text-sm!">
                {column.links.map((link) => (
                  <li key={link.to}><Link to={link.to} className="text-panel-foreground/80! transition-colors! hover:text-panel-foreground!">{link.label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex! flex-col! gap-2! border-t! border-panel-foreground/15! py-6! text-xs! text-panel-foreground/60! sm:flex-row! sm:items-center! sm:justify-between!">
          <p>© 2026 Affordables. All rights reserved.</p>
          <p>Delivery nationwide · 30-day returns</p>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none! mx-auto! h-16! max-w-6xl! overflow-hidden! px-5! text-panel-foreground/10! sm:h-28! md:h-40! md:px-8!">
        <span style={LOGO_MASK} className="block! aspect-[450/149]! w-full! bg-current!" />
      </div>
    </footer>
  );
}

/** Shared announcement strip, full-width two-row menu and footer around every public page. */
const APP_TABS = [
  { label: "Home", to: "/", icon: Home },
  { label: "Shop", to: "/store", icon: Store },
  { label: "Try-on", to: "/virtual-try-on", icon: ScanFace },
  { label: "Track", to: "/order-tracking", icon: PackageSearch },
  { label: "Account", to: "/auth", icon: User },
] as const;

/** App-style tab bar along the bottom on phones (home and shop front). */
function AppTabs({ pathname }: { pathname: string }) {
  return (
    <>
      <div aria-hidden className="site-shell h-16! bg-panel! lg:hidden!" />
      <nav aria-label="Quick links" data-site-shell="" className="site-shell fixed! inset-x-0! bottom-0! z-40! border-t! border-border! bg-background/95! text-foreground! backdrop-blur-xl! lg:hidden!">
        <ul className="mx-auto! grid! max-w-md! grid-cols-5! pb-[env(safe-area-inset-bottom)]!">
          {APP_TABS.map(({ label, to, icon: Icon }) => {
            const on = pathname === to;
            return (
              <li key={to}>
                <Link to={to} aria-current={on ? "page" : undefined} className={`flex! h-16! flex-col! items-center! justify-center! gap-1! text-[11px]! font-medium! transition-colors! ${on ? "text-gold!" : "text-muted-foreground! hover:text-foreground!"}`}>
                  <Icon className={`size-5! transition-transform! duration-300! motion-reduce:transition-none! ${on ? "-translate-y-0.5! scale-110!" : ""}`} aria-hidden />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [announcementOpen, setAnnouncementOpen] = useState(true);
  const [scrolled, setScrolled] = useState(0);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(Math.min(window.scrollY, ANNOUNCEMENT_HEIGHT));
      setStuck(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isBarePath(pathname)) return <>{children}</>;

  const top = announcementOpen ? ANNOUNCEMENT_HEIGHT - scrolled : 0;
  return (
    <>
      {announcementOpen && <AnnouncementBar onClose={() => setAnnouncementOpen(false)} />}
      <SiteHeader top={top} pathname={pathname} stuck={stuck} />
      {children}
      <SiteFooter />
      {(pathname === "/" || pathname === "/store") && <AppTabs pathname={pathname} />}
    </>
  );
}
