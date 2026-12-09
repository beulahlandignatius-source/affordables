import { useNavigate, useRouterState } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { useWishlist } from "@/hooks/use-wishlist";
import type { Product } from "@/lib/catalog";

/** Round heart over a product photo: saves the frame to the account, or opens sign-in and comes back to this page. */
export function SaveButton({ product, className = "" }: { product: Product; className?: string }) {
  const wishlist = useWishlist();
  const navigate = useNavigate();
  const here = useRouterState({ select: (state) => state.location.href });
  const on = wishlist.has(product.slug);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? `Remove ${product.name} from saved frames` : `Save ${product.name}`}
      onClick={() => (wishlist.signedIn ? wishlist.toggle(product.slug, !on) : void navigate({ to: "/auth", search: { next: here } }))}
      className={`glass-chip z-2 grid size-9 place-items-center rounded-full transition-transform duration-300 hover:scale-105 active:scale-90 focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none ${className}`}
    >
      <Heart key={String(on)} className={`size-4 ${on ? "anim-pop fill-gold text-gold" : ""}`} aria-hidden />
    </button>
  );
}
