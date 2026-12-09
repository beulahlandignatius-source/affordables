import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Camera, ImageUp, MousePointerClick, ShoppingBag, Upload } from "lucide-react";
import { Band, DARK_DOCUMENT, Page, PageHero, card, chip, chipOff, chipOn, container, ghostButton, pageHead, primaryButton, sectionTitle } from "@/components/site/page-kit";
import { getProduct } from "@/lib/catalog";

export const Route = createFileRoute("/virtual-try-on")({
  head: () => pageHead("Virtual Try-On — Affordables", "Upload your photo or use your camera, and try on our frames virtually to find your perfect match."),
  staticData: DARK_DOCUMENT,
  component: VirtualTryOn,
});

const FRAMES = [
  { slug: "test-product-in-stock", name: "test product in stock", price: "$29.99", src: "/site-assets/58fd87c44f6c3a10.png" },
  { slug: "test-product-low-stock", name: "test product low stock", price: "$29.99", src: "/site-assets/04dd2ca24d6427fa.png" },
  { slug: "test-product-no-image", name: "test product no image", price: "$29.99", src: "/site-assets/3c9d945e9efb1ea4.png" },
  { slug: "test-product-featured", name: "test product featured", price: "$29.99", src: "/site-assets/499418d06fb34246.png" },
  { slug: "test-product-variants", name: "test product variants", price: "$34.99", src: "/site-assets/7ccc37bf671229aa.png" },
  { slug: "test-product-discounted", name: "test product discounted", price: "$49.99", src: "/site-assets/06a050cef770eade.png" },
  { slug: "test-product-long-text", name: "test product long text", price: "$29.99", src: "/site-assets/e512cadd82cc18e6.png" },
];

const STEPS = [
  { icon: ImageUp, title: "Upload Your Photo", text: "Choose a front-facing photo with good lighting for the best results." },
  { icon: MousePointerClick, title: "Select Frames", text: "Browse our collection and click on any frame to see how it looks on you." },
  { icon: ShoppingBag, title: "Find Your Perfect Match", text: "Once you find a frame you like, view details and add it to your cart." },
];

function VirtualTryOn() {
  const [mode, setMode] = useState<"upload" | "camera">("upload");
  const [photo, setPhoto] = useState<string | null>(null);
  const [frame, setFrame] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const selected = FRAMES.find((item) => item.slug === frame);

  useEffect(() => {
    if (mode !== "camera") return;
    let stream: MediaStream | undefined;
    let cancelled = false;
    navigator.mediaDevices?.getUserMedia({ video: { facingMode: "user" } }).then((result) => {
      if (cancelled) return result.getTracks().forEach((track) => track.stop());
      stream = result;
      if (video.current) video.current.srcObject = result;
    }).catch(() => setCameraError(true));
    if (!navigator.mediaDevices) setCameraError(true);
    return () => {
      cancelled = true;
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [mode]);

  useEffect(() => () => { if (photo?.startsWith("blob:")) URL.revokeObjectURL(photo); }, [photo]);

  const onFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) setPhoto(URL.createObjectURL(file));
  };
  const snapshot = () => {
    const source = video.current;
    if (!source || source.videoWidth === 0) return;
    const canvas = document.createElement("canvas");
    canvas.width = source.videoWidth;
    canvas.height = source.videoHeight;
    canvas.getContext("2d")?.drawImage(source, 0, 0);
    setPhoto(canvas.toDataURL("image/jpeg"));
    setMode("upload");
  };
  const overlay = selected && <img src={selected.src} alt={`${selected.name} frame`} width={1200} height={480} className="pointer-events-none absolute left-1/2 top-[38%] w-[58%] -translate-x-1/2 -translate-y-1/2 drop-shadow-xl" />;

  return (
    <Page>
      <PageHero kicker="Try before you buy" title="Virtual Try-On" text="Upload your photo or use your camera, and try on our frames virtually to find your perfect match." />

      <section className={`${container} mt-12 grid gap-5 md:mt-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]`}>
        <div className={`${card} min-w-0 p-5 md:p-8`}>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Photo source">
            <button type="button" aria-pressed={mode === "upload"} onClick={() => setMode("upload")} className={`${chip} gap-2 ${mode === "upload" ? chipOn : chipOff}`}><Upload className="size-4" aria-hidden /> Upload Photo</button>
            <button type="button" aria-pressed={mode === "camera"} onClick={() => { setCameraError(false); setMode("camera"); }} className={`${chip} gap-2 ${mode === "camera" ? chipOn : chipOff}`}><Camera className="size-4" aria-hidden /> Use Camera</button>
          </div>

          <div className="relative mt-5 grid aspect-[4/5] place-items-center overflow-hidden rounded-[1.5rem] border border-dashed border-border bg-background sm:aspect-[4/3]">
            {mode === "upload" && photo && <><img src={photo} alt="Your photo" className="absolute inset-0 size-full object-cover" />{overlay}</>}
            {mode === "upload" && !photo && (
              <div className="max-w-sm px-6 text-center">
                <span className="mx-auto grid size-14 place-items-center rounded-full bg-muted text-tint"><ImageUp className="size-6" aria-hidden /></span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">Upload a front-facing photo</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">For best results, use a well-lit photo where your face is clearly visible. The photo stays on your device.</p>
                <button type="button" onClick={() => fileInput.current?.click()} className={`${primaryButton} mt-6`}>Choose Photo</button>
              </div>
            )}
            {mode === "camera" && (cameraError
              ? <p className="max-w-xs px-6 text-center text-sm text-muted-foreground">The camera isn't available here. Upload a photo instead.</p>
              : <><video ref={video} autoPlay playsInline muted className="absolute inset-0 size-full -scale-x-100 object-cover" />{overlay}</>)}
            <input ref={fileInput} type="file" accept="image/*" onChange={onFile} className="sr-only" aria-label="Choose Photo" tabIndex={-1} />
          </div>

          {mode === "camera" && (
            <div className="mt-5 grid gap-3 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-center">
              <button type="button" onClick={snapshot} disabled={cameraError} className={primaryButton}><Camera className="size-4" aria-hidden /> Take a snapshot</button>
              <p className="text-sm text-muted-foreground">Your camera image stays on your device. Nothing is uploaded or saved.</p>
            </div>
          )}
          {mode === "upload" && photo && <button type="button" onClick={() => fileInput.current?.click()} className={`${ghostButton} mt-5`}>Choose Photo</button>}
        </div>

        <div className={`${card} min-w-0 p-5 md:p-8`}>
          <h3 className="text-xl font-semibold tracking-tight text-foreground">Select a Frame</h3>
          <ul className="mt-5 grid grid-cols-2 gap-3">
            {FRAMES.map((item) => (
              <li key={item.slug} className="min-w-0">
                <button type="button" aria-pressed={frame === item.slug} onClick={() => setFrame(frame === item.slug ? null : item.slug)} className={`group grid w-full gap-2 rounded-2xl border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${frame === item.slug ? "border-tint bg-muted" : "border-border hover:border-tint/50"}`}>
                  <span className="grid aspect-[5/2] place-items-center overflow-hidden rounded-xl bg-background"><img src={item.src} alt={item.name} width={1200} height={480} loading="lazy" decoding="async" className="w-full object-contain" /></span>
                  <span className="block truncate text-sm font-semibold text-foreground">{item.name}</span>
                  <span className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
                    <span className="text-sm text-muted-foreground">{item.price}</span>
                    <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">Try</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {selected && <Link to={getProduct(selected.slug).to} className={`${ghostButton} mt-5 w-full`}>View details <ArrowRight className="size-4" aria-hidden /></Link>}
        </div>
      </section>

      <section className={`${container} mt-20 md:mt-28`}>
        <h2 className={sectionTitle}>How Virtual Try-On Works</h2>
        <ol className="mt-8 grid gap-px overflow-hidden rounded-[1.75rem] border border-border bg-border md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, text }, index) => (
            <li key={title} className="bg-background p-6 md:p-8">
              <div className="flex items-center justify-between"><Icon className="size-6 text-tint" aria-hidden /><span aria-hidden className="text-sm font-semibold tabular-nums text-muted-foreground">0{index + 1}</span></div>
              <h3 className="mt-6 text-lg font-semibold tracking-tight text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Band title="Not sure which frames suit you?" text="Check out our resources to learn more about choosing frames for your face shape.">
        <Link to="/resources" className={primaryButton}>Face Shape Guides</Link>
        <Link to="/faq" className={ghostButton}>Fit &amp; Size FAQs</Link>
      </Band>
    </Page>
  );
}
