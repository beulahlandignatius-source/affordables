import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { Bell } from "lucide-react";
import { EmptyState, panel, problemBox } from "@/components/site/account-kit";
import { DARK_DOCUMENT } from "@/components/site/page-kit";
import { Switch } from "@/components/ui/switch";
import { supabase } from "@/integrations/supabase/client";
import { STATUS_LABELS, formatWhen } from "@/lib/account";
import { ordersQuery, profileQuery, type AccountProfile } from "@/lib/account-data";

export const Route = createFileRoute("/_authenticated/account/notifications")({
  head: () => ({ meta: [{ title: "Notifications — Affordables" }, { name: "description", content: "Order updates and how you want to receive them." }, { name: "robots", content: "noindex" }] }),
  staticData: DARK_DOCUMENT,
  component: Notifications,
});

const CHANNELS = [
  { key: "whatsapp", column: "notify_whatsapp", title: "WhatsApp", text: "Order receipts and delivery rider contacts." },
  { key: "sms", column: "notify_sms", title: "SMS", text: "Short text alerts when your order moves." },
  { key: "email", column: "notify_email", title: "Email", text: "Order confirmations and status updates." },
] as const;

function Notifications() {
  const queryClient = useQueryClient();
  const { data: profile } = useSuspenseQuery(profileQuery);
  const { data: orders } = useSuspenseQuery(ordersQuery);
  const updates = orders.flatMap((order) => order.events.map((event) => ({ ...event, reference: order.reference }))).sort((a, b) => b.at.localeCompare(a.at)).slice(0, 30);

  const save = useMutation({
    mutationFn: async ({ column, on }: { key: keyof AccountProfile["notify"]; column: (typeof CHANNELS)[number]["column"]; on: boolean }) => {
      const { error } = await supabase.from("profiles").upsert({ id: profile.id, [column]: on, updated_at: new Date().toISOString() });
      if (error) throw new Error("save failed");
    },
    onMutate: ({ key, on }) => {
      queryClient.setQueryData(profileQuery.queryKey, (current) => (current ? { ...current, notify: { ...current.notify, [key]: on } } : current));
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: profileQuery.queryKey }),
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-start">
      <section>
        <h2 className="mb-4 text-lg font-semibold tracking-tight text-foreground">Order updates</h2>
        {updates.length === 0 ? (
          <EmptyState icon={<Bell className="size-5" aria-hidden />} title="Nothing new" text="When an order of yours moves to its next step, the update shows here." />
        ) : (
          <ul className={`${panel} grid gap-0 divide-y divide-border py-2 md:py-2`}>
            {updates.map((update) => (
              <li key={`${update.reference}-${update.status}-${update.at}`} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 py-4">
                <span aria-hidden className="mt-1.5 size-2 rounded-full bg-gold" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">{update.reference}: {STATUS_LABELS[update.status]}</p>
                  <p className="text-xs text-muted-foreground">{formatWhen(update.at)}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={panel}>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">How to reach me</h2>
        <p className="mt-1 text-sm text-muted-foreground">Choose where you want order updates.</p>
        <ul className="mt-4 grid gap-0 divide-y divide-border">
          {CHANNELS.map((channel) => (
            <li key={channel.key} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4">
              <label htmlFor={`notify-${channel.key}`} className="min-w-0">
                <span className="block text-sm font-medium text-foreground">{channel.title}</span>
                <span className="block text-xs text-muted-foreground">{channel.text}</span>
              </label>
              <Switch id={`notify-${channel.key}`} checked={profile.notify[channel.key]} onCheckedChange={(on) => save.mutate({ key: channel.key, column: channel.column, on })} />
            </li>
          ))}
        </ul>
        {save.isError && <p role="alert" className={problemBox}>We couldn't save that choice. Please try again.</p>}
      </section>
    </div>
  );
}
