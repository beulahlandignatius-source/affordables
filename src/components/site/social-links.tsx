import { ArrowUpRight } from "lucide-react";
import type { IconType } from "react-icons";
import { SiInstagram, SiThreads, SiWhatsapp } from "react-icons/si";
import { SOCIALS } from "@/lib/site-content";

const ICONS: Record<(typeof SOCIALS)[number]["network"], IconType> = { Instagram: SiInstagram, Threads: SiThreads, WhatsApp: SiWhatsapp };

/**
 * The shop's social pages as outlined tiles: brand icon, handle, and an arrow that lifts on hover.
 * `deep` is for navy surfaces (the footer); otherwise the tiles sit on the page colours.
 */
export function SocialLinks({ deep = false, large = false, className = "" }: { deep?: boolean; large?: boolean; className?: string }) {
  const tone = deep
    ? "border-aqua/55 bg-panel-foreground/[0.04] text-panel-foreground/90 hover:border-aqua hover:bg-aqua/10 hover:text-panel-foreground"
    : "border-tint/45 bg-card text-foreground hover:border-tint hover:bg-accent";
  return (
    <ul className={`grid grid-cols-2 gap-2.5 text-sm font-semibold ${className}`}>
      {SOCIALS.map((social) => {
        const Icon = ICONS[social.network];
        return (
          <li key={social.href} className="min-w-0">
            <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`${social.network} ${social.handle}`} className={`group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5 rounded-xl border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${large ? "min-h-16 px-4 py-3" : "min-h-11 px-3 py-2.5"} ${tone}`}>
              <Icon aria-hidden className={`shrink-0 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none ${large ? "size-5" : "size-4"} ${deep ? "text-gold" : "text-tint"}`} />
              <span className="min-w-0">
                {large && <span className={`block text-[10px] font-semibold uppercase tracking-[0.16em] ${deep ? "text-panel-foreground/60" : "text-muted-foreground"}`}>{social.network}</span>}
                <span className="block truncate">{social.handle}</span>
              </span>
              <ArrowUpRight aria-hidden className={`size-3.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none ${deep ? "text-aqua" : "text-tint"}`} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
