import type { Silhouette, Weave } from "./data";

/**
 * Garments are drawn as cut patterns on top of a simulated sheet: the mask
 * decides what is visible, the sheet decides how it moves.
 */

type Pt = [number, number];

export type Cut = {
  w: number; // sheet size in metres
  h: number;
  pinFrom: number; // pinned span on the top row (u)
  pinTo: number;
  slope: number; // hanger shoulder drop (m) at the pin edges
  hanger: "shoulder" | "clip";
  sleeves: boolean; // sleeves continue the shoulder slope beyond the hanger
  half: Pt[]; // right half outline, from centre-top to centre-bottom
};

export const CUTS: Record<Silhouette, Cut> = {
  shirt: {
    w: 1.25,
    h: 1.4,
    pinFrom: 0.22,
    pinTo: 0.78,
    slope: 0.13,
    hanger: "shoulder",
    sleeves: true,
    half: [
      [0.5, 0.085], [0.535, 0.05], [0.56, 0.012], [0.78, 0.018], [0.93, 0.035],
      [0.975, 0.6], [0.86, 0.62], [0.845, 0.2], [0.8, 0.215], [0.795, 0.9],
      [0.72, 0.95], [0.62, 0.985], [0.5, 0.99],
    ],
  },
  sweater: {
    w: 1.25,
    h: 1.15,
    pinFrom: 0.2,
    pinTo: 0.8,
    slope: 0.13,
    hanger: "shoulder",
    sleeves: true,
    half: [
      [0.5, 0.065], [0.545, 0.055], [0.572, 0.025], [0.58, 0.012], [0.8, 0.02],
      [0.93, 0.04], [0.97, 0.86], [0.85, 0.88], [0.835, 0.24], [0.81, 0.25],
      [0.815, 0.975], [0.5, 0.98],
    ],
  },
  blouse: {
    w: 1.3,
    h: 1.25,
    pinFrom: 0.24,
    pinTo: 0.76,
    slope: 0.12,
    hanger: "shoulder",
    sleeves: true,
    half: [
      [0.5, 0.09], [0.55, 0.075], [0.58, 0.03], [0.59, 0.012], [0.76, 0.018],
      [0.94, 0.04], [0.99, 0.6], [0.92, 0.66], [0.83, 0.64], [0.84, 0.22],
      [0.79, 0.235], [0.81, 0.93], [0.66, 0.955], [0.5, 0.96],
    ],
  },
  coat: {
    w: 1.4,
    h: 1.95,
    pinFrom: 0.2,
    pinTo: 0.8,
    slope: 0.14,
    hanger: "shoulder",
    sleeves: true,
    half: [
      [0.5, 0.33], [0.53, 0.2], [0.555, 0.1], [0.58, 0.012], [0.8, 0.02],
      [0.94, 0.04], [0.985, 0.62], [0.85, 0.64], [0.845, 0.2], [0.81, 0.21],
      [0.825, 0.985], [0.5, 0.99],
    ],
  },
  dress: {
    w: 1.2,
    h: 1.7,
    pinFrom: 0.32,
    pinTo: 0.68,
    slope: 0.08,
    hanger: "shoulder",
    sleeves: false,
    half: [
      [0.5, 0.3], [0.6, 0.08], [0.635, 0.01], [0.675, 0.012], [0.685, 0.12],
      [0.7, 0.22], [0.665, 0.4], [0.8, 0.7], [0.95, 0.965], [0.82, 0.99],
      [0.66, 0.975], [0.5, 0.99],
    ],
  },
  skirt: {
    w: 1.15,
    h: 1.15,
    pinFrom: 0.26,
    pinTo: 0.74,
    slope: 0,
    hanger: "clip",
    sleeves: false,
    half: [
      [0.5, 0.0], [0.74, 0.0], [0.745, 0.07], [0.96, 0.97], [0.75, 0.99], [0.5, 0.985],
    ],
  },
};

/** Pinned y offset for a top-row u, following the hanger's shoulder line. */
export function pinFor(cut: Cut) {
  return (u: number): number => {
    // The whole top row is held: outside the hanger the sheet is either a
    // sleeve (keeps sloping down) or invisible (stays level), so the hem
    // never sags into an arch.
    const span = (cut.pinTo - cut.pinFrom) / 2;
    const t = Math.abs(u - 0.5) / span;
    return -cut.slope * (cut.sleeves ? t : Math.min(1, t));
  };
}

const S = 512;

function outline(ctx: CanvasRenderingContext2D, half: Pt[]) {
  const left = [...half].reverse().map(([u, v]) => [1 - u, v] as Pt);
  const pts = [...half, ...left];
  ctx.beginPath();
  pts.forEach(([u, v], i) => (i ? ctx.lineTo(u * S, v * S) : ctx.moveTo(u * S, v * S)));
  ctx.closePath();
}

function canvas(size = S) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  return c;
}

/* ---------- weave tiles (grayscale, 64px, seamless) ---------- */

function rnd(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

function weaveTile(kind: Weave): HTMLCanvasElement {
  const c = canvas(64);
  const ctx = c.getContext("2d")!;
  const r = rnd(kind.length * 977 + 13);
  ctx.fillStyle = "rgb(236,236,236)";
  ctx.fillRect(0, 0, 64, 64);
  const line = (x1: number, y1: number, x2: number, y2: number, a: number, w: number, dark = true) => {
    ctx.strokeStyle = dark ? `rgba(0,0,0,${a})` : `rgba(255,255,255,${a})`;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  };
  switch (kind) {
    case "plain": // linen: visible threads with slubs
      for (let y = 0; y < 64; y += 4) line(0, y + 1, 64, y + 1, 0.06 + r() * 0.1, 1 + r() * 1.6);
      for (let x = 0; x < 64; x += 4) line(x + 1, 0, x + 1, 64, 0.05 + r() * 0.08, 1 + r() * 1.2);
      for (let i = 0; i < 6; i++) {
        const y = Math.floor(r() * 16) * 4 + 1;
        const x = r() * 64;
        line(x, y, x + 6 + r() * 10, y, 0.12, 2.4);
      }
      break;
    case "crepe": // silk crepe: fine pebbled grain
      for (let i = 0; i < 700; i++) {
        ctx.fillStyle = `rgba(0,0,0,${0.03 + r() * 0.05})`;
        ctx.fillRect(r() * 64, r() * 64, 1, 1);
      }
      break;
    case "satin": // long floats running one way
      for (let y = 0; y < 64; y += 2) line(0, y, 64, y, 0.02 + r() * 0.03, 1);
      break;
    case "doubleface": // wool: soft fuzz
      for (let i = 0; i < 260; i++) {
        const x = r() * 64;
        const y = r() * 64;
        const a = r() * Math.PI * 2;
        line(x, y, x + Math.cos(a) * 3, y + Math.sin(a) * 3, 0.05 + r() * 0.05, 1);
      }
      break;
    case "knit": // stockinette: columns of V stitches
      for (let x = 0; x < 64; x += 8) {
        for (let y = 0; y < 64; y += 6) {
          line(x + 1, y, x + 4, y + 6, 0.16, 2);
          line(x + 7, y, x + 4, y + 6, 0.16, 2);
          line(x + 2, y + 1, x + 4, y + 5, 0.18, 1, false);
        }
      }
      break;
    case "organza": // open fine grid
      for (let y = 0; y < 64; y += 3) line(0, y, 64, y, 0.07, 0.6);
      for (let x = 0; x < 64; x += 3) line(x, 0, x, 64, 0.07, 0.6);
      break;
  }
  return c;
}

/* ---------- construction details (seams, buttons, ribs) ---------- */

function details(ctx: CanvasRenderingContext2D, sil: Silhouette, strong: number) {
  const st = (pts: Pt[], a = 0.28, w = 2, dash: number[] = []) => {
    ctx.strokeStyle = `rgba(0,0,0,${a * strong})`;
    ctx.lineWidth = w;
    ctx.setLineDash(dash);
    ctx.beginPath();
    pts.forEach(([u, v], i) => (i ? ctx.lineTo(u * S, v * S) : ctx.moveTo(u * S, v * S)));
    ctx.stroke();
    ctx.setLineDash([]);
  };
  const button = (u: number, v: number, r = 5) => {
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.beginPath();
    ctx.arc(u * S, v * S, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(0,0,0,${0.35 * strong})`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
  };
  const ribs = (u1: number, u2: number, v1: number, v2: number) => {
    for (let u = u1; u <= u2; u += 0.008) st([[u, v1], [u, v2]], 0.18, 1.2);
  };
  switch (sil) {
    case "shirt":
      st([[0.485, 0.085], [0.485, 0.985]]);
      st([[0.515, 0.085], [0.515, 0.985]]);
      [0.15, 0.28, 0.41, 0.54, 0.67, 0.8].forEach((v) => button(0.5, v));
      st([[0.25, 0.11], [0.5, 0.125], [0.75, 0.11]], 0.2, 1.5, [5, 4]);
      st([[0.87, 0.56], [0.97, 0.545]], 0.3);
      st([[0.13, 0.56], [0.03, 0.545]], 0.3);
      break;
    case "sweater":
      ribs(0.19, 0.81, 0.9, 0.975);
      ribs(0.84, 0.965, 0.8, 0.875);
      ribs(0.035, 0.16, 0.8, 0.875);
      st([[0.42, 0.03], [0.5, 0.075], [0.58, 0.03]], 0.25, 4);
      break;
    case "blouse":
      for (let u = 0.3; u <= 0.7; u += 0.05) st([[u, 0.12], [u, 0.3]], 0.12, 1);
      st([[0.84, 0.6], [0.98, 0.58]], 0.25, 1.5, [3, 3]);
      st([[0.16, 0.6], [0.02, 0.58]], 0.25, 1.5, [3, 3]);
      break;
    case "coat":
      st([[0.5, 0.33], [0.5, 0.99]], 0.4, 2.5);
      st([[0.5, 0.33], [0.43, 0.1], [0.42, 0.015]], 0.3);
      st([[0.5, 0.33], [0.57, 0.1], [0.58, 0.015]], 0.3);
      button(0.535, 0.46, 7);
      button(0.535, 0.6, 7);
      st([[0.6, 0.62], [0.74, 0.6]], 0.3, 2.5);
      st([[0.4, 0.62], [0.26, 0.6]], 0.3, 2.5);
      break;
    case "dress":
      st([[0.62, 0.06], [0.36, 0.4]], 0.32, 2.5);
      st([[0.36, 0.4], [0.22, 0.97]], 0.22, 2);
      st([[0.33, 0.38], [0.67, 0.38]], 0.25, 1.5);
      st([[0.33, 0.42], [0.67, 0.42]], 0.25, 1.5);
      st([[0.66, 0.42], [0.69, 0.62]], 0.3, 6);
      st([[0.665, 0.42], [0.63, 0.58]], 0.3, 6);
      break;
    case "skirt":
      st([[0.26, 0.07], [0.74, 0.07]], 0.35, 2);
      for (let k = 0; k < 7; k++) st([[0.3 + k * 0.06, 0.1], [0.12 + k * 0.12, 0.98]], 0.06, 3);
      break;
  }
}

export type GarmentTextures = {
  color: HTMLCanvasElement;
  bump: HTMLCanvasElement;
  alpha: HTMLCanvasElement;
  alphaData: Uint8ClampedArray;
};

export function garmentTextures(sil: Silhouette, weave: Weave): GarmentTextures {
  const cut = CUTS[sil];
  const tile = weaveTile(weave);

  const alpha = canvas();
  const a = alpha.getContext("2d")!;
  a.fillStyle = "#000";
  a.fillRect(0, 0, S, S);
  a.fillStyle = "#fff";
  a.lineJoin = "round";
  outline(a, cut.half);
  a.fill();

  const paint = (strong: number) => {
    const c = canvas();
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = ctx.createPattern(tile, "repeat")!;
    ctx.fillRect(0, 0, S, S);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    details(ctx, sil, strong);
    return c;
  };

  return {
    color: paint(1),
    bump: paint(1.6),
    alpha,
    alphaData: a.getImageData(0, 0, S, S).data,
  };
}

export const MASK_SIZE = S;
