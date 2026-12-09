import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import * as Dialog from "@radix-ui/react-dialog";
import { MapPin, Pencil, Plus, Trash2, X } from "lucide-react";
import { EmptyState, panel, problemBox } from "@/components/site/account-kit";
import { DARK_DOCUMENT, field, ghostButton, label, primaryButton } from "@/components/site/page-kit";
import { supabase } from "@/integrations/supabase/client";
import { ADDRESS_LABELS, addressErrors, addressSchema, type AddressInput } from "@/lib/account";
import { addressesQuery, type SavedAddress } from "@/lib/account-data";
import { REGIONS, normaliseGps, normalisePhone } from "@/lib/checkout";

export const Route = createFileRoute("/_authenticated/account/addresses")({
  head: () => ({ meta: [{ title: "My Addresses — Affordables" }, { name: "description", content: "Delivery addresses saved to your Affordables account." }, { name: "robots", content: "noindex" }] }),
  staticData: DARK_DOCUMENT,
  component: Addresses,
});

type Draft = Omit<AddressInput, "label" | "region"> & { label: string; region: string };
const BLANK: Draft = { label: "Home", recipient: "", phone: "", gps: "", street: "", area: "", region: "", landmark: "", isDefault: false };

function AddressForm({ start, id, first, onDone }: { start: Draft; id: string | undefined; first: boolean; onDone: () => void }) {
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState(start);
  const [tried, setTried] = useState(false);
  const errors = tried ? addressErrors(draft) : {};
  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setDraft((current) => ({ ...current, [key]: value }));

  const save = useMutation({
    mutationFn: async (input: AddressInput) => {
      const isDefault = input.isDefault || first;
      // Only one address can be the default.
      if (isDefault) {
        const { error } = await supabase.from("addresses").update({ is_default: false }).eq("is_default", true);
        if (error) throw new Error("save failed");
      }
      const row = {
        label: input.label, recipient: input.recipient, phone: normalisePhone(input.phone) ?? input.phone, gps_code: normaliseGps(input.gps) ?? input.gps,
        street: input.street || null, area: input.area, region: input.region, landmark: input.landmark || null, is_default: isDefault, updated_at: new Date().toISOString(),
      };
      const { error } = id ? await supabase.from("addresses").update(row).eq("id", id) : await supabase.from("addresses").insert(row);
      if (error) throw new Error("save failed");
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: addressesQuery.queryKey });
      onDone();
    },
  });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
    const result = addressSchema.safeParse(draft);
    if (result.success) save.mutate(result.data);
  };
  const text = (key: "recipient" | "phone" | "gps" | "street" | "area" | "landmark", title: string, extra: { placeholder?: string; type?: string; autoComplete?: string } = {}) => (
    <div className="min-w-0">
      <label htmlFor={`address-${key}`} className={label}>{title}</label>
      <input id={`address-${key}`} value={draft[key]} onChange={(event) => set(key, event.target.value)} aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `address-${key}-error` : undefined} className={field} {...extra} />
      {errors[key] && <p id={`address-${key}-error`} role="alert" className="mt-1.5 text-xs text-destructive">{errors[key]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <fieldset>
        <legend className={label}>Save as</legend>
        <div className="flex flex-wrap gap-2">
          {ADDRESS_LABELS.map((name) => (
            <label key={name} className="block">
              <input type="radio" name="address-label" className="peer sr-only" checked={draft.label === name} onChange={() => set("label", name)} />
              <span className="inline-flex h-10 cursor-pointer items-center rounded-full border border-border px-4 text-sm font-medium text-muted-foreground peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">{name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        {text("recipient", "Recipient's full name", { autoComplete: "name" })}
        {text("phone", "Phone number", { type: "tel", placeholder: "024 123 4567", autoComplete: "tel" })}
        {text("gps", "GhanaPost GPS address", { placeholder: "GA-183-8164", autoComplete: "off" })}
        <div className="min-w-0">
          <label htmlFor="address-region" className={label}>Region</label>
          <select id="address-region" value={draft.region} onChange={(event) => set("region", event.target.value)} aria-invalid={Boolean(errors["region"])} className={field}>
            <option value="">Choose a region</option>
            {REGIONS.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
          {errors["region"] && <p role="alert" className="mt-1.5 text-xs text-destructive">{errors["region"]}</p>}
        </div>
        {text("street", "Street name (optional)", { autoComplete: "address-line1" })}
        {text("area", "Town or area", { placeholder: "East Legon", autoComplete: "address-level2" })}
        <div className="sm:col-span-2">{text("landmark", "Landmark (optional)", { placeholder: "Behind the filling station, blue gate" })}</div>
      </div>
      <label className="flex items-center gap-3 text-sm text-foreground">
        <input type="checkbox" checked={draft.isDefault || first} disabled={first} onChange={(event) => set("isDefault", event.target.checked)} className="size-4 shrink-0 rounded border-border accent-(--tint)" /> Use as my default delivery address
      </label>
      {save.isError && <p role="alert" className={problemBox}>We couldn't save this address. Please try again.</p>}
      <button type="submit" disabled={save.isPending} className={`${primaryButton} w-full sm:w-auto sm:justify-self-end`}>Save address</button>
    </form>
  );
}

function Addresses() {
  const queryClient = useQueryClient();
  const { data: addresses } = useSuspenseQuery(addressesQuery);
  /** `"new"`, the address being edited, or nothing when the form is closed. */
  const [editing, setEditing] = useState<SavedAddress | "new">();
  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("addresses").delete().eq("id", id);
      if (error) throw new Error("delete failed");
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: addressesQuery.queryKey }),
  });
  const start: Draft = editing && editing !== "new" ? { label: editing.label, recipient: editing.recipient, phone: editing.phone, gps: editing.gps, street: editing.street, area: editing.area, region: editing.region, landmark: editing.landmark, isDefault: editing.isDefault } : BLANK;

  return (
    <div className="grid gap-5">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <h2 className="truncate text-lg font-semibold tracking-tight text-foreground">Saved addresses</h2>
        <button type="button" onClick={() => setEditing("new")} className={`${primaryButton} h-11`}><Plus className="size-4" aria-hidden /> Add address</button>
      </div>
      {remove.isError && <p role="alert" className={problemBox}>We couldn't remove that address. Please try again.</p>}
      {addresses.length === 0 ? (
        <EmptyState icon={<MapPin className="size-5" aria-hidden />} title="No saved addresses" text="Save your home, office or a family address and pick it in one tap at checkout." />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {addresses.map((address) => (
            <li key={address.id} className={panel}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-foreground">{address.label}</span>
                {address.isDefault && <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold">Default</span>}
              </div>
              <p className="mt-3 text-base font-semibold text-foreground">{address.recipient}</p>
              <p className="text-sm text-muted-foreground">{address.phone}</p>
              <p className="mt-2 text-sm leading-relaxed text-foreground">{[address.gps, address.street, address.area, address.region].filter(Boolean).join(", ")}</p>
              {address.landmark && <p className="text-sm text-muted-foreground">{address.landmark}</p>}
              <div className="mt-4 flex gap-2">
                <button type="button" onClick={() => setEditing(address)} aria-label={`Edit ${address.label} address for ${address.recipient}`} className={`${ghostButton} h-10 px-4`}><Pencil className="size-4" aria-hidden /> Edit</button>
                <button type="button" onClick={() => remove.mutate(address.id)} disabled={remove.isPending} aria-label={`Remove ${address.label} address for ${address.recipient}`} className={`${ghostButton} h-10 px-4`}><Trash2 className="size-4" aria-hidden /> Remove</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Dialog.Root open={editing !== undefined} onOpenChange={(open) => { if (!open) setEditing(undefined); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="glass-veil site-shell fixed inset-0 z-50" />
          <Dialog.Content className="site-shell fixed inset-x-0 bottom-0 z-50 max-h-[92dvh] overflow-y-auto rounded-t-[1.75rem] border border-border bg-card p-5 text-foreground md:inset-auto md:left-1/2 md:top-1/2 md:w-[min(40rem,calc(100vw-2rem))] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-[1.75rem] md:p-7">
            <div className="mb-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
              <Dialog.Title className="truncate text-xl font-semibold tracking-tight">{editing === "new" ? "Add an address" : "Edit address"}</Dialog.Title>
              <Dialog.Close aria-label="Close" className="grid size-10 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"><X className="size-5" aria-hidden /></Dialog.Close>
            </div>
            <Dialog.Description className="sr-only">Delivery address details</Dialog.Description>
            {editing !== undefined && <AddressForm key={editing === "new" ? "new" : editing.id} start={start} id={editing === "new" ? undefined : editing.id} first={addresses.length === 0} onDone={() => setEditing(undefined)} />}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
