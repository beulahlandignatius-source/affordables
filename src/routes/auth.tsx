import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, createFileRoute, useRouter } from "@tanstack/react-router";
import { Eye, EyeOff, MailCheck } from "lucide-react";
import { AuthLayout } from "@/components/site/auth-layout";
import { GoogleButton } from "@/components/site/auth-buttons";
import { DARK_DOCUMENT, field, ghostButton, label, pageHead, primaryButton } from "@/components/site/page-kit";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { passwordProblem, safeNext } from "@/lib/account";
import { useSession } from "@/lib/auth-session";
import { normalisePhone } from "@/lib/checkout";

export const Route = createFileRoute("/auth")({
  head: () => pageHead("Sign In — Affordables", "Sign in or create your AffordablesGH account with Google or your email."),
  staticData: DARK_DOCUMENT,
  validateSearch: (search: Record<string, unknown>): { next?: string } => {
    const next = safeNext(search["next"]);
    return next ? { next } : {};
  },
  component: Auth,
});

const inlineLink = "font-medium text-foreground underline underline-offset-4";
const problemBox = "rounded-2xl border border-destructive/50 bg-destructive/10 px-4 py-3 text-sm text-foreground";

function PasswordField({ id, name, text, extra, autoComplete }: { id: string; name: string; text: string; extra?: ReactNode; autoComplete: string }) {
  const [shown, setShown] = useState(false);
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-foreground">{text}</label>
        {extra}
      </div>
      <div className="relative">
        <input id={id} name={name} type={shown ? "text" : "password"} placeholder="••••••••" autoComplete={autoComplete} required className={`${field} pr-12`} />
        <button type="button" onClick={() => setShown(!shown)} aria-label={shown ? "Hide password" : "Show password"} aria-pressed={shown} className="absolute right-1.5 top-1.5 grid size-9 place-items-center rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground">
          {shown ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
        </button>
      </div>
    </div>
  );
}

/** Where the page to return to after sign-in is kept for this browser tab. */
const NEXT_KEY = "agh-after-sign-in";

function Auth() {
  const router = useRouter();
  const { next } = Route.useSearch();
  const { ready, user } = useSession();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string>();
  /** The email a confirmation link was sent to, or that still needs confirming. */
  const [pending, setPending] = useState<{ email: string; sent: boolean }>();
  const [resent, setResent] = useState(false);

  // Remember the page the customer was shopping on; it survives the trip to Google and back.
  useEffect(() => {
    if (next) window.sessionStorage.setItem(NEXT_KEY, next);
  }, [next]);

  // Signed in (or just came back from Google): carry on where they were, else open their own page.
  useEffect(() => {
    if (!user) return;
    const saved = safeNext(window.sessionStorage.getItem(NEXT_KEY));
    window.sessionStorage.removeItem(NEXT_KEY);
    router.history.replace(saved ?? "/account");
  }, [user, router]);

  const social = async () => {
    setProblem(undefined);
    setBusy(true);
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: `${window.location.origin}/auth` });
    if (result.redirected) return;
    setBusy(false);
    if (result.error) setProblem("Sign-in didn't finish. Please try again.");
  };

  const login = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    setProblem(undefined);
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password: String(form.get("password") ?? "") });
    setBusy(false);
    if (!error) return;
    if (error.code === "email_not_confirmed") setPending({ email, sent: false });
    else setProblem(error.code === "invalid_credentials" ? "That email and password don't match. Please try again." : "We couldn't sign you in. Please try again in a moment.");
  };

  const register = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    const phone = String(form.get("phone") ?? "").trim();
    const tidyPhone = phone === "" ? "" : normalisePhone(phone);
    const weak = passwordProblem(password, String(form.get("password_confirmation") ?? ""));
    if (tidyPhone === undefined) return setProblem("Enter a Ghana phone number, like 024 123 4567, or leave it empty.");
    if (weak) return setProblem(weak);
    setProblem(undefined);
    setBusy(true);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}/auth`, data: { full_name: String(form.get("full_name") ?? "").trim(), phone: tidyPhone } },
    });
    setBusy(false);
    if (error) return setProblem(error.code === "weak_password" ? "Please choose a stronger password." : "We couldn't create your account. Please try again in a moment.");
    // An email that already has an account comes back with no sign-in methods attached.
    if (data.user && (data.user.identities ?? []).length === 0) return setProblem("This email already has an account. Sign in instead.");
    if (!data.session) setPending({ email, sent: true });
  };

  const resend = async () => {
    if (!pending) return;
    setBusy(true);
    const { error } = await supabase.auth.resend({ type: "signup", email: pending.email, options: { emailRedirectTo: `${window.location.origin}/auth` } });
    setBusy(false);
    if (error) setProblem("We couldn't send the email. Please wait a minute and try again.");
    else setResent(true);
  };

  if (pending) {
    return (
      <AuthLayout text="One more step to finish setting up your account.">
        <div className="rounded-[1.75rem] border border-border bg-card p-6 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-muted text-tint"><MailCheck className="size-5" aria-hidden /></span>
          <h2 className="mt-4 text-xl font-semibold tracking-tight text-foreground">Confirm your email</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pending.sent ? "We sent a confirmation link to" : "Your email isn't confirmed yet. Open the link we sent to"} <span className="font-medium text-foreground">{pending.email}</span>, then sign in.</p>
          {resent && <p role="status" className="mt-4 text-sm text-foreground">A new link is on its way.</p>}
          {problem && <p role="alert" className={`${problemBox} mt-4 text-left`}>{problem}</p>}
          <div className="mt-6 grid gap-3">
            <button type="button" onClick={resend} disabled={busy} className={`${ghostButton} w-full`}>Resend confirmation email</button>
            <button type="button" onClick={() => { setPending(undefined); setResent(false); setProblem(undefined); setMode("login"); }} className={`${primaryButton} w-full`}>Back to sign in</button>
          </div>
        </div>
      </AuthLayout>
    );
  }

  const waiting = busy || !ready || user !== null;
  return (
    <AuthLayout text={mode === "login" ? "Sign in to follow your orders, saved frames and addresses." : "Create your account to follow orders and save your favourite frames."}>
      <div className="grid gap-3">
        <GoogleButton onClick={() => void social()} disabled={waiting} />
      </div>
      <div className="my-6 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 text-xs uppercase tracking-[0.14em] text-muted-foreground"><span className="h-px bg-border" />or<span className="h-px bg-border" /></div>

      {mode === "login" ? (
        <form onSubmit={login} className="grid gap-5">
          <div><label htmlFor="login-email" className={label}>Email</label><input id="login-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required className={field} /></div>
          <PasswordField id="login-password" name="password" text="Password" autoComplete="current-password" extra={<Link to="/auth/forgot-password/request" className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">Forgot password?</Link>} />
          {problem && <p role="alert" className={problemBox}>{problem}</p>}
          <button type="submit" disabled={waiting} className={`${primaryButton} w-full`}>Sign In</button>
        </form>
      ) : (
        <form onSubmit={register} className="grid gap-5">
          <div><label htmlFor="register-name" className={label}>Full Name</label><input id="register-name" name="full_name" type="text" placeholder="Ama Mensah" autoComplete="name" required minLength={2} maxLength={80} className={field} /></div>
          <div><label htmlFor="register-email" className={label}>Email</label><input id="register-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required className={field} /></div>
          <div><label htmlFor="register-phone" className={label}>Phone (optional)</label><input id="register-phone" name="phone" type="tel" placeholder="024 123 4567" autoComplete="tel" className={field} /></div>
          <PasswordField id="register-password" name="password" text="Password" autoComplete="new-password" />
          <PasswordField id="register-password-confirmation" name="password_confirmation" text="Confirm password" autoComplete="new-password" />
          {problem && <p role="alert" className={problemBox}>{problem}</p>}
          <button type="submit" disabled={waiting} className={`${primaryButton} w-full`}>Create Account</button>
        </form>
      )}

      <p className="mt-6 text-center text-sm text-muted-foreground">
        {mode === "login" ? "New to Affordables?" : "Already have an account?"}{" "}
        <button type="button" onClick={() => { setMode(mode === "login" ? "register" : "login"); setProblem(undefined); }} className={inlineLink}>{mode === "login" ? "Create an account" : "Sign in"}</button>
      </p>
      <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">By continuing, you agree to our <Link to="/terms" className={inlineLink}>Terms of Service</Link> and <Link to="/privacy-policy" className={inlineLink}>Privacy Policy.</Link></p>
    </AuthLayout>
  );
}
