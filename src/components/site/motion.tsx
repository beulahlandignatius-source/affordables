import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Fades and lifts its content in the first time it scrolls into view. Content stays visible without scripts. */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    setHidden(true);
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setHidden(false);
        observer.disconnect();
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` } as CSSProperties}
      className={`transition-[opacity,transform,filter] duration-700 ease-out motion-reduce:transition-none ${hidden ? "translate-y-8 opacity-0 blur-sm" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

/** Hours, minutes and seconds left until midnight, ticking; dashes until the page is live. */
export function useMidnightCountdown(): [string, string, string] {
  const [left, setLeft] = useState<number>();
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      setLeft(Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000)));
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);
  if (left === undefined) return ["--", "--", "--"];
  const pad = (value: number) => String(value).padStart(2, "0");
  return [pad(Math.floor(left / 3600)), pad(Math.floor((left % 3600) / 60)), pad(left % 60)];
}

/** Writes how far the page has scrolled into `--scroll` on the element, for gentle depth effects. Off under reduced motion. */
export function useScrollDepth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const write = () => { frame = 0; node.style.setProperty("--scroll", String(Math.min(window.scrollY, 900))); };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(write); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); window.cancelAnimationFrame(frame); };
  }, []);
  return ref;
}
