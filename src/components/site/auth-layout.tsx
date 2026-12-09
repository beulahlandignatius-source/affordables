import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

/** Full-screen sign-in layout: brand photo on one side, the form on the other. No shared menu or footer. */
export function AuthLayout({ text, children, topLink }: { text: string; children: ReactNode; topLink?: ReactNode }) {
  return (
    <main className="site-shell grid min-h-screen bg-background text-foreground lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="relative hidden overflow-hidden lg:block">
        <img src="/site-assets/169ad6e79a7f5281.jpg" alt="Woman wearing clear Cihan frames" width={1536} height={864} decoding="async" className="absolute inset-0 size-full object-cover object-[36%_50%]" />
        <span aria-hidden className="absolute inset-0 bg-linear-to-t from-panel via-panel/30 to-panel/40" />
        <div className="absolute inset-x-10 bottom-10 text-panel-foreground">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">AffordablesGH</p>
          <p className="mt-3 max-w-md text-4xl font-semibold leading-[1.05] tracking-tighter">Premium eyewear for every style.</p>
          <p className="mt-3 max-w-sm text-sm text-panel-foreground/75">Quality lenses, fashionable frames, and expert prescriptions.</p>
        </div>
      </div>
      <div className="flex min-w-0 flex-col px-5 py-6 md:px-10">
        <div className="flex items-center justify-between gap-4 text-sm">
          <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" aria-hidden /> Home</Link>
          {topLink}
        </div>
        <div className="mx-auto flex w-full max-w-md grow flex-col justify-center py-10">
          <Link to="/" className="self-center">
            <img src="/site-assets/abf5dda42406b644.png" alt="AffordablesGH Logo" width={450} height={149} className="h-12 w-auto" />
          </Link>
          <h1 className="mt-8 text-center text-3xl font-semibold tracking-tight text-foreground">Welcome to Affordables</h1>
          <p className="mt-3 text-center text-sm leading-relaxed text-muted-foreground">{text}</p>
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </main>
  );
}
