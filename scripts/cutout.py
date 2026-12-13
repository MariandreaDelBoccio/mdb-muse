#!/usr/bin/env python3
"""
Cut the product photos out of their white studio background for the cloth stage.

  art/garments/<id>.(png|jpg)   source photos, kept out of the build
  public/garments/<id>.webp     cut-outs with alpha, cropped and resized
  src/photos.json               per garment: aspect, top edge, shoulder span

Run from the project root:  python3 scripts/cutout.py
Needs numpy, scipy and Pillow.
"""
import json
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "art" / "garments"
OUT = ROOT / "public" / "garments"
MANIFEST = ROOT / "src" / "photos.json"

IDS = ["wrap", "shirt", "coat", "sweater", "blouse", "skirt"]
SHEER = {"blouse"}  # see-through fabrics keep the background as transparency
MAX_SIDE = 1024
SAMPLES = 65  # top-edge samples across the width


def source(gid):
    for ext in (".png", ".jpg", ".jpeg", ".webp"):
        p = SRC / f"{gid}{ext}"
        if p.exists():
            return p
    raise SystemExit(f"missing source photo for {gid} in {SRC}")


def cut(rgb, sheer):
    """Alpha (0..1) and straight colour for a garment shot on white."""
    d = 255.0 - rgb.min(axis=2)  # how far each pixel is from white

    # background = near-white regions touching the border; white buttons inside stay
    lab, _ = ndi.label(d < 14)
    border = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    garment = ~np.isin(lab, border[border > 0])
    glab, n = ndi.label(garment)
    if n > 1:  # keep the garment, drop dust
        sizes = ndi.sum(garment, glab, range(1, n + 1))
        garment = glab == 1 + int(np.argmax(sizes))
    garment = ndi.binary_fill_holes(garment)

    if sheer:
        # one layer of organza lets about half the white through; seams and doubled hems don't
        g = rgb[..., 1]
        ref = np.percentile(g[garment], 4)
        inside = np.clip((255.0 - g) / (255.0 - ref), 0.32, 1.0)
    else:
        inside = np.ones(d.shape)

    # soft outline: a thin band each side, alpha from how far the pixel is from white
    interior = ndi.binary_erosion(garment, iterations=2)
    ring = ndi.binary_dilation(garment, iterations=1) & ~interior
    local = ndi.maximum_filter(np.where(interior, d, 0.0), size=9)
    edge = np.clip((d - 3.0) / (np.maximum(local, 24.0) - 3.0), 0.0, 1.0)
    alpha = np.where(interior, inside, 0.0)
    alpha = np.where(ring, np.minimum(edge, np.where(garment, inside, 1.0)), alpha)

    # undo the white the photo mixed in, so edges and organza carry no white fringe
    a = np.maximum(alpha, 1e-3)[..., None]
    straight = np.clip((rgb - (1.0 - a) * 255.0) / a, 0, 255)
    straight = np.where(alpha[..., None] > 0.02, straight, rgb)
    return alpha, straight


def bleed(rgb, alpha):
    """Fill transparent pixels with the nearest solid colour so mipmaps don't pick up white."""
    _, (iy, ix) = ndi.distance_transform_edt(alpha < 0.5, return_indices=True)
    return np.where((alpha < 0.5)[..., None], rgb[iy, ix], rgb)


def shoulders(top, w, h):
    """Columns where the top edge falls away into the sleeves (or the skirt's sides)."""
    c = w // 2
    win = max(3, int(0.08 * w))

    def scan(step):
        x = c
        while 0 < x < w - 1:
            nxt = min(max(x + step * win, 0), w - 1)
            if top[nxt] - top[x] > 1.6 * win:  # steeper than ~58°: no longer a shoulder
                return x
            x += step
        return x

    return scan(-1), scan(1)


def process(gid):
    img = Image.open(source(gid)).convert("RGB")
    rgb = np.asarray(img).astype(np.float64)
    alpha, col = cut(rgb, gid in SHEER)

    ys, xs = np.nonzero(alpha > 0.02)
    m = int(0.012 * max(rgb.shape[:2]))
    y0, y1 = max(0, ys.min() - m), min(rgb.shape[0], ys.max() + 1 + m)
    x0, x1 = max(0, xs.min() - m), min(rgb.shape[1], xs.max() + 1 + m)
    alpha, col = alpha[y0:y1, x0:x1], col[y0:y1, x0:x1]
    col = bleed(col, alpha)

    hh, ww = alpha.shape
    s = min(1.0, MAX_SIDE / max(hh, ww))
    size = (round(ww * s), round(hh * s))
    rgb_img = Image.fromarray(col.round().astype(np.uint8)).resize(size, Image.LANCZOS)
    a_img = Image.fromarray((alpha * 255).round().astype(np.uint8)).resize(size, Image.LANCZOS)
    out = rgb_img.copy()
    out.putalpha(a_img)
    OUT.mkdir(parents=True, exist_ok=True)
    out.save(OUT / f"{gid}.webp", "WEBP", quality=86, method=6, exact=True)

    a = np.asarray(a_img).astype(np.float64) / 255.0
    w, h = size
    solid = a > 0.5
    top_px = np.where(solid.any(axis=0), solid.argmax(axis=0), h - 1).astype(np.float64)
    top_px = ndi.median_filter(top_px, size=max(3, w // 100))
    xl, xr = shoulders(top_px, w, h)
    us = np.linspace(0, 1, SAMPLES)
    top = [round(float(top_px[min(w - 1, round(u * (w - 1)))] / (h - 1)), 4) for u in us]
    rgb_out = np.asarray(rgb_img).astype(np.float64)
    med = np.median(rgb_out[a > 0.9], axis=0)
    return {
        "src": f"garments/{gid}.webp",
        "aspect": round(w / h, 4),
        "top": top,
        "from": round(xl / (w - 1), 4),
        "to": round(xr / (w - 1), 4),
        "color": "#%02x%02x%02x" % tuple(int(v) for v in med),
        "kb": round((OUT / f"{gid}.webp").stat().st_size / 1024),
        "size": [w, h],
    }


def main():
    manifest = {}
    for gid in IDS:
        info = process(gid)
        print(f"{gid:8} {info['size'][0]}x{info['size'][1]}  {info['kb']} KB  span {info['from']:.2f}-{info['to']:.2f}  {info['color']}")
        manifest[gid] = {k: info[k] for k in ("src", "aspect", "top", "from", "to", "color")}
    MANIFEST.write_text(json.dumps(manifest, indent=1) + "\n")


if __name__ == "__main__":
    main()
