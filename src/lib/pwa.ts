/** The one place that registers the offline worker. It never runs in the editor preview, in a frame, in development or with `?sw=off`. */
const WORKER_PATH = "/sw.js";
const PREVIEW_DOMAINS = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"];
const PREVIEW_LABEL = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/;
const DEV_LABEL = /^project--[a-z0-9-]+-dev$/;
const EDITOR_DOMAINS = ["lovableproject.com", "lovableproject-dev.com", "beta.lovable.dev"];

/** Whether this address is a preview of the app rather than the published shop. */
export function isPreviewHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (EDITOR_DOMAINS.some((domain) => host === domain || host.endsWith(`.${domain}`))) return true;
  const label = host.split(".")[0] ?? "";
  return PREVIEW_DOMAINS.some((domain) => host.endsWith(domain)) && (PREVIEW_LABEL.test(label) || DEV_LABEL.test(label));
}

function inFrame(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

async function removeWorker(): Promise<void> {
  const registrations = await navigator.serviceWorker.getRegistrations();
  await Promise.all(registrations.filter((registration) => {
    const script = (registration.active ?? registration.waiting ?? registration.installing)?.scriptURL;
    return script !== undefined && new URL(script).pathname === WORKER_PATH;
  }).map((registration) => registration.unregister()));
}

export async function registerAppWorker(): Promise<void> {
  if (!("serviceWorker" in navigator)) return;
  try {
    const refused = !import.meta.env.PROD || inFrame() || isPreviewHost(window.location.hostname) || new URLSearchParams(window.location.search).get("sw") === "off";
    if (refused) return await removeWorker();
    const registration = await navigator.serviceWorker.register(WORKER_PATH);
    // The worker only keeps pages opened after it took over, so keep the page the shopper is on now.
    const cache = await caches.open(`workbox-runtime-${registration.scope}`);
    if (!(await cache.match(window.location.pathname))) await cache.add(window.location.pathname);
  } catch {
    // Offline support is a bonus; the shop works without it.
  }
}
