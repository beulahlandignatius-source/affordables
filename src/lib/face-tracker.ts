import model from "@/assets/tryon/face-landmarker.task.asset.json";
import engine from "@/assets/tryon/vision-engine.wasm.asset.json";
import loader from "@/assets/tryon/vision-loader.js.asset.json";
import type { FaceLandmarker } from "@mediapipe/tasks-vision";
import type { Point } from "@/lib/tryon";

/**
 * Face tracking for the try-on. It runs in the browser: the tracker's files are served by the shop itself,
 * and no picture is sent anywhere. Loaded only when the shopper asks for it (about 19 MB the first time).
 */
let ready: Promise<FaceLandmarker> | undefined;
let mode: "VIDEO" | "IMAGE" = "VIDEO";

async function create(): Promise<FaceLandmarker> {
  const { FaceLandmarker } = await import("@mediapipe/tasks-vision");
  const files = { wasmLoaderPath: loader.url, wasmBinaryPath: engine.url };
  const options = (delegate: "GPU" | "CPU") => ({ baseOptions: { modelAssetPath: model.url, delegate }, runningMode: "VIDEO" as const, numFaces: 1 });
  try {
    return await FaceLandmarker.createFromOptions(files, options("GPU"));
  } catch {
    return FaceLandmarker.createFromOptions(files, options("CPU"));
  }
}

export function loadFaceTracker(): Promise<FaceLandmarker> {
  ready ??= create().catch((error: unknown) => { ready = undefined; throw error; });
  return ready;
}

async function use(next: "VIDEO" | "IMAGE"): Promise<FaceLandmarker> {
  const tracker = await loadFaceTracker();
  if (mode !== next) { await tracker.setOptions({ runningMode: next }); mode = next; }
  return tracker;
}

/** Face points in the current camera frame, or undefined when no face is in view. */
export async function faceInVideo(video: HTMLVideoElement, time: number): Promise<Point[] | undefined> {
  return (await use("VIDEO")).detectForVideo(video, time).faceLandmarks[0];
}

/** Face points in a still photo, or undefined when no face is found. */
export async function faceInPhoto(image: HTMLImageElement): Promise<Point[] | undefined> {
  return (await use("IMAGE")).detect(image).faceLandmarks[0];
}
