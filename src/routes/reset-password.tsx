import { useEffect, useState, type FormEvent } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { AuthLayout } from "@/components/site/auth-layout";
import { DARK_DOCUMENT, field, label, pageHead, primaryButton } from "@/components/site/page-kit";
import { supabase } from "@/integrations/supabase/client";
import { passwordProblem } from "@/lib/account";
import { useSession } from "@/lib/auth-session";

export const Route = createFileRoute("/reset-password")({
  head: () => ({ meta: [...pageHead("Choose a New Password — Affordables", "Set a new password for your AffordablesGH account.").meta, { name: "robots", content: "noindex" }] }),
  staticData: DARK_DOCUMENT,
  component: ResetPassword,
});

function ResetPassword() {
  const navigate = useNavigate();
  const { ready, user } = useSession();
  /** True when the page was opened from a reset email. */
  const [fromLink, setFromLink] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string>();
  useEffect(() => {
    if (window.location.hash.includes("type=recovery")) setFromLink(true);
  }, []);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") ?? "");
    const weak = passwordProblem(password, String(form.get("again") ?? ""));
    if (weak) return setProblem(weak);
    setProblem(undefined);
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) return setProblem(error.code === "weak_password" ? "Please choose a stronger password." : error.code === "same_password" ? "Choose a password you haven't used here before." : "We couldn't save the new password. Please request a new link.");
    await navigate({ to: "/account", replace: true });
  };

  const usable = ready && user !== null;
  return (
    <AuthLayout text="Choose a new password for your account." topLink={<Link to="/auth" className="font-medium text-foreground underline-offset-4 hover:underline">Login</Link>}>
      {ready && !usable ? (
        <div className="rounded-[1.75rem] border border-border bg-card p-6 text-center">
          <p className="text-sm leading-relaxed text-muted-foreground">{fromLink ? "This reset link has expired or was already used." : "Open this page from the link in your reset email."}</p>
          <Link to="/auth/forgot-password/request" className={`${primaryButton} mt-5 w-full`}>Request a new link</Link>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="grid gap-5">
          <div><label htmlFor="new-password" className={label}>New password</label><input id="new-password" name="password" type="password" autoComplete="new-password" required className={field} /></div>
          <div><label htmlFor="new-password-again" className={label}>Confirm new password</label><input id="new-password-again" name="again" type="password" autoComplete="new-password" required className={field} /></div>
          {problem && <p role="alert" className="rounded-2xl border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-foreground">{problem}</p>}
          <button type="submit" disabled={busy || !usable} className={`${primaryButton} w-full`}>Save new password</button>
        </form>
      )}
    </AuthLayout>
  );
}
