import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export type SlidePhoto = { src: string; alt: string; width: number; height: number; /** The point kept in view on every screen shape. */ at: string };

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** A photo area that can be swiped, moves on by itself, and has dots and a pause button. Fills its parent. */
export function PhotoSlider({ photos, label }: { photos: SlidePhoto[]; label: string }) {
  const row = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);

  const go = (index: number) => {
    const list = row.current;
    if (list) list.scrollTo({ left: index * list.clientWidth, behavior: "smooth" });
  };

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => go((active + 1) % photos.length), 4200);
    return () => window.clearInterval(timer);
  }, [playing, active, photos.length]);

  const onScroll = () => {
    const list = row.current;
    if (list && list.clientWidth > 0) setActive(Math.round(list.scrollLeft / list.clientWidth));
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label} className="absolute inset-0">
      <ul ref={row} onScroll={onScroll} className="flex size-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]">
        {photos.map((photo, index) => (
          <li key={photo.src} aria-hidden={index !== active} className="relative size-full shrink-0 snap-start overflow-hidden">
            <img
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              {...(index === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
              decoding="async"
              style={{ objectPosition: photo.at }}
              className={`size-full object-cover transition-transform duration-[4500ms] ease-out motion-reduce:transition-none ${index === active ? "scale-[1.06]" : "scale-100"}`}
            />
          </li>
        ))}
      </ul>
      <div className="glass-chip absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full px-1.5 py-1">
        {photos.map((photo, index) => (
          <button key={photo.src} type="button" onClick={() => { setPlaying(false); go(index); }} aria-label={`Show photo ${index + 1} of ${photos.length}`} aria-current={index === active ? "true" : undefined} className={`grid size-7 place-items-center rounded-full ${focus}`}>
            <span className={`block h-1.5 rounded-full bg-current transition-[width,opacity] duration-300 ${index === active ? "w-5 opacity-100" : "w-1.5 opacity-50"}`} />
          </button>
        ))}
        <button type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Pause photos" : "Play photos"} className={`grid size-7 place-items-center rounded-full ${focus}`}>
          {playing ? <Pause className="size-3.5" aria-hidden /> : <Play className="size-3.5" aria-hidden />}
        </button>
      </div>
    </div>
  );
}
