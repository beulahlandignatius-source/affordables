/** Lens choices for frames that can take prescription lenses, and the rules for a typed-in prescription. */

export type LensType = "single-vision" | "blue-cut" | "bifocal" | "photochromic";

/** Lens types in the order shown; `price` is added to the frame price for each pair. */
export const LENS_TYPES: { id: LensType; name: string; text: string; price: number }[] = [
  { id: "single-vision", name: "Single vision", text: "One prescription across the whole lens, for distance or reading.", price: 120 },
  { id: "blue-cut", name: "Blue-light cut", text: "Prescription lenses that filter blue light from screens.", price: 150 },
  { id: "bifocal", name: "Bifocal", text: "Distance on top, reading at the bottom, in one lens.", price: 220 },
  { id: "photochromic", name: "Photochromic", text: "Clear indoors, darkens by itself in sunlight.", price: 280 },
];

export type EyeValues = { sph: number; cyl: number; axis?: number };
export type Prescription =
  | { mode: "later" }
  | { mode: "upload"; fileName: string }
  | { mode: "manual"; right: EyeValues; left: EyeValues; pd: number };
export type LensChoice = { type: LensType; rx: Prescription };

export const SPH_RANGE = { min: -12, max: 12 };
export const CYL_RANGE = { min: -6, max: 6 };
export const PD_RANGE = { min: 40, max: 80 };

export function lensInfo(type: LensType) {
  return LENS_TYPES.find((item) => item.id === type);
}

/** Extra cost of the lenses for one pair; nothing for a frame bought on its own. */
export function lensPrice(lens: LensChoice | undefined): number {
  return lens ? lensInfo(lens.type)?.price ?? 0 : 0;
}

/** Values a select offers between two limits, in quarter steps. */
export function quarterSteps(range: { min: number; max: number }): number[] {
  return Array.from({ length: (range.max - range.min) * 4 + 1 }, (_, index) => range.min + index / 4);
}

/** Prescription powers are written with a sign and two decimals, e.g. +1.25. */
export function formatPower(value: number): string {
  return `${value > 0 ? "+" : ""}${value.toFixed(2)}`;
}

const isQuarter = (value: number) => Number.isFinite(value) && Number.isInteger(value * 4);
const within = (value: number, range: { min: number; max: number }) => value >= range.min && value <= range.max;

function eyeProblems(name: string, eye: EyeValues): string[] {
  const problems: string[] = [];
  if (!isQuarter(eye.sph) || !within(eye.sph, SPH_RANGE)) problems.push(`${name} eye: choose a sphere (SPH) value.`);
  if (!isQuarter(eye.cyl) || !within(eye.cyl, CYL_RANGE)) problems.push(`${name} eye: choose a cylinder (CYL) value.`);
  if (eye.cyl !== 0 && (eye.axis === undefined || !Number.isInteger(eye.axis) || eye.axis < 1 || eye.axis > 180)) problems.push(`${name} eye: enter an axis from 1 to 180.`);
  return problems;
}

/** What is still wrong or missing in a typed-in prescription; empty when it can be used. */
export function prescriptionProblems(right: EyeValues, left: EyeValues, pd: number | undefined): string[] {
  const problems = [...eyeProblems("Right", right), ...eyeProblems("Left", left)];
  if (pd === undefined || !Number.isFinite(pd) || !within(pd, PD_RANGE)) problems.push(`Enter your pupillary distance (PD), from ${PD_RANGE.min} to ${PD_RANGE.max} mm.`);
  return problems;
}

function parseEye(raw: unknown): EyeValues | undefined {
  if (typeof raw !== "object" || raw === null) return undefined;
  const { sph, cyl, axis } = raw as Record<string, unknown>;
  if (typeof sph !== "number" || typeof cyl !== "number") return undefined;
  // The axis only means something when there is a cylinder.
  return cyl !== 0 && typeof axis === "number" ? { sph, cyl, axis } : { sph, cyl };
}

/** Rebuilds a saved lens choice in a fixed shape; undefined when it is not a usable choice. */
export function parseLens(raw: unknown): LensChoice | undefined {
  if (typeof raw !== "object" || raw === null) return undefined;
  const { type, rx } = raw as { type?: unknown; rx?: unknown };
  const info = LENS_TYPES.find((item) => item.id === type);
  if (!info || typeof rx !== "object" || rx === null) return undefined;
  const saved = rx as Record<string, unknown>;
  if (saved["mode"] === "later") return { type: info.id, rx: { mode: "later" } };
  if (saved["mode"] === "upload") {
    const fileName = saved["fileName"];
    return typeof fileName === "string" && fileName.trim() ? { type: info.id, rx: { mode: "upload", fileName: fileName.trim().slice(0, 120) } } : undefined;
  }
  if (saved["mode"] === "manual") {
    const right = parseEye(saved["right"]);
    const left = parseEye(saved["left"]);
    const pd = saved["pd"];
    if (!right || !left || typeof pd !== "number" || prescriptionProblems(right, left, pd).length > 0) return undefined;
    return { type: info.id, rx: { mode: "manual", right, left, pd } };
  }
  return undefined;
}

/** Short line describing how the prescription reaches the shop. */
export function prescriptionLabel(rx: Prescription): string {
  if (rx.mode === "manual") return `R ${formatPower(rx.right.sph)} / L ${formatPower(rx.left.sph)} · PD ${rx.pd}`;
  if (rx.mode === "upload") return `Slip attached: ${rx.fileName}`;
  return "Prescription to follow on WhatsApp";
}

export type FrameMeasures = { lens: number; bridge: number; temple: number };

/** Lens width, bridge and temple length in mm, read from a variant's options when it lists them. */
export function frameMeasures(picks: Record<string, string>): FrameMeasures | undefined {
  const size = picks["Size"]?.trim().split(/\s+/).map(Number) ?? [];
  const [lens = Number(picks["Lens Width"]), bridge = Number(picks["Bridge Width"]), temple = Number(picks["Temple Length"])] = size.length === 3 ? size : [];
  return [lens, bridge, temple].every((value) => Number.isFinite(value) && value > 0) ? { lens, bridge, temple } : undefined;
}
