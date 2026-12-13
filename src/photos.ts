import manifest from "./photos.json";
import type { Silhouette } from "./data";

/**
 * Product photos cut out of their studio background (scripts/cutout.py).
 * Each one is printed on a simulated sheet: the photo decides what you see,
 * the sheet decides how it moves.
 */
export type Photo = {
  src: string;
  aspect: number; // width / height of the cut-out
  top: number[]; // top edge of the garment (v, 0 = top) sampled evenly across u
  from: number; // shoulder span in u: inside it the hanger carries the garment
  to: number;
  color: string;
};

export const PHOTOS = manifest as Record<string, Photo>;

export type Hang = {
  h: number; // length of the sheet in metres
  hanger: "shoulder" | "clip";
  sleeves: boolean; // sleeves hang from the line of the shoulders
};

export const HANG: Record<Silhouette, Hang> = {
  coat: { h: 1.85, hanger: "shoulder", sleeves: true },
  dress: { h: 1.7, hanger: "shoulder", sleeves: true },
  shirt: { h: 1.25, hanger: "shoulder", sleeves: true },
  blouse: { h: 1.15, hanger: "shoulder", sleeves: true },
  sweater: { h: 1.08, hanger: "shoulder", sleeves: true },
  skirt: { h: 1.2, hanger: "clip", sleeves: false },
};

/** Top edge of the garment at u, linearly interpolated. */
export function topAt(p: Photo, u: number) {
  const n = p.top.length - 1;
  const x = Math.min(n, Math.max(0, u * n));
  const i = Math.min(n - 1, Math.floor(x));
  const t = x - i;
  return p.top[i] * (1 - t) + p.top[i + 1] * t;
}

/**
 * The line the garment hangs from, in v: its own top edge across the
 * shoulders, then the shoulder slope carried on above the sleeves (or level,
 * for a skirt). Everything above the line is held; the rest is free cloth.
 */
export function hangLine(p: Photo, hang: Hang) {
  const reach = 0.08;
  const slopeOut = (edge: number, dir: number) =>
    Math.min(0.6, Math.max(0, (topAt(p, edge) - topAt(p, edge - dir * reach)) / reach));
  const left = slopeOut(p.from, -1);
  const right = slopeOut(p.to, 1);
  return (u: number) => {
    let line: number;
    if (u >= p.from && u <= p.to) line = topAt(p, u);
    else {
      const edge = u < p.from ? p.from : p.to;
      const slope = hang.sleeves ? (u < p.from ? left : right) : 0;
      line = topAt(p, edge) + Math.abs(u - edge) * slope;
    }
    return Math.min(line, topAt(p, u));
  };
}
