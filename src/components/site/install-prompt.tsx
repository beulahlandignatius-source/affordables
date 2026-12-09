import { useEffect, useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { Download, Share, X } from "lucide-react";

/** Chrome and Android's install offer, held until the shopper taps Install. */
type InstallOffer = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };

const DISMISSED_KEY = "affordables:install-dismissed";
/** Days before the card may show again after "Not now". */
const QUIET_DAYS = 14;
/** Pages where the card would sit on top of buying controls. */
const QUIET_PATHS = ["/products/", "/checkout", "/cart", "/auth", "/order-confirmed"];

function recentlyDismissed(): boolean {
  try {
    const at = Number(window.localStorage.getItem(DISMISSED_KEY));
    return Number.isFinite(at) && at > 0 && Date.now() - at < QUIET_DAYS * 86_400_000;
  } catch {
    return false;
  }
}

/** A small card offering to put the shop on the home screen: one tap where the browser allows it, steps on iPhone. */
export function InstallPrompt() {
  const [offer, setOffer] = useState<InstallOffer>();
  const [iosSteps, setIosSteps] = useState(false);
  const [closed, setClosed] = useState(true);
  const path = useLocation({ select: (location) => location.pathname });

  useEffect(() => {
    const installed = window.matchMedia("(display-mode: standalone)").matches || ("standalone" in navigator && navigator.standalone === true);
    if (installed || recentlyDismissed()) return;
    setClosed(false);
    const onOffer = (event: Event) => {
      event.preventDefault();
      setOffer(event as InstallOffer);
    };
    const onInstalled = () => setClosed(true);
    window.addEventListener("beforeinstallprompt", onOffer);
    window.addEventListener("appinstalled", onInstalled);
    // iPhone and iPad Safari have no install offer; the shopper adds the app from the Share menu.
    const agent = navigator.userAgent;
    const apple = /iPad|iPhone|iPod/.test(agent) || (agent.includes("Macintosh") && navigator.maxTouchPoints > 1);
    if (apple && !/CriOS|FxiOS|EdgiOS/.test(agent)) setIosSteps(true);
    return () => {
      window.removeEventListener("beforeinstallprompt", onOffer);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const dismiss = () => {
    setClosed(true);
    try {
      window.localStorage.setItem(DISMISSED_KEY, String(Date.now()));
    } catch {
      // Private browsing: the card simply shows again next visit.
    }
  };
  const install = async () => {
    if (!offer) return;
    await offer.prompt();
    const { outcome } = await offer.userChoice;
    setOffer(undefined);
    if (outcome === "accepted") setClosed(true);
    else dismiss();
  };

  if (closed || (!offer && !iosSteps) || QUIET_PATHS.some((quiet) => path.startsWith(quiet))) return null;
  return (
    <aside data-no-print aria-label="Install the Affordables app" className="site-shell anim-rise glass-sheet fixed inset-x-3 bottom-3 z-40 mx-auto grid max-w-md grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-3xl border border-border p-3 text-foreground shadow-float sm:bottom-5">
      <img src="/icon-192.png" alt="" width={48} height={48} className="size-12 rounded-2xl" />
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold">Get the Affordables app</p>
        {offer ? (
          <p className="text-xs leading-snug text-muted-foreground">Add it to your home screen for quicker shopping and order tracking.</p>
        ) : (
          <p className="text-xs leading-snug text-muted-foreground">Tap <Share className="inline size-3.5 -translate-y-px" aria-label="Share" /> in Safari, then “Add to Home Screen”.</p>
        )}
        {offer && (
          <div className="mt-2 flex gap-2">
            <button type="button" onClick={() => void install()} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
              <Download className="size-3.5" aria-hidden /> Install
            </button>
            <button type="button" onClick={dismiss} className="inline-flex h-9 items-center rounded-full border border-border px-4 text-xs font-semibold transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring">Not now</button>
          </div>
        )}
      </div>
      <button type="button" aria-label="Close" onClick={dismiss} className="grid size-9 place-items-center self-start rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring">
        <X className="size-4" aria-hidden />
      </button>
    </aside>
  );
}
