import { useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import * as Dialog from "@radix-ui/react-dialog";
import { okBox, panel, problemBox } from "@/components/site/account-kit";
import { DARK_DOCUMENT, field, ghostButton, label, primaryButton } from "@/components/site/page-kit";
import { supabase } from "@/integrations/supabase/client";
import { passwordProblem } from "@/lib/account";
import { profileQuery } from "@/lib/account-data";
import { deleteAccount } from "@/lib/account.functions";
import { normalisePhone } from "@/lib/checkout";

export const Route = createFileRoute("/_authenticated/account/settings")({
  head: () => ({ meta: [{ title: "Account Settings — Affordables" }, { name: "description", content: "Your Affordables profile, password and privacy choices." }, { name: "robots", content: "noindex" }] }),
  staticData: DARK_DOCUMENT,
  component: Settings,
});

function ProfileForm() {
  const queryClient = useQueryClient();
  const { data: profile } = useSuspenseQuery(profileQuery);
  const [name, setName] = useState(profile.fullName);
  const [phone, setPhone] = useState(profile.phone);
  const [problem, setProblem] = useState<string>();
  const save = useMutation({
    mutationFn: async (input: { name: string; phone: string }) => {
      const { error } = await supabase.from("profiles").upsert({ id: profile.id, full_name: input.name, phone: input.phone || null, updated_at: new Date().toISOString() });
      if (error) throw new Error("save failed");
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: profileQuery.queryKey }),
  });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    save.reset();
    const tidyName = name.trim();
    const tidyPhone = phone.trim() === "" ? "" : normalisePhone(phone);
    if (tidyName.length < 2 || tidyName.length > 80) return setProblem("Enter your full name.");
    if (tidyPhone === undefined) return setProblem("Enter a Ghana phone number, like 024 123 4567.");
    setProblem(undefined);
    save.mutate({ name: tidyName, phone: tidyPhone });
  };
  return (
    <form onSubmit={submit} noValidate className={`${panel} grid gap-4`}>
      <h2 className="text-lg font-semibold tracking-tight text-foreground">Profile</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label htmlFor="profile-name" className={label}>Full name</label><input id="profile-name" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" className={field} /></div>
        <div><label htmlFor="profile-phone" className={label}>Phone number</label><input id="profile-phone" type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="024 123 4567" autoComplete="tel" className={field} /></div>
        <div className="sm:col-span-2"><label htmlFor="profile-email" className={label}>Email</label><input id="profile-email" value={profile.email} readOnly className={`${field} text-muted-foreground`} /></div>
      </div>
      {(problem ?? (save.isError ? "We couldn't save your profile. Please try again." : undefined)) && <p role="alert" className={problemBox}>{problem ?? "We couldn't save your profile. Please try again."}</p>}
      {save.isSuccess && !problem && <p role="status" className={okBox}>Profile saved.</p>}
      <button type="submit" disabled={save.isPending} className={`${primaryButton} w-full sm:w-auto sm:justify-self-start`}>Save profile</button>
    </form>
  );
}

function PasswordForm() {
  const [state, setState] = useState<{ kind: "idle" | "busy" | "done" } | { kind: "problem"; text: string }>({ kind: "idle" });
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const target = event.currentTarget;
    const form = new FormData(target);
    const password = String(form.get("password") ?? "");
    const weak = passwordProblem(password, String(form.get("again") ?? ""));
    if (weak) return setState({ kind: "problem", text: weak });
    setState({ kind: "busy" });
    const { error } = await supabase.auth.updateUser({ password, current_password: String(form.get("current") ?? "") });
    if (error) return setState({ kind: "problem", text: error.code === "weak_password" ? "Please choose a stronger password." : error.code === "same_password" ? "Choose a password different from your current one." : "We couldn't change your password. Check your current password and try again." });
    target.reset();
    setState({ kind: "done" });
  };
  return (
    <form onSubmit={submit} className={`${panel} grid gap-4`}>
      <h2 className="text-lg font-semibold tracking-tight text-foreground">Password</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        <div><label htmlFor="password-current" className={label}>Current password</label><input id="password-current" name="current" type="password" autoComplete="current-password" required className={field} /></div>
        <div><label htmlFor="password-new" className={label}>New password</label><input id="password-new" name="password" type="password" autoComplete="new-password" required className={field} /></div>
        <div><label htmlFor="password-again" className={label}>Confirm new password</label><input id="password-again" name="again" type="password" autoComplete="new-password" required className={field} /></div>
      </div>
      {state.kind === "problem" && <p role="alert" className={problemBox}>{state.text}</p>}
      {state.kind === "done" && <p role="status" className={okBox}>Password changed.</p>}
      <button type="submit" disabled={state.kind === "busy"} className={`${primaryButton} w-full sm:w-auto sm:justify-self-start`}>Change password</button>
    </form>
  );
}

function DeleteAccount() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [typed, setTyped] = useState("");
  const remove = useServerFn(deleteAccount);
  const run = useMutation({
    mutationFn: async () => {
      const result = await remove();
      if (!result.ok) throw new Error("delete failed");
    },
    onSuccess: async () => {
      await queryClient.cancelQueries();
      queryClient.clear();
      await supabase.auth.signOut();
      await navigate({ to: "/auth", replace: true });
    },
  });
  return (
    <section className={`${panel} grid gap-3`}>
      <h2 className="text-lg font-semibold tracking-tight text-foreground">Delete my account</h2>
      <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">This removes your profile, saved addresses and saved frames for good. Past orders stay in the shop's records without your account attached.</p>
      <Dialog.Root onOpenChange={() => { setTyped(""); run.reset(); }}>
        <Dialog.Trigger className={`${ghostButton} w-full border-destructive/50 text-destructive hover:bg-destructive/10 sm:w-auto sm:justify-self-start`}>Delete my account</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="glass-veil site-shell fixed inset-0 z-50" />
          <Dialog.Content className="site-shell fixed left-1/2 top-1/2 z-50 w-[min(28rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-[1.75rem] border border-border bg-card p-6 text-foreground">
            <Dialog.Title className="text-xl font-semibold tracking-tight">Delete your account?</Dialog.Title>
            <Dialog.Description className="mt-2 text-sm leading-relaxed text-muted-foreground">This can't be undone. Type DELETE to confirm.</Dialog.Description>
            <label htmlFor="delete-confirm" className="sr-only">Type DELETE to confirm</label>
            <input id="delete-confirm" value={typed} onChange={(event) => setTyped(event.target.value)} autoComplete="off" autoCapitalize="characters" className={`${field} mt-4`} />
            {run.isError && <p role="alert" className={`${problemBox} mt-4`}>We couldn't delete your account. Please try again.</p>}
            <div className="mt-5 grid grid-cols-2 gap-3">
              <Dialog.Close className={`${ghostButton} w-full`}>Keep account</Dialog.Close>
              <button type="button" disabled={typed.trim() !== "DELETE" || run.isPending} onClick={() => run.mutate()} className="inline-flex h-12 w-full items-center justify-center rounded-full bg-destructive px-6 text-sm font-semibold text-destructive-foreground disabled:opacity-50">Delete account</button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}

function Settings() {
  const { data: profile } = useSuspenseQuery(profileQuery);
  return (
    <div className="grid gap-6">
      <ProfileForm />
      {profile.hasPassword && <PasswordForm />}
      <DeleteAccount />
    </div>
  );
}
