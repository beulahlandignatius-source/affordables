import { describe, expect, it } from "vitest";
import { formatPower, frameMeasures, lensPrice, prescriptionLabel, prescriptionProblems, quarterSteps, SPH_RANGE } from "@/lib/lenses";

describe("lens prices", () => {
  it("charges nothing for a frame on its own and the listed price for each lens type", () => {
    expect(lensPrice(undefined)).toBe(0);
    expect(lensPrice({ type: "single-vision", rx: { mode: "later" } })).toBe(120);
    expect(lensPrice({ type: "blue-cut", rx: { mode: "later" } })).toBe(150);
    expect(lensPrice({ type: "bifocal", rx: { mode: "later" } })).toBe(220);
    expect(lensPrice({ type: "photochromic", rx: { mode: "later" } })).toBe(280);
  });
});

describe("typed-in prescription", () => {
  const plain = { sph: -1.25, cyl: 0 };

  it("accepts a complete prescription", () => {
    expect(prescriptionProblems(plain, { sph: 0.5, cyl: -0.75, axis: 180 }, 62)).toEqual([]);
  });

  it("needs an axis from 1 to 180 whenever there is a cylinder", () => {
    expect(prescriptionProblems({ sph: 0, cyl: -0.5 }, plain, 62)).toEqual(["Right eye: enter an axis from 1 to 180."]);
    expect(prescriptionProblems(plain, { sph: 0, cyl: 1, axis: 181 }, 62)).toEqual(["Left eye: enter an axis from 1 to 180."]);
    expect(prescriptionProblems(plain, { sph: 0, cyl: 1, axis: 0 }, 62)).toHaveLength(1);
  });

  it("needs a pupillary distance between 40 and 80 mm", () => {
    expect(prescriptionProblems(plain, plain, undefined)).toHaveLength(1);
    expect(prescriptionProblems(plain, plain, 39)).toHaveLength(1);
    expect(prescriptionProblems(plain, plain, 81)).toHaveLength(1);
    expect(prescriptionProblems(plain, plain, 40)).toEqual([]);
  });

  it("only takes powers in quarter steps within range", () => {
    expect(prescriptionProblems({ sph: -1.1, cyl: 0 }, plain, 62)).toHaveLength(1);
    expect(prescriptionProblems({ sph: 20, cyl: 0 }, plain, 62)).toHaveLength(1);
    expect(quarterSteps(SPH_RANGE)).toHaveLength(97);
  });

  it("writes powers with a sign and two decimals", () => {
    expect([formatPower(1.5), formatPower(-0.25), formatPower(0)]).toEqual(["+1.50", "-0.25", "0.00"]);
    expect(prescriptionLabel({ mode: "manual", right: plain, left: { sph: 0.5, cyl: 0 }, pd: 62 })).toBe("R -1.25 / L +0.50 · PD 62");
  });
});

describe("frame measurements", () => {
  it("reads lens, bridge and temple from a size or from separate options", () => {
    expect(frameMeasures({ Size: "42 18 155", Color: "Blue" })).toEqual({ lens: 42, bridge: 18, temple: 155 });
    expect(frameMeasures({ "Lens Width": "55", "Bridge Width": "17", "Temple Length": "138" })).toEqual({ lens: 55, bridge: 17, temple: 138 });
    expect(frameMeasures({ Color: "Black" })).toBeUndefined();
  });
});
