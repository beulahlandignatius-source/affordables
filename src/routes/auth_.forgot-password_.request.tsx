import { useState, type FormEvent } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { AuthLayout } from "@/components/site/auth-layout";
import { DARK_DOCUMENT, PreviewNote, field, label, pageHead, primaryButton } from "@/components/site/page-kit";

export const Route = createFileRoute("/auth_/forgot-password_/request")({
  head: () => pageHead("Reset Password — Affordables", "Request a password reset link for your AffordablesGH account."),
  staticData: DARK_DOCUMENT,
  component: ForgotPassword,
});

function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };
  return (
    <AuthLayout text="Enter your email below to request a password reset link." topLink={<Link to="/auth" className="font-medium text-foreground underline-offset-4 hover:underline">Login</Link>}>
      <form onSubmit={onSubmit} className="grid gap-5">
        <div><label htmlFor="reset-email" className={label}>Email</label><input id="reset-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required className={field} /></div>
        {sent && <PreviewNote>This is a design preview, so no reset link was sent.</PreviewNote>}
        <button type="submit" className={`${primaryButton} w-full`}>Request password Reset</button>
      </form>
    </AuthLayout>
  );
}
