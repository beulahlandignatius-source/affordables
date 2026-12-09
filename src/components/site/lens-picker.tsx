import { useEffect, useId, useMemo, useState } from "react";
import { FileCheck2, MessageCircle, PencilLine, Upload } from "lucide-react";
import { formatPrice } from "@/lib/catalog";
import { CYL_RANGE, LENS_TYPES, PD_RANGE, SPH_RANGE, formatPower, prescriptionProblems, quarterSteps, type EyeValues, type FrameMeasures, type LensChoice, type LensType, type Prescription } from "@/lib/lenses";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const legend = "text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground";
const choiceCard = "block h-full cursor-pointer rounded-2xl border border-border bg-card p-3.5 transition-colors hover:bg-muted peer-checked:border-primary peer-checked:bg-primary/10 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring";
const input = `h-11 w-full min-w-0 rounded-xl border border-border bg-background px-3 text-sm tabular-nums text-foreground ${focus}`;

const SPH_VALUES = quarterSteps(SPH_RANGE);
const CYL_VALUES = quarterSteps(CYL_RANGE);
const MAX_FILE_BYTES = 10 * 1024 * 1024;

type EyeDraft = { sph: number; cyl: number; axis: string };
type Mode = Prescription["mode"];
const MODES: { id: Mode; label: string; icon: typeof Upload }[] = [
  { id: "manual", label: "Enter it now", icon: PencilLine },
  { id: "upload", label: "Upload a photo", icon: Upload },
  { id: "later", label: "Send it later", icon: MessageCircle },
];

function toEye(draft: EyeDraft): EyeValues {
  if (draft.cyl === 0) return { sph: draft.sph, cyl: 0 };
  const axis = Number(draft.axis);
  return draft.axis.trim() && Number.isFinite(axis) ? { sph: draft.sph, cyl: draft.cyl, axis } : { sph: draft.sph, cyl: draft.cyl };
}

function EyeRow({ name, short, value, onChange }: { name: string; short: string; value: EyeDraft; onChange: (next: EyeDraft) => void }) {
  return (
    <div role="group" aria-label={`${name} eye`} className="grid grid-cols-[3.25rem_repeat(3,minmax(0,1fr))] items-center gap-2">
      <p className="text-sm font-semibold leading-tight text-foreground">{name}<span className="block text-[11px] font-medium text-muted-foreground">{short}</span></p>
      <select aria-label={`${name} eye sphere (SPH)`} value={value.sph} onChange={(event) => onChange({ ...value, sph: Number(event.target.value) })} className={input}>
        {SPH_VALUES.map((power) => <option key={power} value={power}>{formatPower(power)}</option>)}
      </select>
      <select aria-label={`${name} eye cylinder (CYL)`} value={value.cyl} onChange={(event) => onChange({ ...value, cyl: Number(event.target.value) })} className={input}>
        {CYL_VALUES.map((power) => <option key={power} value={power}>{formatPower(power)}</option>)}
      </select>
      <input aria-label={`${name} eye axis`} inputMode="numeric" placeholder={value.cyl === 0 ? "—" : "1–180"} disabled={value.cyl === 0} value={value.cyl === 0 ? "" : value.axis} onChange={(event) => onChange({ ...value, axis: event.target.value.replace(/\D/g, "").slice(0, 3) })} className={`${input} disabled:opacity-40`} />
    </div>
  );
}

/**
 * Lens choice for a frame: frame only, or a lens type plus how the prescription is given.
 * Reports the choice, whether it is complete enough to go in the cart, and the lens price (known before the prescription is complete).
 */
export function LensPicker({ onChange }: { onChange: (lens: LensChoice | undefined, ready: boolean, price: number) => void }) {
  const id = useId();
  const [type, setType] = useState<LensType | "none">("none");
  const [mode, setMode] = useState<Mode>("manual");
  const [right, setRight] = useState<EyeDraft>({ sph: 0, cyl: 0, axis: "" });
  const [left, setLeft] = useState<EyeDraft>({ sph: 0, cyl: 0, axis: "" });
  const [pd, setPd] = useState("");
  const [fileName, setFileName] = useState("");
  const [fileProblem, setFileProblem] = useState("");

  const problems = useMemo(() => {
    if (type === "none" || mode === "later") return [];
    if (mode === "upload") return fileName ? [] : ["Add a photo or PDF of your prescription slip."];
    return prescriptionProblems(toEye(right), toEye(left), pd.trim() ? Number(pd) : undefined);
  }, [type, mode, right, left, pd, fileName]);

  const choice = useMemo((): LensChoice | undefined => {
    if (type === "none" || problems.length > 0) return undefined;
    if (mode === "later") return { type, rx: { mode } };
    if (mode === "upload") return { type, rx: { mode, fileName } };
    return { type, rx: { mode, right: toEye(right), left: toEye(left), pd: Number(pd) } };
  }, [type, mode, right, left, pd, fileName, problems]);

  const price = LENS_TYPES.find((lens) => lens.id === type)?.price ?? 0;
  useEffect(() => { onChange(choice, problems.length === 0, price); }, [choice, problems, price, onChange]);

  const pickFile = (file: File | undefined) => {
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) { setFileName(""); setFileProblem("That file is larger than 10 MB. Choose a smaller photo."); return; }
    setFileProblem("");
    setFileName(file.name);
  };

  return (
    <section aria-label="Lenses" className="mt-6 border-t border-border pt-5">
      <fieldset>
        <legend className={legend}>Lenses</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <label className="block">
            <input type="radio" name={`${id}-lens`} className="peer sr-only" checked={type === "none"} onChange={() => setType("none")} />
            <span className={choiceCard}>
              <span className="flex items-baseline justify-between gap-3 text-sm font-semibold text-foreground">Frame only <span className="text-xs font-medium text-muted-foreground">Included</span></span>
              <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">The frame as shown, without prescription lenses.</span>
            </span>
          </label>
          {LENS_TYPES.map((lens) => (
            <label key={lens.id} className="block">
              <input type="radio" name={`${id}-lens`} className="peer sr-only" checked={type === lens.id} onChange={() => setType(lens.id)} />
              <span className={choiceCard}>
                <span className="flex items-baseline justify-between gap-3 text-sm font-semibold text-foreground">{lens.name} <span className="shrink-0 text-xs font-semibold text-tint">+{formatPrice(lens.price)}</span></span>
                <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{lens.text}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {type !== "none" && (
        <fieldset className="mt-5 rounded-2xl border border-border bg-card p-4">
          <legend className={`${legend} px-1`}>Your prescription</legend>
          <div className="grid grid-cols-3 gap-1 rounded-full border border-border bg-background p-1">
            {MODES.map(({ id: modeId, label, icon: Icon }) => (
              <label key={modeId} className="block min-w-0">
                <input type="radio" name={`${id}-mode`} className="peer sr-only" checked={mode === modeId} onChange={() => setMode(modeId)} />
                <span className="flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full px-2 text-center text-xs font-semibold leading-tight text-muted-foreground transition-colors peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">
                  <Icon className="hidden size-3.5 shrink-0 sm:block" aria-hidden /> {label}
                </span>
              </label>
            ))}
          </div>

          {mode === "manual" && (
            <div className="mt-4 grid gap-2">
              <div aria-hidden className="grid grid-cols-[3.25rem_repeat(3,minmax(0,1fr))] gap-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <span /><span>SPH</span><span>CYL</span><span>Axis</span>
              </div>
              <EyeRow name="Right" short="OD" value={right} onChange={setRight} />
              <EyeRow name="Left" short="OS" value={left} onChange={setLeft} />
              <label className="mt-2 grid grid-cols-[minmax(0,1fr)_7rem] items-center gap-3 text-sm font-semibold text-foreground">
                <span>Pupillary distance (PD)<span className="block text-[11px] font-medium text-muted-foreground">In mm, written on most prescriptions</span></span>
                <input inputMode="numeric" placeholder={`${PD_RANGE.min}–${PD_RANGE.max}`} value={pd} onChange={(event) => setPd(event.target.value.replace(/[^\d.]/g, "").slice(0, 4))} className={input} />
              </label>
            </div>
          )}

          {mode === "upload" && (
            <div className="mt-4">
              <label className={`flex cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-border bg-background p-4 transition-colors hover:bg-muted has-focus-visible:outline-2 has-focus-visible:outline-ring`}>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-muted text-tint">{fileName ? <FileCheck2 className="size-5" aria-hidden /> : <Upload className="size-5" aria-hidden />}</span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-foreground">{fileName || "Choose a photo of your prescription"}</span>
                  <span className="block text-xs text-muted-foreground">{fileName ? "Tap to change the file" : "Photo or PDF, up to 10 MB"}</span>
                </span>
                <input type="file" accept="image/*,application/pdf" aria-label="Prescription slip" className="sr-only" onChange={(event) => pickFile(event.target.files?.[0])} />
              </label>
              {fileProblem && <p role="alert" className="mt-2 text-xs text-destructive">{fileProblem}</p>}
            </div>
          )}

          {mode === "later" && (
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">After you place the order, our sales rep will chat with you on WhatsApp to get your prescription. You pay once it has been checked.</p>
          )}

          {problems.length > 0 && (
            <ul className="mt-3 grid gap-1 text-xs text-muted-foreground" aria-label="Still needed" aria-live="polite">
              {problems.map((problem) => <li key={problem}>• {problem}</li>)}
            </ul>
          )}
        </fieldset>
      )}
    </section>
  );
}

/** Labelled drawing of the frame with its lens width, bridge and temple length. */
export function FrameSize({ measures }: { measures: FrameMeasures }) {
  const rows = [
    { label: "Lens width", value: measures.lens },
    { label: "Bridge", value: measures.bridge },
    { label: "Temple length", value: measures.temple },
  ];
  return (
    <section aria-label="Frame size" className="mt-6 border-t border-border pt-5">
      <h3 className={legend}>Frame size</h3>
      <div className="mt-2 grid items-center gap-4 rounded-2xl border border-border bg-card p-4 sm:grid-cols-[minmax(0,1fr)_auto]">
        <svg viewBox="0 0 320 132" role="img" aria-label={`Frame drawing: lens width ${measures.lens} mm, bridge ${measures.bridge} mm, temple length ${measures.temple} mm`} className="w-full max-w-sm text-foreground">
          <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <rect x="30" y="36" width="104" height="60" rx="26" />
            <rect x="186" y="36" width="104" height="60" rx="26" />
            <path d="M134 60 Q160 44 186 60" />
            <path d="M30 56 L12 50 M290 56 L308 50" />
          </g>
          <g stroke="var(--tint)" strokeWidth="1.5" fill="none">
            <path d="M30 22 H134 M30 17 V27 M134 17 V27" />
            <path d="M138 22 H182 M138 17 V27 M182 17 V27" />
            <path d="M12 114 H308 M12 109 V119 M308 109 V119" strokeDasharray="4 4" />
          </g>
          <g fill="var(--tint)" fontSize="11" fontWeight="600" textAnchor="middle">
            <text x="82" y="13">{measures.lens}</text>
            <text x="160" y="13">{measures.bridge}</text>
            <text x="160" y="129">{measures.temple} (arm)</text>
          </g>
        </svg>
        <dl className="grid grid-cols-3 gap-3 text-center sm:grid-cols-1 sm:text-left">
          {rows.map((row) => (
            <div key={row.label}>
              <dt className="text-[11px] font-medium text-muted-foreground">{row.label}</dt>
              <dd className="text-base font-bold tabular-nums text-foreground">{row.value} <span className="text-xs font-medium text-muted-foreground">mm</span></dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
