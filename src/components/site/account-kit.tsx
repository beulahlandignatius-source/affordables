import type { CSSProperties, ReactNode } from "react";
import { Check, ClipboardCheck, Glasses, ImageOff, MapPin, Package, Truck } from "lucide-react";
import { lookupSku, productPhoto } from "@/lib/catalog";
import { STATUS_LABELS, orderProgress } from "@/lib/account";
import { ORDER_STATUSES, stageIndex, stageTimes, type OrderEvent, type OrderStatus } from "@/lib/order-status";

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

const STEP_ICONS = [ClipboardCheck, Glasses, Package, Truck, MapPin] as const;
const STEP_SHORT: Record<OrderStatus, string> = { placed: "Placed", preparing: "Preparing", packed: "Packed", on_the_way: "On the way", delivered: "Delivered" };
const shortDay = (iso: string) => {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "Africa/Accra" });
};

/** An order's journey as a row of steps: reached steps are filled, the current one pulses, later ones stay quiet. Dates show only for steps the order really reached. */
export function OrderSteps({ reference, status, placedAt, events }: { reference: string; status: OrderStatus; placedAt: string; events: OrderEvent[] }) {
  const current = stageIndex(status);
  const finished = current === ORDER_STATUSES.length - 1;
  const times = stageTimes({ reference, status, updatedAt: placedAt, events });
  return (
    <ol aria-label={`Progress: ${STATUS_LABELS[status]}`} className="relative grid grid-cols-5">
      <span aria-hidden className="absolute inset-x-[10%] top-4 h-0.5 rounded-full bg-muted" />
      <span aria-hidden style={{ "--share": orderProgress(status) } as CSSProperties} className="absolute left-[10%] top-4 h-0.5 w-[calc(80%*var(--share))] origin-left rounded-full bg-gold transition-[width] duration-700 ease-out motion-reduce:transition-none" />
      {ORDER_STATUSES.map((step, index) => {
        const Icon = STEP_ICONS[index] ?? Package;
        const reached = index <= current;
        const at = times[index];
        return (
          <li key={step} aria-current={index === current ? "step" : undefined} className="relative grid min-w-0 content-start justify-items-center gap-1.5 text-center">
            <span className={`grid size-8 place-items-center rounded-full border-2 ${index < current || finished ? "border-gold bg-gold text-panel" : index === current ? "anim-pulse border-gold bg-card text-gold" : "border-muted bg-card text-muted-foreground"}`}>
              {index < current || (finished && index === current) ? <Check className="size-4" aria-hidden /> : <Icon className="size-4" aria-hidden />}
            </span>
            <span className={`text-[10px] font-semibold leading-tight sm:text-xs ${reached ? "text-foreground" : "text-muted-foreground"}`}>{STEP_SHORT[step]}</span>
            {at && <span className="text-[10px] leading-none text-muted-foreground">{shortDay(at)}</span>}
          </li>
        );
      })}
    </ol>
  );
}

/** "Paid", "Refunded" or "Not paid yet", from the order's payment status. */
export function paymentStatusLabel(status: string): string {
  return status === "paid" ? "Paid" : status === "refunded" ? "Refunded" : "Not paid yet";
}

export function PaymentBadge({ status }: { status: string }) {
  const paid = status === "paid";
  return <span className={`inline-flex h-7 shrink-0 items-center rounded-full border px-3 text-xs font-semibold ${paid ? "border-border bg-muted text-foreground" : "border-border text-muted-foreground"}`}>{paymentStatusLabel(status)}</span>;
}
