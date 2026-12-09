import type { ReactNode } from "react";
import { ImageOff } from "lucide-react";
import { lookupSku, productPhoto } from "@/lib/catalog";
import { STATUS_LABELS } from "@/lib/account";
import type { OrderStatus } from "@/lib/order-status";

/** Shared pieces of the account area. */

export const panel = "rounded-[1.75rem] border border-border bg-card p-5 md:p-7";
export const problemBox = "rounded-2xl border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-foreground";
export const okBox = "rounded-2xl border border-border bg-muted px-4 py-3 text-sm text-foreground";

export function StatusBadge({ status }: { status: OrderStatus }) {
  const done = status === "delivered";
  return <span className={`inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-semibold ${done ? "bg-muted text-foreground" : "bg-gold/15 text-gold"}`}><span aria-hidden className="size-1.5 rounded-full bg-current" />{STATUS_LABELS[status]}</span>;
}

/** Small square photo of an ordered item, found from its product code. */
export function ItemThumb({ sku, name }: { sku: string; name: string }) {
  const match = sku ? lookupSku(sku).exact : undefined;
  const image = match ? productPhoto(match.product, match.variant.picks) : undefined;
  return (
    <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-2xl bg-muted text-muted-foreground">
      {image ? <img src={image.src} alt={name} width={112} height={112} loading="lazy" decoding="async" className="size-full object-cover" /> : <ImageOff className="size-5" aria-hidden />}
    </span>
  );
}

export function EmptyState({ icon, title, text, children }: { icon: ReactNode; title: string; text: string; children?: ReactNode }) {
  return (
    <div className={`${panel} grid justify-items-center py-12 text-center`}>
      <span className="grid size-12 place-items-center rounded-full bg-muted text-tint">{icon}</span>
      <h2 className="mt-4 text-lg font-semibold tracking-tight text-foreground">{title}</h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{text}</p>
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}
