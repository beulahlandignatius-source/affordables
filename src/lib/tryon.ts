import { SWATCHES, colourOption, getProduct, matchingVariants, type Product, type ProductVariant } from "@/lib/catalog";

/**
 * Frames that can be tried on: each has a see-through front view (1200 x 480, lenses centred on the eye line).
 * `native` is the colour the drawing already has; other colours of the same frame are painted onto it.
 */
export const TRY_ON_FRAMES: { slug: string; overlay: string; native?: string }[] = [
  { slug: "test-product-no-image", overlay: "/site-assets/58fd87c44f6c3a10.png", native: "Black" },
  { slug: "test-product-low-stock", overlay: "/site-assets/04dd2ca24d6427fa.png", native: "Gold" },
  { slug: "test-product-in-stock", overlay: "/site-assets/3c9d945e9efb1ea4.png", native: "Silver" },
  { slug: "test-product-variants", overlay: "/site-assets/499418d06fb34246.png", native: "Leopard" },
  { slug: "test-product-featured", overlay: "/site-assets/7ccc37bf671229aa.png", native: "Navy" },
  { slug: "test-product-discounted", overlay: "/site-assets/06a050cef770eade.png", native: "Gold" },
  { slug: "test-product-long-text", overlay: "/site-assets/e512cadd82cc18e6.png" },
];

/** Height of an overlay as a share of its width. */
export const OVERLAY_RATIO = 480 / 1200;

export type TryOnFrame = { product: Product; overlay: string; native?: string; colours: string[] };

export function tryOnFrames(): TryOnFrame[] {
  return TRY_ON_FRAMES.map(({ slug, overlay, native }) => {
    const product = getProduct(slug);
    const colours = colourOption(product)?.values ?? [];
    return native === undefined ? { product, overlay, colours } : { product, overlay, native, colours };
  });
}

/** The paint for a colour, or undefined when the drawing already has that colour. */
export function tryOnPaint(frame: TryOnFrame, colour: string | undefined): string | undefined {
  return colour === undefined || colour === frame.native ? undefined : SWATCHES[colour];
}

/** The one version a colour stands for, when colour settles it. */
export function tryOnVariant(frame: TryOnFrame, colour: string | undefined): ProductVariant | undefined {
  const option = colourOption(frame.product);
  const matches = matchingVariants(frame.product, option && colour !== undefined ? { [option.label]: colour } : {});
  return matches.length === 1 ? matches[0] : undefined;
}

export type Point = { x: number; y: number };
export type Size = { width: number; height: number };
/** Where the glasses sit inside the picture box: centre and width in pixels, tilt in degrees. */
export type Fit = { x: number; y: number; width: number; angle: number };

/** Face-mesh points used: outer eye corners, and the sides of the face at eye height. */
export const FACE_POINTS = { eyeA: 33, eyeB: 263, sideA: 127, sideB: 356 };
/** The frame is a little wider than the face at the temples. */
export const FRAME_SPREAD = 1.1;

/**
 * Places glasses from face-mesh points (0 to 1 across the camera picture). The picture fills `box` the way
 * `object-fit: cover` does, and is flipped left to right when `mirrored` (the selfie view).
 */
export function fitGlasses(points: Point[], media: Size, box: Size, mirrored: boolean): Fit | undefined {
  const eyeA = points[FACE_POINTS.eyeA], eyeB = points[FACE_POINTS.eyeB], sideA = points[FACE_POINTS.sideA], sideB = points[FACE_POINTS.sideB];
  if (!eyeA || !eyeB || !sideA || !sideB || media.width <= 0 || media.height <= 0) return undefined;
  const scale = Math.max(box.width / media.width, box.height / media.height);
  const offsetX = (media.width * scale - box.width) / 2;
  const offsetY = (media.height * scale - box.height) / 2;
  const place = (point: Point): Point => {
    const x = point.x * media.width * scale - offsetX;
    return { x: mirrored ? box.width - x : x, y: point.y * media.height * scale - offsetY };
  };
  const [left, right] = [place(eyeA), place(eyeB)].sort((a, b) => a.x - b.x) as [Point, Point];
  const a = place(sideA), b = place(sideB);
  return {
    x: (left.x + right.x) / 2,
    y: (left.y + right.y) / 2,
    width: Math.hypot(b.x - a.x, b.y - a.y) * FRAME_SPREAD,
    angle: (Math.atan2(right.y - left.y, right.x - left.x) * 180) / Math.PI,
  };
}

/** Moves a fit part of the way to the next one, so the glasses follow the face without shaking. */
export function easeFit(from: Fit | undefined, to: Fit, amount = 0.5): Fit {
  if (!from) return to;
  const mix = (a: number, b: number) => a + (b - a) * amount;
  return { x: mix(from.x, to.x), y: mix(from.y, to.y), width: mix(from.width, to.width), angle: mix(from.angle, to.angle) };
}
