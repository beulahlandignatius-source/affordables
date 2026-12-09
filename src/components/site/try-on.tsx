import { useCallback, useEffect, useRef, useState, type ChangeEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Camera, CameraOff, ImageUp, Loader2, ScanFace, ShieldCheck, ShoppingCart, UserRound } from "lucide-react";
import { card, ghostButton, primaryButton } from "@/components/site/page-kit";
import { SWATCHES, formatPrice } from "@/lib/catalog";
import { addToCart } from "@/lib/fly";
import { OVERLAY_RATIO, easeFit, fitGlasses, tryOnFrames, tryOnPaint, tryOnVariant, type Fit, type Point } from "@/lib/tryon";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const FRAMES = tryOnFrames();
type Mode = "idle" | "live" | "photo" | "worn";
type Problem = "denied" | "no-camera" | "tracker" | "no-face";

const PROBLEMS: Record<Problem, string> = {
  denied: "The camera is blocked for this site. Allow it in your browser's site settings and try again, or use a photo instead.",
  "no-camera": "No camera could be opened on this device. Use a photo instead, or see the frame worn.",
  tracker: "Face tracking could not start here, so the glasses cannot follow your face. Use a photo, or see the frame worn.",
  "no-face": "We could not find a face in that photo. Try a clear, front-facing one. The glasses are placed in the middle for now.",
};

const painted = new Map<string, string>();

/** Repaints the solid parts of a frame drawing in another colour, keeping its shading; the see-through lenses stay as they are. */
function paintFrame(image: HTMLImageElement, hex: string): string {
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 240;
  const context = canvas.getContext("2d");
  if (!context) return image.src;
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const picture = context.getImageData(0, 0, canvas.width, canvas.height);
  const data = picture.data;
  const light = (index: number) => 0.299 * (data[index] ?? 0) + 0.587 * (data[index + 1] ?? 0) + 0.114 * (data[index + 2] ?? 0);
  let sum = 0, solid = 0;
  for (let index = 0; index < data.length; index += 4) if ((data[index + 3] ?? 0) > 170) { sum += light(index); solid += 1; }
  const average = Math.max(1, sum / Math.max(1, solid));
  const paint = [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16));
  for (let index = 0; index < data.length; index += 4) {
    if ((data[index + 3] ?? 0) <= 170) continue;
    const shade = Math.min(1.7, Math.max(0.45, light(index) / average));
    for (let channel = 0; channel < 3; channel += 1) data[index + channel] = Math.min(255, (paint[channel] ?? 0) * shade);
  }
  context.putImageData(picture, 0, 0);
  return canvas.toDataURL("image/png");
}

/** The frame drawing in the chosen colour. */
function useOverlay(overlay: string, paint: string | undefined): string {
  const [source, setSource] = useState(overlay);
  useEffect(() => {
    if (paint === undefined) return setSource(overlay);
    const key = `${overlay}|${paint}`;
    const done = painted.get(key);
    if (done) return setSource(done);
    let live = true;
    const image = new Image();
    image.onload = () => {
      const result = paintFrame(image, paint);
      painted.set(key, result);
      if (live) setSource(result);
    };
    image.src = overlay;
    return () => { live = false; };
  }, [overlay, paint]);
  return source;
}

/** Camera try-on: the chosen frame follows the shopper's face. Everything runs on their device. */
export function TryOn() {
  const [mode, setMode] = useState<Mode>("idle");
  const [busy, setBusy] = useState<string>();
  const [problem, setProblem] = useState<Problem>();
  const [tracking, setTracking] = useState(false);
  const [photo, setPhoto] = useState<string>();
  const [slug, setSlug] = useState(FRAMES[0]?.product.slug);
  const [colour, setColour] = useState<string>();

  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const glasses = useRef<HTMLImageElement>(null);
  const still = useRef<HTMLImageElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const stream = useRef<MediaStream | undefined>(undefined);
  const fit = useRef<Fit | undefined>(undefined);
  const stillPoints = useRef<Point[] | undefined>(undefined);

  const frame = FRAMES.find((entry) => entry.product.slug === slug) ?? FRAMES[0];
  const shade = colour ?? frame?.native ?? frame?.colours[0];
  const overlay = useOverlay(frame?.overlay ?? "", frame ? tryOnPaint(frame, shade) : undefined);
  const variant = frame ? tryOnVariant(frame, shade) : undefined;
  const worn = frame?.product.images[2];

  /** Moves the glasses drawing; undefined hides it. */
  const place = useCallback((next: Fit | undefined) => {
    fit.current = next;
    const node = glasses.current;
    if (!node) return;
    if (!next) { node.style.opacity = "0"; return; }
    const height = next.width * OVERLAY_RATIO;
    node.style.width = `${next.width}px`;
    node.style.transform = `translate3d(${next.x - next.width / 2}px, ${next.y - height / 2}px, 0) rotate(${next.angle}deg)`;
    node.style.opacity = "1";
  }, []);

  const stopCamera = useCallback(() => {
    stream.current?.getTracks().forEach((track) => track.stop());
    stream.current = undefined;
    if (video.current) video.current.srcObject = null;
    setTracking(false);
  }, []);
  useEffect(() => stopCamera, [stopCamera]);
  useEffect(() => () => { if (photo?.startsWith("blob:")) URL.revokeObjectURL(photo); }, [photo]);

  const startCamera = async () => {
    setProblem(undefined);
    if (!navigator.mediaDevices?.getUserMedia) return setProblem("no-camera");
    setBusy("Waiting for your permission to use the camera…");
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } }, audio: false });
    } catch (error) {
      setBusy(undefined);
      return setProblem(error instanceof DOMException && (error.name === "NotAllowedError" || error.name === "SecurityError") ? "denied" : "no-camera");
    }
    place(undefined);
    setMode("live");
    const node = video.current;
    if (node) { node.srcObject = stream.current; await node.play().catch(() => undefined); }
    setBusy("Loading face tracking (a one-time download)…");
    try {
      const { loadFaceTracker } = await import("@/lib/face-tracker");
      await loadFaceTracker();
      setBusy(undefined);
    } catch {
      setBusy(undefined);
      stopCamera();
      setMode("idle");
      setProblem("tracker");
    }
  };

  const exit = () => { stopCamera(); setMode("idle"); setProblem(undefined); setBusy(undefined); };

  // While the camera is on, find the face in each new frame and move the glasses to it.
  useEffect(() => {
    if (mode !== "live" || busy !== undefined) return;
    let live = true, request = 0, seen = -1, missed = 0;
    const tick = async () => {
      const source = video.current, box = stage.current;
      if (live && source && box && source.readyState >= 2 && source.currentTime !== seen) {
        seen = source.currentTime;
        try {
          const { faceInVideo } = await import("@/lib/face-tracker");
          const points = await faceInVideo(source, performance.now());
          const next = points && fitGlasses(points, { width: source.videoWidth, height: source.videoHeight }, { width: box.clientWidth, height: box.clientHeight }, true);
          if (!live) return;
          if (next) { missed = 0; place(easeFit(fit.current, next, 0.55)); setTracking(true); }
          else if ((missed += 1) > 6) { place(undefined); setTracking(false); }
        } catch { /* one bad frame: keep going */ }
      }
      if (live) request = window.requestAnimationFrame(() => void tick());
    };
    void tick();
    return () => { live = false; window.cancelAnimationFrame(request); };
  }, [mode, busy, place]);

  /** Puts the glasses on a still photo from its face points, or in the middle when no face was found. */
  const placeOnStill = useCallback(() => {
    const image = still.current, box = stage.current;
    if (!image || !box) return;
    const size = { width: box.clientWidth, height: box.clientHeight };
    const next = stillPoints.current && fitGlasses(stillPoints.current, { width: image.naturalWidth, height: image.naturalHeight }, size, false);
    place(next ?? { x: size.width / 2, y: size.height * 0.4, width: size.width * 0.55, angle: 0 });
  }, [place]);

  const onStillLoad = async () => {
    const image = still.current;
    if (!image) return;
    setBusy("Finding your face…");
    try {
      const { faceInPhoto } = await import("@/lib/face-tracker");
      stillPoints.current = await faceInPhoto(image);
      setProblem(stillPoints.current ? undefined : "no-face");
    } catch {
      stillPoints.current = undefined;
      setProblem("tracker");
    }
    setBusy(undefined);
    placeOnStill();
  };

  useEffect(() => {
    if (mode !== "photo") return;
    const box = stage.current;
    if (!box) return;
    const observer = new ResizeObserver(placeOnStill);
    observer.observe(box);
    return () => observer.disconnect();
  }, [mode, placeOnStill]);

  const onFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    stopCamera();
    stillPoints.current = undefined;
    place(undefined);
    setProblem(undefined);
    setPhoto(URL.createObjectURL(file));
    setMode("photo");
  };

  const showWorn = () => { stopCamera(); setProblem(undefined); setBusy(undefined); setMode("worn"); };

  if (!frame) return null;
  const { product } = frame;
  const stageChip = "glass-chip absolute left-3 top-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold";

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div className={`${card} min-w-0 p-3 md:p-5`}>
        <div ref={stage} data-testid="tryon-stage" data-mode={mode} className="relative aspect-[3/4] overflow-hidden rounded-[1.4rem] bg-muted sm:aspect-[4/3]">
          <video ref={video} playsInline muted aria-label="Your camera" className={`absolute inset-0 size-full -scale-x-100 object-cover ${mode === "live" ? "" : "hidden"}`} />
          {mode === "photo" && photo && <img ref={still} src={photo} alt="Your photo" onLoad={() => void onStillLoad()} className="absolute inset-0 size-full object-cover" />}
          {mode === "worn" && worn && <img key={worn.src} src={worn.src} alt={`${product.name} worn`} width={worn.width} height={worn.height} className="anim-swap absolute inset-0 size-full object-cover" />}

          {(mode === "live" || mode === "photo") && (
            <img ref={glasses} src={overlay} alt={`${product.name} in ${shade ?? "its colour"}`} data-testid="tryon-glasses" width={1200} height={480} style={{ opacity: 0 }} className="pointer-events-none absolute left-0 top-0 max-w-none origin-center drop-shadow-[0_6px_10px_rgb(0_0_0/0.35)] transition-opacity duration-300 will-change-transform" />
          )}

          {mode === "idle" && (
            <div className="absolute inset-0 grid place-items-center p-5 text-center">
              <div className="max-w-sm">
                <span className="mx-auto grid size-14 place-items-center rounded-full bg-background text-tint"><ScanFace className="size-6" aria-hidden /></span>
                <h2 className="mt-4 text-xl font-semibold tracking-tight text-foreground md:text-2xl">Try frames on your own face</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Turn on your camera and the frame you pick follows your face as you move. Your browser will ask for permission first.</p>
                <div className="mt-5 grid gap-2.5">
                  <button type="button" onClick={() => void startCamera()} disabled={busy !== undefined} className={`${primaryButton} w-full`}><Camera className="size-4" aria-hidden /> Turn on camera</button>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button type="button" onClick={() => fileInput.current?.click()} className={`${ghostButton} h-11 px-3 text-xs sm:text-sm`}><ImageUp className="size-4" aria-hidden /> Use a photo</button>
                    <button type="button" onClick={showWorn} className={`${ghostButton} h-11 px-3 text-xs sm:text-sm`}><UserRound className="size-4" aria-hidden /> See it worn</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          <p role="status" className={mode === "idle" && busy === undefined ? "sr-only" : stageChip}>
            {busy !== undefined ? <><Loader2 className="size-3.5 shrink-0 animate-spin motion-reduce:animate-none" aria-hidden /> <span className="truncate">{busy}</span></>
              : mode === "live" ? (tracking ? <><span aria-hidden className="size-2 shrink-0 rounded-full bg-gold" /> Following your face</> : "Looking for your face — face the camera")
              : mode === "photo" ? "Your photo"
              : mode === "worn" ? "Worn photo" : ""}
          </p>
        </div>

        {problem && <p role="alert" className="mt-3 rounded-2xl border border-border bg-background px-4 py-3 text-sm leading-relaxed text-foreground">{PROBLEMS[problem]}</p>}

        {mode !== "idle" && (
          <div className="mt-3 flex flex-wrap gap-2.5">
            {mode === "live"
              ? <button type="button" onClick={exit} className={`${primaryButton} h-11`}><CameraOff className="size-4" aria-hidden /> Turn off camera</button>
              : <button type="button" onClick={() => void startCamera()} disabled={busy !== undefined} className={`${primaryButton} h-11`}><Camera className="size-4" aria-hidden /> Turn on camera</button>}
            <button type="button" onClick={() => fileInput.current?.click()} className={`${ghostButton} h-11`}><ImageUp className="size-4" aria-hidden /> {mode === "photo" ? "Change photo" : "Use a photo"}</button>
            {mode !== "worn" && <button type="button" onClick={showWorn} className={`${ghostButton} h-11`}><UserRound className="size-4" aria-hidden /> See it worn</button>}
          </div>
        )}
        <p className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-2 px-1 text-xs leading-relaxed text-muted-foreground">
          <ShieldCheck className="mt-0.5 size-4 text-tint" aria-hidden />
          <span>Private by design: the camera picture and your photos stay on this device. Nothing is uploaded, recorded or saved, and the camera switches off when you leave this page.</span>
        </p>
        <input ref={fileInput} type="file" accept="image/*" onChange={onFile} className="sr-only" aria-label="Choose a photo of your face" tabIndex={-1} />
      </div>

      <div className={`${card} min-w-0 p-4 md:p-6`}>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Pick a frame</h2>
        <ul className="-mx-4 mt-4 flex snap-x gap-2.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0">
          {FRAMES.map((entry) => {
            const on = entry.product.slug === product.slug;
            return (
              <li key={entry.product.slug} className="w-28 shrink-0 snap-start lg:w-auto">
                <button type="button" aria-pressed={on} onClick={() => { setSlug(entry.product.slug); setColour(undefined); }} className={`grid w-full gap-1.5 rounded-2xl border p-2 text-left transition-[border-color,background-color,scale] duration-300 active:scale-95 ${focus} ${on ? "border-tint bg-muted" : "border-border hover:border-foreground/30"}`}>
                  <span className="grid aspect-[5/2] place-items-center rounded-xl bg-background px-1.5"><img src={entry.overlay} alt="" width={1200} height={480} loading="lazy" decoding="async" className="w-full object-contain" /></span>
                  <span className="line-clamp-2 min-h-8 text-xs font-medium leading-4 text-foreground">{entry.product.name.replace(/^Aspen /, "")}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-5 border-t border-border pt-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-tint">{product.brand}</p>
          <h3 className="mt-1 text-xl font-semibold tracking-tight text-foreground">{product.name}</h3>
          <p key={variant?.sku} className="anim-swap mt-1 text-2xl font-bold tracking-tight tabular-nums text-foreground">{variant ? formatPrice(variant.price) : ""}</p>

          <fieldset className="mt-4">
            <legend className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Colour: <span className="text-foreground">{shade}</span></legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {frame.colours.map((value) => (
                <button key={value} type="button" aria-pressed={shade === value} onClick={() => setColour(value)} className={`inline-flex h-11 items-center gap-2 rounded-full border bg-card pl-2 pr-3.5 text-xs font-semibold transition-[border-color,scale] duration-300 active:scale-95 ${focus} ${shade === value ? "border-foreground text-foreground" : "border-border text-muted-foreground"}`}>
                  <span aria-hidden style={{ backgroundColor: SWATCHES[value] }} className="block size-6 rounded-full border border-foreground/25" />{value}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
            <button type="button" disabled={!variant} onClick={(event) => { if (variant) addToCart({ slug: product.slug, sku: variant.sku, quantity: 1 }, event.currentTarget); }} className={`${primaryButton} w-full`}><ShoppingCart className="size-4" aria-hidden /> Add frame to cart</button>
            <Link to={product.to} className={`${ghostButton} w-full`}>{product.prescription ? "Choose lenses" : "View details"} <ArrowRight className="size-4" aria-hidden /></Link>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">The try-on shows the frame's shape and colour as a drawing, so the fit on screen is a guide. Check the frame measurements on the product page before you order.</p>
        </div>
      </div>
    </div>
  );
}
