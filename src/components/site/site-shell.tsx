import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, ArrowUpRight, Mail, Menu, Phone, Search, ShoppingBag, Truck, RotateCcw, User, X } from "lucide-react";
import { useEffect, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { FOOTER_COLUMNS, PRIMARY_NAV, SECONDARY_NAV, isBarePath, needsMenuOffset, searchSite, type SearchEntry } from "@/lib/site-nav";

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
    <div data-site-shell="" className="site-shell relative! z-40! flex! h-10! items-center! justify-center! gap-6! bg-primary! px-12! text-xs! text-primary-foreground!">
      <span className="hidden! items-center! gap-1.5! text-primary-foreground/70! lg:flex!"><Truck className="size-3.5!" aria-hidden /> Delivery nationwide</span>
      <p className="truncate! tracking-wide!">
        5% off everything this season <span className="mx-1.5! text-primary-foreground/50!">·</span> Use code{" "}
        <span className="rounded-full! bg-primary-foreground/15! px-2! py-0.5! font-semibold! tracking-widest!">TESTPROMO</span>
        <Link to="/promotions" className="ml-3! font-medium! text-primary-foreground! underline! underline-offset-4! hover:text-gold!">Details</Link>
      </p>
      <span className="hidden! items-center! gap-1.5! text-primary-foreground/70! lg:flex!"><RotateCcw className="size-3.5!" aria-hidden /> 30-day returns</span>
      <button type="button" onClick={onClose} aria-label="Dismiss announcement" className="absolute! right-3! top-1/2! grid! size-7! -translate-y-1/2! place-items-center! rounded-full! text-primary-foreground/70! transition-colors! hover:bg-primary-foreground/15! hover:text-primary-foreground!">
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
        <Dialog.Overlay className="site-shell fixed! inset-0! z-[60]! bg-primary/40! backdrop-blur-sm!" />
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
        <Dialog.Overlay className="site-shell fixed! inset-0! z-[60]! bg-primary/40! backdrop-blur-sm! lg:hidden!" />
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
                className="flex! items-center! justify-between! border-b! border-border! py-3.5! text-2xl! font-semibold! tracking-tight! text-foreground! aria-[current=page]:text-accent!">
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

function SiteHeader({ top, pathname }: { top: number; pathname: string }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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

  return (
    <>
      <header data-site-shell="" style={{ top }} className="site-shell pointer-events-none! fixed! inset-x-0! z-50! px-3! md:px-6!">
        <div className="pointer-events-auto! mx-auto! grid! h-14! max-w-6xl! grid-cols-[minmax(0,1fr)_auto]! items-center! gap-2! rounded-full! border! border-border! bg-background/90! pl-5! pr-2! text-foreground! shadow-float! backdrop-blur-xl! lg:grid-cols-[auto_minmax(0,1fr)_auto]! lg:gap-6!">
          <Link to="/" aria-label="AffordablesGH home" className="flex! min-w-0! items-center! text-primary!"><Logo className="h-7!" /></Link>
          <nav aria-label="Main" className="hidden! items-center! justify-center! gap-0.5! lg:flex!">
            {PRIMARY_NAV.map((item) => (
              <Link key={item.to} to={item.to} aria-current={isActive(pathname, item.to) ? "page" : undefined}
                className="rounded-full! px-3.5! py-2! text-sm! font-medium! text-foreground/70! transition-colors! hover:bg-muted! hover:text-foreground! aria-[current=page]:bg-primary! aria-[current=page]:text-primary-foreground!">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex! items-center! gap-0.5!">
            <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search" className="hidden! h-10! items-center! gap-2! rounded-full! bg-muted! pl-3.5! pr-2! text-sm! text-muted-foreground! transition-colors! hover:text-foreground! xl:flex!">
              <Search className="size-4!" aria-hidden /> Search
              <kbd className="rounded-md! border! border-border! bg-background! px-1.5! py-0.5! font-sans! text-[11px]! font-medium!">Ctrl K</kbd>
            </button>
            <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search" className={`${iconButton} xl:hidden!`}><Search className="size-[1.125rem]!" aria-hidden /></button>
            <Link to="/auth" aria-label="Account" className={`${iconButton} hidden! sm:grid!`}><User className="size-[1.125rem]!" aria-hidden /></Link>
            <Link to="/cart" aria-label="Cart" className={iconButton}><ShoppingBag className="size-[1.125rem]!" aria-hidden /></Link>
            <button type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu" className="grid! size-10! shrink-0! place-items-center! rounded-full! bg-primary! text-primary-foreground! lg:hidden!"><Menu className="size-[1.125rem]!" aria-hidden /></button>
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
    <footer data-site-shell="" className="site-shell relative! overflow-hidden! bg-primary! text-primary-foreground!">
      <div className="mx-auto! max-w-6xl! px-5! md:px-8!">
        <div className="grid! gap-8! border-b! border-primary-foreground/15! py-14! md:grid-cols-[minmax(0,1fr)_auto]! md:items-end! md:py-20!">
          <div>
            <p className="text-[11px]! font-semibold! uppercase! tracking-[0.22em]! text-gold!">AffordablesGH</p>
            <h2 className="mt-4! max-w-2xl! text-4xl! font-semibold! leading-[1.05]! tracking-tight! text-primary-foreground! md:text-6xl!">Premium eyewear for every style.</h2>
            <p className="mt-5! max-w-md! text-base! leading-relaxed! text-primary-foreground/70!">Quality lenses, fashionable frames, and expert prescriptions.</p>
          </div>
          <div className="flex! flex-wrap! gap-3!">
            <Link to="/store" className="inline-flex! h-12! items-center! gap-2! rounded-full! bg-primary-foreground! px-6! text-sm! font-semibold! text-primary! transition-transform! hover:-translate-y-0.5!">Shop the collection <ArrowRight className="size-4!" aria-hidden /></Link>
            <Link to="/virtual-try-on" className="inline-flex! h-12! items-center! rounded-full! border! border-primary-foreground/30! px-6! text-sm! font-semibold! text-primary-foreground! transition-colors! hover:bg-primary-foreground/10!">Try on virtually</Link>
          </div>
        </div>

        <div className="grid! grid-cols-2! gap-x-6! gap-y-10! py-14! md:grid-cols-[1.3fr_1fr_1fr_1fr]!">
          <div className="col-span-2! md:col-span-1!">
            <p className="text-[11px]! font-semibold! uppercase! tracking-[0.18em]! text-primary-foreground/50!">Contact us</p>
            <ul className="mt-5! flex! flex-col! gap-3! text-sm!">
              <li><a href="tel:+233300000001" className="inline-flex! items-center! gap-2.5! text-primary-foreground/80! transition-colors! hover:text-primary-foreground!"><Phone className="size-4!" aria-hidden /> +233 30 000 0001</a></li>
              <li><a href="mailto:hello@affordablesgh.com" className="inline-flex! items-center! gap-2.5! text-primary-foreground/80! transition-colors! hover:text-primary-foreground!"><Mail className="size-4!" aria-hidden /> hello@affordablesgh.com</a></li>
            </ul>
          </div>
          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="text-[11px]! font-semibold! uppercase! tracking-[0.18em]! text-primary-foreground/50!">{column.title}</p>
              <ul className="mt-5! flex! flex-col! gap-3! text-sm!">
                {column.links.map((link) => (
                  <li key={link.to}><Link to={link.to} className="text-primary-foreground/80! transition-colors! hover:text-primary-foreground!">{link.label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex! flex-col! gap-2! border-t! border-primary-foreground/15! py-6! text-xs! text-primary-foreground/60! sm:flex-row! sm:items-center! sm:justify-between!">
          <p>© 2026 Affordables. All rights reserved.</p>
          <p>Delivery nationwide · 30-day returns</p>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none! mx-auto! h-16! max-w-6xl! overflow-hidden! px-5! text-primary-foreground/10! sm:h-28! md:h-40! md:px-8!">
        <span style={LOGO_MASK} className="block! aspect-[450/149]! w-full! bg-current!" />
      </div>
    </footer>
  );
}

/** Shared announcement strip, floating menu and footer around every public page. */
export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [announcementOpen, setAnnouncementOpen] = useState(true);
  const [scrolled, setScrolled] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(Math.min(window.scrollY, ANNOUNCEMENT_HEIGHT));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isBarePath(pathname)) return <>{children}</>;

  const top = 12 + (announcementOpen ? ANNOUNCEMENT_HEIGHT - scrolled : 0);
  return (
    <>
      {announcementOpen && <AnnouncementBar onClose={() => setAnnouncementOpen(false)} />}
      <SiteHeader top={top} pathname={pathname} />
      {needsMenuOffset(pathname) ? <div className="pt-20!">{children}</div> : children}
      <SiteFooter />
    </>
  );
}
