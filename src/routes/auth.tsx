import { useState, type FormEvent, type ReactNode } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Eye, EyeOff, KeyRound } from "lucide-react";
import { AuthLayout } from "@/components/site/auth-layout";
import { DARK_DOCUMENT, PreviewNote, field, ghostButton, label, pageHead, primaryButton } from "@/components/site/page-kit";

export const Route = createFileRoute("/auth")({
  head: () => pageHead("Sign In — Affordables", "Login or register to create a new AffordablesGH account."),
  staticData: DARK_DOCUMENT,
  component: Auth,
});

const TABS = ["Login", "Register"] as const;
const inlineLink = "font-medium text-foreground underline underline-offset-4";
const checkbox = "size-4 shrink-0 rounded border-border accent-(--tint)";

function PasswordField({ id, name, text, extra }: { id: string; name: string; text: string; extra?: ReactNode }) {
  const [shown, setShown] = useState(false);
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-foreground">{text}</label>
        {extra}
      </div>
      <div className="relative">
        <input id={id} name={name} type={shown ? "text" : "password"} placeholder="••••••••" required className={`${field} pr-12`} />
        <button type="button" onClick={() => setShown(!shown)} aria-label={shown ? "Hide password" : "Show password"} aria-pressed={shown} className="absolute right-1.5 top-1.5 grid size-9 place-items-center rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground">
          {shown ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
        </button>
      </div>
    </div>
  );
}

function Auth() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Login");
  const [note, setNote] = useState(false);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNote(true);
  };
  const preview = note && <PreviewNote>This is a design preview, so accounts aren't available yet.</PreviewNote>;
  return (
    <AuthLayout text="Enter your email below to login or register to create a new account">
      <div role="tablist" aria-label="Account" className="grid grid-cols-2 gap-1 rounded-full bg-muted p-1">
        {TABS.map((name) => (
          <button key={name} type="button" role="tab" id={`tab-${name}`} aria-selected={tab === name} aria-controls={`panel-${name}`} onClick={() => { setTab(name); setNote(false); }} className={`h-10 rounded-full text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-ring ${tab === name ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>{name}</button>
        ))}
      </div>

      {tab === "Login" ? (
        <form onSubmit={onSubmit} role="tabpanel" id="panel-Login" aria-labelledby="tab-Login" className="mt-6 grid gap-5">
          <div><label htmlFor="login-email" className={label}>Email</label><input id="login-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required className={field} /></div>
          <PasswordField id="login-password" name="password" text="Password" extra={<Link to="/auth/forgot-password/request" className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">Forgot password?</Link>} />
          <label className="flex items-center gap-3 text-sm text-muted-foreground"><input type="checkbox" name="rememberme" className={checkbox} /> Remember me for 30 days</label>
          {preview}
          <button type="submit" className={`${primaryButton} w-full`}>Sign In</button>
          <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 text-xs uppercase tracking-[0.14em] text-muted-foreground"><span className="h-px bg-border" />or<span className="h-px bg-border" /></div>
          <button type="button" onClick={() => setNote(true)} className={`${ghostButton} w-full`}><KeyRound className="size-4" aria-hidden /> Sign in with a passkey</button>
        </form>
      ) : (
        <form onSubmit={onSubmit} role="tabpanel" id="panel-Register" aria-labelledby="tab-Register" className="mt-6 grid gap-5">
          <div><label htmlFor="register-name" className={label}>Full Name</label><input id="register-name" name="full_name" type="text" placeholder="John Doe" autoComplete="name" required className={field} /></div>
          <div><label htmlFor="register-email" className={label}>Email</label><input id="register-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required className={field} /></div>
          <div><label htmlFor="register-phone" className={label}>Phone</label><input id="register-phone" name="phone" type="tel" placeholder="+233 123 456 789" autoComplete="tel" required className={field} /></div>
          <PasswordField id="register-password" name="password" text="Password" />
          <PasswordField id="register-password-confirmation" name="password_confirmation" text="Password Confirmation" />
          <div className="flex items-start gap-3 text-sm text-muted-foreground">
            <input id="register-terms" type="checkbox" name="terms" required className={`${checkbox} mt-0.5`} />
            <label htmlFor="register-terms">I agree to the <Link to="/terms" className={inlineLink}>Terms of Service</Link> and <Link to="/privacy-policy" className={inlineLink}>Privacy Policy</Link></label>
          </div>
          {preview}
          <button type="submit" className={`${primaryButton} w-full`}>Create Account</button>
        </form>
      )}

      <p className="mt-8 text-center text-xs leading-relaxed text-muted-foreground">By clicking continue, you agree to our <Link to="/terms" className={inlineLink}>Terms of Service</Link> and <Link to="/privacy-policy" className={inlineLink}>Privacy Policy.</Link></p>
    </AuthLayout>
  );
}
