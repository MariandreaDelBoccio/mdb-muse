import * as THREE from "three";
import { Cloth, type Env } from "./cloth";
import { physicsOf, type Garment } from "./data";
import { HANG, PHOTOS, hangLine, topAt, type Hang, type Photo } from "./photos";

const NX = 20;
const NY = 28;
const SLOT = 1.55; // spacing between hangers on the rail
const PAD = 0.3; // margin around the rails when framing the camera
const HOOK = 0.16; // drop from rail to the hanger bar
const WALL_Z = -0.55;
const BRASS = "#a8844f";

type Mask = { data: Uint8ClampedArray; w: number; h: number };

type Item = {
  g: Garment;
  photo: Photo;
  hang: Hang;
  lift: number; // from the hanger bar up to the top of the sheet
  below: number; // how far the garment hangs below the bar
  cloth: Cloth;
  mesh: THREE.Mesh;
  mat: THREE.MeshPhysicalMaterial;
  hanger: THREE.Group;
  hangerZ: number;
  mask: Mask | null; // alpha of the photo, for picking; null until it loads
  x: number;
  y: number;
  vx: number;
  tx: number;
  ty: number;
  dim: boolean;
  fade: number;
  z: number;
  labelY: number;
};

export type StageOpts = {
  garments: Garment[];
  order?: string[];
  reduced: boolean;
  large?: boolean; // detail view: fewer, bigger garments
  onSelect?: (id: string) => void;
  label?: (id: string) => HTMLElement | null | undefined;
  onHover?: (id: string | null) => void;
};

function materialFor(g: Garment, map: THREE.Texture) {
  const f = g.fabric;
  const sheenColor = new THREE.Color(g.color).lerp(new THREE.Color("#ffffff"), 0.45);
  const m = new THREE.MeshPhysicalMaterial({
    map,
    alphaTest: 0.5,
    side: THREE.DoubleSide,
    roughness: 0.9,
    sheen: 0.35,
    sheenColor,
    sheenRoughness: 0.6,
  });
  switch (f.weave) {
    case "crepe":
      Object.assign(m, { roughness: 0.5, sheen: 0.7, sheenRoughness: 0.35, anisotropy: 0.4 });
      break;
    case "satin":
      Object.assign(m, { roughness: 0.3, sheen: 0.5, sheenRoughness: 0.3, anisotropy: 0.75 });
      break;
    case "plain":
      Object.assign(m, { roughness: 0.92, sheen: 0.2 });
      break;
    case "doubleface":
      Object.assign(m, { roughness: 1, sheen: 0.6, sheenRoughness: 0.9 });
      break;
    case "knit":
      Object.assign(m, { roughness: 0.95, sheen: 0.45, sheenRoughness: 0.8 });
      break;
    case "organza":
      // the photo's own alpha is the see-through; blend it and keep depth for the solid garments
      Object.assign(m, { roughness: 0.42, sheen: 0.6, sheenRoughness: 0.3, transparent: true, depthWrite: false, alphaTest: 0.03 });
      break;
  }
  // when the cloth turns over you see the inside of the garment: a little darker
  m.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      "#include <map_fragment>\n\tdiffuseColor.rgb *= gl_FrontFacing ? 1.0 : 0.76;",
    );
  };
  return m;
}

function clothGeometry(cloth: Cloth) {
  const cols = cloth.nx + 1;
  const rows = cloth.ny + 1;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(cloth.pos, 3).setUsage(THREE.DynamicDrawUsage));
  const uv = new Float32Array(cols * rows * 2);
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const k = j * cols + i;
      uv[k * 2] = i / cloth.nx;
      uv[k * 2 + 1] = 1 - j / cloth.ny;
    }
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  const idx: number[] = [];
  for (let j = 0; j < cloth.ny; j++)
    for (let i = 0; i < cloth.nx; i++) {
      const a = j * cols + i;
      idx.push(a, a + cols, a + 1, a + 1, a + cols, a + cols + 1);
    }
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/**
 * A brass hanger. On shoulders it sits inside the garment, behind the cloth,
 * so only the hook shows above the collar (and through organza). A clip
 * hanger holds a skirt from the front.
 */
function hangerMesh(photo: Photo, hang: Hang, w: number, lift: number) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: BRASS, metalness: 0.9, roughness: 0.35 });
  const hook = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.008, 8, 24, Math.PI * 1.3), mat);
  hook.rotation.z = -Math.PI * 0.15;
  g.add(hook);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, HOOK - 0.04, 8), mat);
  stem.position.y = -(HOOK - 0.04) / 2 - 0.04;
  g.add(stem);
  const half = ((photo.to - photo.from) / 2) * w;
  let pts: THREE.Vector3[];
  if (hang.hanger === "clip") {
    pts = [new THREE.Vector3(-half - 0.02, -HOOK, 0), new THREE.Vector3(half + 0.02, -HOOK, 0)];
    for (const s of [-1, 1]) {
      const clip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 0.03), mat);
      clip.position.set(s * (half - 0.03), -HOOK - 0.02, 0.01);
      g.add(clip);
    }
  } else {
    // arms follow the shoulder seams, a little below them
    const end = (u: number) => -HOOK + lift - topAt(photo, u) * (w / photo.aspect) - 0.035;
    pts = [
      new THREE.Vector3(-half + 0.02, end(photo.from), 0),
      new THREE.Vector3(0, -HOOK + 0.005, 0),
      new THREE.Vector3(half - 0.02, end(photo.to), 0),
    ];
  }
  const bar = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.1), 24, 0.012, 8), mat);
  g.add(bar);
  g.traverse((o) => (o.castShadow = true));
  return g;
}

export class ClothStage {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
  private items: Item[] = [];
  private loader = new THREE.TextureLoader();
  private rails: THREE.Mesh[] = [];
  private key: THREE.DirectionalLight;
  private wall: THREE.Mesh;
  private raf = 0;
  private running = true;
  private visible = true;
  private t = 0;
  private last = performance.now();
  private acc = 0;
  private env: Env = { t: 0, breeze: 0.35, px: 0, py: 0, pvx: 0, pvy: 0, pointer: false, gustX: 0, gustStr: 0 };
  private gust = { active: false, x: 0, to: 0 };
  private ray = new THREE.Raycaster();
  private ndc = new THREE.Vector2();
  private plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  private lastPointer: { x: number; y: number; t: number } | null = null;
  private drag: { item: Item; startX: number; startY: number; t: number; moved: boolean } | null = null;
  private hoverId: string | null = null;
  private ro: ResizeObserver;
  private io: IntersectionObserver;
  private width = 1;
  private height = 1;
  private canvas: HTMLCanvasElement;
  private opts: StageOpts;

  constructor(canvas: HTMLCanvasElement, opts: StageOpts) {
    this.canvas = canvas;
    this.opts = opts;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.env.breeze = opts.reduced ? 0 : 0.35;

    this.scene.add(new THREE.HemisphereLight("#fff6ea", "#b4a691", 1.1));
    this.key = new THREE.DirectionalLight("#fff1dc", 2.4);
    this.key.castShadow = true;
    this.key.shadow.mapSize.set(2048, 2048);
    this.key.shadow.radius = 6;
    this.key.shadow.bias = -0.0004;
    this.key.shadow.intensity = 0.6;
    this.scene.add(this.key, this.key.target);
    const fill = new THREE.DirectionalLight("#e6edf5", 0.55);
    fill.position.set(6, 1, 4);
    this.scene.add(fill);

    this.wall = new THREE.Mesh(
      new THREE.PlaneGeometry(60, 30),
      new THREE.MeshStandardMaterial({ color: "#ddd5c9", roughness: 1 }),
    );
    this.wall.position.z = WALL_Z - 0.05;
    this.wall.receiveShadow = true;
    this.scene.add(this.wall);

    opts.garments.forEach((g, i) => this.addItem(g, i));
    this.layout(opts.order ?? opts.garments.map((g) => g.id), new Set(), true);

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas);
    this.io = new IntersectionObserver(([e]) => (this.visible = e.isIntersecting));
    this.io.observe(canvas);
    this.resize();
    this.bind();
    this.raf = requestAnimationFrame(this.frame);
  }

  private addItem(g: Garment, i: number) {
    const photo = PHOTOS[g.id];
    const hang = HANG[g.silhouette];
    const h = hang.h;
    const w = h * photo.aspect;
    const neck = topAt(photo, 0.5) * h; // top of the sheet down to the collar or waistband
    const lift = hang.hanger === "clip" ? neck - 0.015 : neck + 0.05;
    const z = (i % 2 ? 1 : -1) * 0.03;
    const line = hangLine(photo, hang);
    const cloth = new Cloth(w, h, NX, NY, physicsOf(g.fabric), (u, v) => v <= line(u) + 0.002, [0, -HOOK + lift, z]);

    const map = this.loader.load(import.meta.env.BASE_URL + photo.src, (tex) => {
      const img = tex.image as HTMLImageElement;
      const mw = 160;
      const mh = Math.round(mw / photo.aspect);
      const c = document.createElement("canvas");
      c.width = mw;
      c.height = mh;
      const ctx = c.getContext("2d", { willReadFrequently: true })!;
      ctx.drawImage(img, 0, 0, mw, mh);
      item.mask = { data: ctx.getImageData(0, 0, mw, mh).data, w: mw, h: mh };
      item.fade = 0;
      mesh.visible = true;
    });
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    const mat = materialFor(g, map);
    const mesh = new THREE.Mesh(clothGeometry(cloth), mat);
    mesh.visible = false; // until its photo arrives
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    mesh.customDepthMaterial = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      map,
      alphaTest: g.fabric.sheer ? 0.6 : 0.5,
      side: THREE.DoubleSide,
    });
    mesh.userData.id = g.id;
    const hanger = hangerMesh(photo, hang, w, lift);
    const hangerZ = hang.hanger === "clip" ? 0.025 : -0.035;
    this.scene.add(mesh, hanger);
    const item: Item = {
      g, photo, hang, lift, below: h - lift, cloth, mesh, mat, hanger, hangerZ, mask: null,
      x: 0, y: 0, vx: 0, tx: 0, ty: 0, dim: false, fade: 0, z, labelY: 0,
    };
    this.items.push(item);
  }

  /** Re-hang garments in a new order. Moving hangers make the cloth swing. */
  layout(order: string[], dimmed: Set<string>, instant = false) {
    const aspect = this.width / this.height || 2;
    const n = order.length;
    const cols = this.opts.large ? n : n <= 3 ? n : aspect >= 1.3 ? n : aspect >= 0.8 ? 3 : 2;
    const rows = Math.ceil(n / cols);
    const byId = (id: string) => this.items.find((it) => it.g.id === id)!;
    // each row is as tall as its longest garment, plus room for the labels under it
    const content = Array.from(
      { length: rows },
      (_, r) => Math.max(...order.slice(r * cols, r * cols + cols).map((id) => byId(id).below)) + HOOK,
    );
    const totalW = cols * SLOT;
    // labels are a fixed size on screen, so their room depends on the scale the camera ends up at
    const labelPx = this.opts.label ? Math.max(0, ...order.map((id) => this.opts.label!(id)?.offsetHeight ?? 0)) + 30 : 0;
    const sum = content.reduce((a, b) => a + b, 0);
    const pxPerM = Math.max(1, Math.min((this.height - rows * labelPx) / (sum + PAD), this.width / (totalW + PAD)));
    const gap = Math.max(0.25, labelPx / pxPerM);
    let y = 0;
    const rowY: number[] = [];
    const rowLabel: number[] = [];
    for (let r = 0; r < rows; r++) {
      rowY.push(y);
      rowLabel.push(y - content[r] - 0.06);
      y -= content[r] + gap;
    }
    const totalH = -y;

    order.forEach((id, k) => {
      const it = this.items.find((i) => i.g.id === id)!;
      const r = Math.floor(k / cols);
      const c = k % cols;
      const inRow = Math.min(cols, n - r * cols);
      it.tx = (c - (inRow - 1) / 2) * SLOT;
      it.ty = rowY[r];
      it.labelY = rowLabel[r];
      it.dim = dimmed.has(id);
      if (instant) {
        it.x = it.tx;
        it.y = it.ty;
        this.moveCloth(it, true);
      }
    });

    // rails
    this.rails.forEach((r) => this.scene.remove(r));
    this.rails = rowY.map((ry) => {
      const rail = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.018, totalW + 0.4, 16),
        new THREE.MeshStandardMaterial({ color: BRASS, metalness: 0.9, roughness: 0.3 }),
      );
      rail.rotation.z = Math.PI / 2;
      rail.position.set(0, ry + 0.02, 0);
      rail.castShadow = true;
      this.scene.add(rail);
      return rail;
    });

    // frame the camera on the whole rail (garments + labels)
    const cy = -totalH / 2 + 0.12;
    const fov = THREE.MathUtils.degToRad(this.camera.fov);
    const fitH = (totalH + PAD) / (2 * Math.tan(fov / 2));
    const fitW = (totalW + PAD) / (2 * Math.tan(fov / 2) * aspect);
    const dist = Math.max(fitH, fitW);
    this.camera.position.set(0, cy, dist);
    this.camera.lookAt(0, cy, 0);
    this.camera.updateProjectionMatrix();

    this.key.position.set(-2.5, cy + 4, 5);
    this.key.target.position.set(0, cy, 0);
    const s = this.key.shadow.camera as THREE.OrthographicCamera;
    s.left = -totalW / 2 - 1;
    s.right = totalW / 2 + 1;
    s.top = totalH / 2 + 2;
    s.bottom = -totalH / 2 - 2;
    s.near = 0.5;
    s.far = 20;
    s.updateProjectionMatrix();
    this.wall.position.y = cy;
  }

  gustNow() {
    const xs = this.items.map((i) => i.x);
    this.gust = { active: true, x: Math.min(...xs) - 2, to: Math.max(...xs) + 2 };
  }

  setPaused(p: boolean) {
    this.running = !p;
  }

  private moveCloth(it: Item, snap = false) {
    const dx = it.x - it.cloth.ax;
    const dy = it.y - HOOK + it.lift - it.cloth.ay;
    it.cloth.ax = it.x;
    it.cloth.ay = it.y - HOOK + it.lift;
    it.cloth.az = it.z;
    if (snap) it.cloth.shift(dx, dy);
  }

  private resize() {
    const r = this.canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    this.width = r.width;
    this.height = r.height;
    this.renderer.setSize(r.width, r.height, false);
    this.camera.aspect = r.width / r.height;
    // keep the current order: rows top to bottom, then left to right
    const order = [...this.items].sort((a, b) => b.ty - a.ty || a.tx - b.tx).map((i) => i.g.id);
    this.layout(order, new Set(this.items.filter((i) => i.dim).map((i) => i.g.id)), true);
  }

  /* ---------- input ---------- */

  private toWorld(e: PointerEvent, z = 0) {
    const r = this.canvas.getBoundingClientRect();
    this.ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    this.ray.setFromCamera(this.ndc, this.camera);
    this.plane.constant = -z;
    const out = new THREE.Vector3();
    return this.ray.ray.intersectPlane(this.plane, out) ? out : null;
  }

  private pick(e: PointerEvent): { item: Item; point: THREE.Vector3 } | null {
    this.toWorld(e);
    const meshes = this.items.filter((i) => !i.dim).map((i) => i.mesh);
    meshes.forEach((m) => m.geometry.computeBoundingSphere());
    const hits = this.ray.intersectObjects(meshes, false);
    for (const h of hits) {
      if (!h.uv) continue;
      const it = this.items.find((i) => i.mesh === h.object)!;
      const m = it.mask;
      if (!m) continue;
      const px = Math.floor(h.uv.x * (m.w - 1));
      const py = Math.floor((1 - h.uv.y) * (m.h - 1));
      if (m.data[(py * m.w + px) * 4 + 3] > 40) return { item: it, point: h.point };
    }
    return null;
  }

  private onMove = (e: PointerEvent) => {
    const w = this.toWorld(e);
    const now = performance.now();
    if (w) {
      if (this.lastPointer) {
        const dt = Math.max(0.008, (now - this.lastPointer.t) / 1000);
        const k = 0.35;
        this.env.pvx = this.env.pvx * (1 - k) + ((w.x - this.lastPointer.x) / dt) * k;
        this.env.pvy = this.env.pvy * (1 - k) + ((w.y - this.lastPointer.y) / dt) * k;
      }
      this.lastPointer = { x: w.x, y: w.y, t: now };
      this.env.px = w.x;
      this.env.py = w.y;
      this.env.pointer = true;
    }
    if (this.drag) {
      const c = this.drag.item.cloth;
      const p = this.toWorld(e, c.grab[2]);
      if (p) {
        c.grab[0] = p.x;
        c.grab[1] = p.y;
      }
      if (Math.hypot(e.clientX - this.drag.startX, e.clientY - this.drag.startY) > 6) this.drag.moved = true;
      return;
    }
    if (e.pointerType === "mouse") {
      const hit = this.pick(e);
      const id = hit ? hit.item.g.id : null;
      if (id !== this.hoverId) {
        this.hoverId = id;
        this.canvas.style.cursor = id ? "grab" : "default";
        this.opts.onHover?.(id);
      }
    }
  };

  private onDown = (e: PointerEvent) => {
    const hit = this.pick(e);
    if (!hit) return;
    const c = hit.item.cloth;
    const k = c.nearest(hit.point.x, hit.point.y, hit.point.z);
    // Touch: tap to select only, so the page still scrolls.
    if (e.pointerType !== "touch") {
      c.grabbed = k;
      c.grab.set([c.pos[k * 3], c.pos[k * 3 + 1], c.pos[k * 3 + 2]]);
      this.canvas.setPointerCapture(e.pointerId);
      this.canvas.style.cursor = "grabbing";
    }
    this.drag = { item: hit.item, startX: e.clientX, startY: e.clientY, t: performance.now(), moved: false };
  };

  private onUp = (e: PointerEvent) => {
    if (!this.drag) return;
    const d = this.drag;
    d.item.cloth.grabbed = -1;
    this.drag = null;
    this.canvas.style.cursor = this.hoverId ? "grab" : "default";
    if (!d.moved && performance.now() - d.t < 400) this.opts.onSelect?.(d.item.g.id);
    if (this.canvas.hasPointerCapture(e.pointerId)) this.canvas.releasePointerCapture(e.pointerId);
  };

  private onLeave = () => {
    this.env.pointer = false;
    this.lastPointer = null;
    if (this.hoverId) {
      this.hoverId = null;
      this.opts.onHover?.(null);
    }
  };

  private bind() {
    this.canvas.addEventListener("pointermove", this.onMove);
    this.canvas.addEventListener("pointerdown", this.onDown);
    this.canvas.addEventListener("pointerup", this.onUp);
    this.canvas.addEventListener("pointercancel", this.onUp);
    this.canvas.addEventListener("pointerleave", this.onLeave);
  }

  /* ---------- loop ---------- */

  private frame = (now: number) => {
    this.raf = requestAnimationFrame(this.frame);
    const dt = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    if (!this.running || !this.visible) return;
    this.t += dt;
    this.env.t = this.t;

    // pointer velocity decays when the cursor stops
    this.env.pvx *= 0.88;
    this.env.pvy *= 0.88;

    if (this.gust.active) {
      this.gust.x += dt * 4.2;
      this.env.gustX = this.gust.x;
      this.env.gustStr = this.opts.reduced ? 1.2 : 2.6;
      if (this.gust.x > this.gust.to) {
        this.gust.active = false;
        this.env.gustStr = 0;
      }
    }

    for (const it of this.items) {
      // critically-damped spring along the rail
      const ax = (it.tx - it.x) * 40 - it.vx * 11;
      it.vx += ax * dt;
      it.x += it.vx * dt;
      it.y += (it.ty - it.y) * Math.min(1, dt * 8);
      this.moveCloth(it);
      it.hanger.position.set(it.x, it.y, it.z + it.hangerZ);
      if (!it.mask) continue;
      const target = it.dim ? 0.2 : 1;
      it.fade += (target - it.fade) * Math.min(1, dt * (it.fade < 0.5 && !it.dim ? 3 : 6));
      const sheer = it.g.fabric.sheer;
      const op = it.fade;
      // alphaTest compares against alpha × opacity, so scale it or dimmed cloth vanishes
      it.mat.alphaTest = (sheer ? 0.03 : 0.5) * Math.min(1, op);
      it.mesh.castShadow = it.fade > 0.6;
      const transparent = sheer || op < 0.999;
      if (it.mat.transparent !== transparent) {
        it.mat.transparent = transparent;
        it.mat.needsUpdate = true;
      }
      it.mat.opacity = op;
      it.mat.depthWrite = !sheer && op > 0.95;
    }

    const step = 1 / 60;
    this.acc = Math.min(this.acc + dt, step * 3);
    while (this.acc >= step) {
      for (const it of this.items) it.cloth.step(step, this.env, WALL_Z + 0.05);
      this.acc -= step;
    }

    const v = new THREE.Vector3();
    for (const it of this.items) {
      const geo = it.mesh.geometry;
      (geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
      geo.computeVertexNormals();
      const el = this.opts.label?.(it.g.id);
      if (el) {
        v.set(it.x, it.labelY, 0).project(this.camera);
        const sx = (v.x * 0.5 + 0.5) * this.width;
        const sy = (-v.y * 0.5 + 0.5) * this.height;
        el.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) translate(-50%, 0)`;
      }
    }

    this.renderer.render(this.scene, this.camera);
  };

  dispose() {
    cancelAnimationFrame(this.raf);
    this.ro.disconnect();
    this.io.disconnect();
    this.canvas.removeEventListener("pointermove", this.onMove);
    this.canvas.removeEventListener("pointerdown", this.onDown);
    this.canvas.removeEventListener("pointerup", this.onUp);
    this.canvas.removeEventListener("pointercancel", this.onUp);
    this.canvas.removeEventListener("pointerleave", this.onLeave);
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      m.customDepthMaterial?.dispose();
      const mat = m.material as THREE.Material | undefined;
      if (mat) {
        Object.values(mat).forEach((val) => val instanceof THREE.Texture && val.dispose());
        mat.dispose();
      }
    });
    this.renderer.dispose();
  }
}
