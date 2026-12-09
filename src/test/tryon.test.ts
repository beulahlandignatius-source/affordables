import { describe, expect, it } from "vitest";
import { FACE_POINTS, FRAME_SPREAD, easeFit, fitGlasses, tryOnFrames, tryOnPaint, tryOnVariant, type Point } from "@/lib/tryon";

function face(eyeA: Point, eyeB: Point, sideA: Point, sideB: Point): Point[] {
  const points: Point[] = Array.from({ length: 478 }, () => ({ x: 0, y: 0 }));
  points[FACE_POINTS.eyeA] = eyeA; points[FACE_POINTS.eyeB] = eyeB; points[FACE_POINTS.sideA] = sideA; points[FACE_POINTS.sideB] = sideB;
  return points;
}

describe("placing glasses on a face", () => {
  const level = face({ x: 0.4, y: 0.5 }, { x: 0.6, y: 0.5 }, { x: 0.35, y: 0.5 }, { x: 0.65, y: 0.5 });

  it("centres them between the eyes, level, a little wider than the face", () => {
    const fit = fitGlasses(level, { width: 640, height: 480 }, { width: 640, height: 480 }, false);
    expect(fit).toMatchObject({ x: 320, y: 240, angle: 0 });
    expect(fit?.width).toBeCloseTo(0.3 * 640 * FRAME_SPREAD);
  });

  it("follows the face when the selfie view is mirrored", () => {
    const offCentre = face({ x: 0.2, y: 0.5 }, { x: 0.4, y: 0.5 }, { x: 0.15, y: 0.5 }, { x: 0.45, y: 0.5 });
    expect(fitGlasses(offCentre, { width: 640, height: 480 }, { width: 640, height: 480 }, false)?.x).toBeCloseTo(192);
    expect(fitGlasses(offCentre, { width: 640, height: 480 }, { width: 640, height: 480 }, true)?.x).toBeCloseTo(448);
  });

  it("tilts with the head", () => {
    const tilted = face({ x: 0.4, y: 0.4 }, { x: 0.6, y: 0.6 }, { x: 0.35, y: 0.35 }, { x: 0.65, y: 0.65 });
    expect(fitGlasses(tilted, { width: 400, height: 400 }, { width: 400, height: 400 }, false)?.angle).toBeCloseTo(45);
  });

  it("allows for the picture being cropped to fill a tall box", () => {
    // A 640x480 picture filling a 300x600 box is scaled 1.25x and loses 250px from each side.
    const fit = fitGlasses(level, { width: 640, height: 480 }, { width: 300, height: 600 }, false);
    expect(fit?.x).toBeCloseTo(150);
    expect(fit?.y).toBeCloseTo(300);
  });

  it("gives nothing when the face points are missing", () => {
    expect(fitGlasses([], { width: 640, height: 480 }, { width: 640, height: 480 }, true)).toBeUndefined();
  });

  it("moves part of the way towards the new position", () => {
    expect(easeFit({ x: 0, y: 0, width: 100, angle: 0 }, { x: 10, y: 20, width: 200, angle: 10 }, 0.5)).toEqual({ x: 5, y: 10, width: 150, angle: 5 });
  });
});

describe("frames offered for try-on", () => {
  it("only offers colours the product is sold in, each leading to one version to buy", () => {
    for (const frame of tryOnFrames()) {
      expect(frame.colours.length).toBeGreaterThan(1);
      if (frame.native) expect(frame.colours).toContain(frame.native);
      for (const colour of frame.colours) {
        expect(tryOnVariant(frame, colour)?.picks).toMatchObject({ Color: colour });
        expect(tryOnPaint(frame, colour) === undefined).toBe(colour === frame.native);
      }
    }
  });
});
