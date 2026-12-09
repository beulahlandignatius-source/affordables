import { cart, lineKey, type CartLine } from "@/lib/cart";
import { PRODUCTS, productPhoto } from "@/lib/catalog";

/** Rows whose photo is still in the air: a second tap on the same button is ignored until it lands. */
const flying = new Set<string>();
const FLIGHT_MS = 780;

function onScreen(node: Element | null | undefined): DOMRect | undefined {
  const box = node?.getBoundingClientRect();
  if (!box || box.width < 8 || box.height < 8) return undefined;
  if (box.bottom < 0 || box.top > window.innerHeight || box.right < 0 || box.left > window.innerWidth) return undefined;
  return box;
}

/** The cart icon the shopper can see right now (header bag, or the Cart tab in the installed app). */
function cartTarget(): Element | undefined {
  return Array.from(document.querySelectorAll("[data-cart-target]")).find((node) => onScreen(node));
}

/** Sends a copy of the product's photo from `from` to the cart icon along a curve, shrinking as it goes. */
function fly(src: string, from: DOMRect, target: Element | undefined): Promise<void> {
  const side = Math.min(180, Math.max(64, Math.min(from.width, from.height)));
  const start = { x: from.left + from.width / 2, y: from.top + from.height / 2 };
  const goal = target?.getBoundingClientRect();
  const end = goal ? { x: goal.left + goal.width / 2, y: goal.top + goal.height / 2 } : { x: window.innerWidth - 36, y: 36 };
  // The curve bends through a point above both ends, so the photo lifts off before it dives into the bag.
  const lift = Math.max(90, Math.abs(end.x - start.x) * 0.25);
  const bend = { x: start.x + (end.x - start.x) * 0.35, y: Math.min(start.y, end.y) - lift };
  const steps = 14;
  const frames: Keyframe[] = Array.from({ length: steps + 1 }, (_, index) => {
    const t = index / steps;
    const x = (1 - t) ** 2 * start.x + 2 * (1 - t) * t * bend.x + t ** 2 * end.x;
    const y = (1 - t) ** 2 * start.y + 2 * (1 - t) * t * bend.y + t ** 2 * end.y;
    const scale = 1 - 0.8 * t ** 1.4;
    return { transform: `translate3d(${x - side / 2}px, ${y - side / 2}px, 0) scale(${scale}) rotate(${t * 14}deg)`, opacity: t > 0.85 ? 1 - (t - 0.85) * 3 : 1 };
  });
  const ghost = document.createElement("img");
  ghost.src = src;
  ghost.alt = "";
  ghost.setAttribute("aria-hidden", "true");
  ghost.dataset["flying"] = "true";
  Object.assign(ghost.style, {
    position: "fixed", left: "0", top: "0", width: `${side}px`, height: `${side}px`, objectFit: "cover", borderRadius: "22%",
    boxShadow: "0 18px 40px -12px rgb(0 0 0 / 0.55)", zIndex: "95", pointerEvents: "none", willChange: "transform",
  });
  document.body.append(ghost);
  return ghost.animate(frames, { duration: FLIGHT_MS, easing: "cubic-bezier(0.45, 0, 0.3, 1)", fill: "forwards" }).finished.then(
    () => ghost.remove(),
    () => ghost.remove(),
  ).then(() => {
    target?.animate([{ scale: "1" }, { scale: "1.28" }, { scale: "0.92" }, { scale: "1" }], { duration: 460, easing: "ease-out" });
  });
}

/**
 * Adds a line to the cart the shop's way: the count changes at once, the chosen variant's photo flies from
 * the first of `sources` that is on screen to the cart icon, the icon bounces, then the "added" notice shows.
 * Returns false when the same row is already on its way (a repeated tap).
 */
export function addToCart(line: CartLine, ...sources: (Element | null | undefined)[]): boolean {
  const key = lineKey(line);
  if (flying.has(key)) return false;
  const product = PRODUCTS.find((item) => item.slug === line.slug);
  const variant = product?.variants.find((item) => item.sku === line.sku);
  if (!product || !variant) return false;
  const added = cart.addQuietly(line);
  const photo = productPhoto(product, variant.picks) ?? product.cardImage ?? product.images[0];
  const source = sources.find((node) => onScreen(node) !== undefined);
  const from = onScreen(source);
  // A tile already showing this version's photo (its own crop) sends that exact picture.
  const shown = source instanceof HTMLElement ? source.dataset["flyPhoto"] : undefined;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (added === 0 || !photo || !from || calm) {
    cart.announce(key, added);
    return true;
  }
  flying.add(key);
  void fly(shown ?? photo.src, from, cartTarget()).then(() => {
    flying.delete(key);
    cart.announce(key, added);
  });
  return true;
}
