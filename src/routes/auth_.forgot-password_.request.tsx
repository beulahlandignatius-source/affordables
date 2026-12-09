import { useState, type FormEvent } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { AuthLayout } from "@/components/site/auth-layout";
import { DARK_DOCUMENT, field, label, pageHead, primaryButton } from "@/components/site/page-kit";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth_/forgot-password_/request")({
  head: () => pageHead("Reset Password — Affordables", "Request a password reset link for your AffordablesGH account."),
  staticData: DARK_DOCUMENT,
  component: ForgotPassword,
});

function ForgotPassword() {
  const [state, setState] = useState<"idle" | "busy" | "sent" | "failed">("idle");
  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();
    setState("busy");
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
    setState(error ? "failed" : "sent");
  };
  return (
    <AuthLayout text="Enter your email below to request a password reset link." topLink={<Link to="/auth" className="font-medium text-foreground underline-offset-4 hover:underline">Login</Link>}>
      <form onSubmit={onSubmit} className="grid gap-5">
        <div><label htmlFor="reset-email" className={label}>Email</label><input id="reset-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required className={field} /></div>
        {state === "sent" && <p role="status" className="rounded-2xl border border-border bg-card px-4 py-3 text-sm text-foreground">If that email has an account, a reset link is on its way. Check your inbox.</p>}
        {state === "failed" && <p role="alert" className="rounded-2xl border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-foreground">We couldn't send the link. Please wait a minute and try again.</p>}
        <button type="submit" disabled={state === "busy"} className={`${primaryButton} w-full`}>Request password Reset</button>
      </form>
    </AuthLayout>
  );
}
