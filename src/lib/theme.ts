import { useSyncExternalStore } from "react";

/** The site opens in its dark brand colours; visitors may switch to a light version, saved on the device. */
export type Theme = "dark" | "light";

const KEY = "affordables-theme";

/** Runs in <head> before the first paint, so a saved light choice never flashes dark. */
export const THEME_SCRIPT = `try{if(localStorage.getItem("${KEY}")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

const listeners = new Set<() => void>();

export function nextTheme(theme: Theme): Theme {
  return theme === "dark" ? "light" : "dark";
}

function readTheme(): Theme {
  return document.documentElement.dataset["theme"] === "light" ? "light" : "dark";
}

function apply(theme: Theme) {
  const root = document.documentElement;
  if (theme === "light") root.dataset["theme"] = "light";
  else delete root.dataset["theme"];
  try {
    window.localStorage.setItem(KEY, theme);
  } catch {
    /* Private browsing: the choice lasts for this visit only. */
  }
  listeners.forEach((listener) => listener());
}

/**
 * Switches the theme. With an origin point (the switch that was pressed) the new colours spread
 * out from it in a circle; without one, or under reduced motion, the change is instant.
 */
export function setTheme(theme: Theme, origin?: { x: number; y: number }) {
  const root = document.documentElement;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!origin || still || typeof document.startViewTransition !== "function") {
    apply(theme);
    return;
  }
  root.dataset["themeSwitch"] = "";
  const transition = document.startViewTransition(() => apply(theme));
  const radius = Math.hypot(Math.max(origin.x, window.innerWidth - origin.x), Math.max(origin.y, window.innerHeight - origin.y));
  void transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${origin.x}px ${origin.y}px)`, `circle(${radius}px at ${origin.x}px ${origin.y}px)`] },
        { duration: 750, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => undefined);
  void transition.finished.catch(() => undefined).then(() => { delete root.dataset["themeSwitch"]; });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, readTheme, () => "dark");
}
