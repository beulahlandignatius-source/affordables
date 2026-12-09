import { Moon, Sun } from "lucide-react";
import type { MouseEvent } from "react";
import { nextTheme, setTheme, useTheme } from "@/lib/theme";

/** Sun/moon switch. The new colours spread out from the button across the page. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme();
  const light = theme === "light";
  const press = (event: MouseEvent<HTMLButtonElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    setTheme(nextTheme(theme), { x: box.left + box.width / 2, y: box.top + box.height / 2 });
  };
  const icon = "col-start-1 row-start-1 size-[1.125rem] transition-[rotate,scale,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none";
  return (
    <button type="button" onClick={press} aria-label={light ? "Switch to dark colours" : "Switch to light colours"} title={light ? "Dark colours" : "Light colours"} className={`group/theme grid shrink-0 place-items-center overflow-hidden active:scale-90 ${className}`}>
      <Sun aria-hidden className={`${icon} ${light ? "rotate-0 scale-100 opacity-100 group-hover/theme:rotate-45" : "-rotate-90 scale-0 opacity-0"}`} />
      <Moon aria-hidden className={`${icon} ${light ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100 group-hover/theme:-rotate-12"}`} />
    </button>
  );
}
