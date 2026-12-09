// Abstract / cubist-collage kit: flat coloured planes (triangles, discs, rings, quads) cut from paper and layered in depth.
// Everything here is ORIGINAL geometry — no artist's picture is traced or reproduced. Palette follows the lesson deck:
// deep teal ground; warm yellow, coral, sky blue, navy, cream accents.
import * as THREE from 'three';
import { stage, E, clamp, lerp } from '@engine/scene.js';
import { paperWorld, paperMat, card } from './paper.js';

export const PAL = { bg: '#14383f', bg2: '#1e5560', cream: '#f6ecd2', yellow: '#f2c75c', coral: '#ee7b6b', blue: '#6fb3c7', navy: '#2f6f93',
  green: '#9fc79a', purple: '#9b86bd', peach: '#f4cfa4', ink: '#1a2a30', brown: '#5b3a2a', table: '#e0ad4a' };
export const COLS = [PAL.yellow, PAL.coral, PAL.blue, PAL.navy, PAL.cream, PAL.green, PAL.purple];

// ---- stage: flat bright light, a torn-paper teal ground, no tone-mapping so the palette stays true
export function abstractWorld(ctx, { bg = PAL.bg, bg2 = PAL.bg2, fov = 28, look = {}, ground = false } = {}) {
  const st = stage(ctx, { sky: null, fov, near: 0.1, far: 200,
    look: { tone: 'none', exposure: 0.92, bloom: 0, halation: 0, ca: 0, threshold: 1.2, contrast: 1.03, saturation: 1.0, vignette: 0.28, grain: 0.05, ...look } });
  const { scene, cam } = st; scene.add(cam);
  const W = paperWorld(scene, { key: '#fff6e2', keyDir: [0.25, 0.55, 0.8], keyI: 0.8, sky: '#ffffff', ground: '#cfdcdc', hemiI: 0.68, fog: bg, density: 0 });
  const mat = (color, o = {}) => paperMat(W, { color, color2: o.color2 || color, trans: o.trans ?? 0.15, opacity: o.opacity ?? 1, mottle: o.mottle ?? 3, grain: o.grain ?? 0.7,
    edge: o.edge ?? '#f3ecdc', solid: !!o.solid });
  // the ground colour is a big drum around the set, so the camera can circle without ever meeting a void
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(26, 26, 60, 40, 1, true), mat(bg, { color2: bg2, trans: 0, mottle: 0.35, grain: 1.1, solid: true }));
  scene.add(wall); const cap2 = new THREE.Mesh(new THREE.CircleGeometry(26, 40), mat(bg, { color2: bg2, trans: 0, mottle: 0.35, solid: true })); cap2.rotation.x = -Math.PI / 2; cap2.position.y = -30; scene.add(cap2); const cap = new THREE.Mesh(new THREE.CircleGeometry(26, 40), mat(bg, { color2: bg2, trans: 0, mottle: 0.35, solid: true })); cap.rotation.x = Math.PI / 2; cap.position.y = 30; scene.add(cap);
  let floor = null;
  if (ground) { floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), mat(PAL.table, { color2: '#cf9a3a', trans: 0, mottle: 0.5, solid: true })); floor.rotation.x = -Math.PI / 2; floor.position.y = -0.62; scene.add(floor); }
  return { st, scene, cam, W, mat, wall, floor };
}

// ---- geometry
const shapeOf = (pts) => new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
export const polyGeo = (pts, depth = 0.02) => card(shapeOf(pts), depth);
export const rectGeo = (w, h, depth = 0.02) => card([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], depth);
const arcPts = (r, a0, a1, n) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r); });
export const discGeo = (r, depth = 0.02) => card(new THREE.Shape(arcPts(r, 0, Math.PI * 2, 56).slice(0, -1)), depth);
export const ringGeo = (ro, ri, depth = 0.02) => { const s = new THREE.Shape(arcPts(ro, 0, Math.PI * 2, 56).slice(0, -1)); s.holes.push(new THREE.Path(arcPts(ri, 0, Math.PI * 2, 56).slice(0, -1).reverse())); return card(s, depth); };
// half disc, flat side down, centred on the flat side
export const halfGeo = (r, depth = 0.02) => card(new THREE.Shape(arcPts(r, 0, Math.PI, 32)), depth);

export function fromSpec(ab, sp) {
  let g;
  if (sp.k === 'rect') g = rectGeo(sp.w, sp.h); else if (sp.k === 'poly') g = polyGeo(sp.pts); else if (sp.k === 'disc') g = discGeo(sp.r);
  else if (sp.k === 'ring') g = ringGeo(sp.ro, sp.ri); else if (sp.k === 'half') g = halfGeo(sp.r);
  const m = new THREE.Mesh(g, ab.mat(sp.c, { opacity: sp.op ?? 1 }));
  m.position.set(sp.x || 0, sp.y || 0, sp.z || 0); m.rotation.z = sp.rot || 0; m.scale.set(sp.sx ?? 1, sp.sy ?? 1, 1);
  return m;
}

// ---- 2-D views of the mug (flat, in local units ≈ the mug's real proportions)
export const VIEWS = {
  front: [
    { k: 'ring', ro: 0.36, ri: 0.22, c: PAL.coral, x: 0.78, y: 0.05, z: -0.02 },
    { k: 'rect', w: 1.1, h: 1.3, c: PAL.cream, z: 0 },
    { k: 'poly', pts: [[-0.55, -0.65], [0.14, -0.65], [-0.55, 0.38]], c: PAL.yellow, z: 0.012 },
    { k: 'poly', pts: [[0.55, 0.65], [0.55, -0.25], [-0.02, 0.65]], c: PAL.coral, z: 0.012 },
    { k: 'disc', r: 0.2, c: PAL.blue, x: 0.16, y: -0.32, z: 0.016 },
    { k: 'disc', r: 0.55, c: PAL.navy, x: 0, y: 0.65, z: 0.02, sy: 0.22 },
  ],
  side: [
    { k: 'rect', w: 1.0, h: 1.3, c: PAL.cream, z: 0 },
    { k: 'poly', pts: [[-0.5, -0.65], [-0.12, -0.65], [-0.5, 0.2]], c: PAL.blue, z: 0.012 },
    { k: 'poly', pts: [[0.5, 0.65], [0.5, -0.1], [0.14, 0.65]], c: PAL.yellow, z: 0.012 },
    { k: 'rect', w: 0.3, h: 0.86, c: PAL.coral, y: 0.0, z: 0.02 },
    { k: 'disc', r: 0.5, c: PAL.navy, x: 0, y: 0.65, z: 0.024, sy: 0.22 },
  ],
  top: [
    { k: 'rect', w: 0.5, h: 0.26, c: PAL.coral, x: 0.82, y: 0, z: -0.02 },
    { k: 'disc', r: 0.66, c: PAL.cream, z: 0 },
    { k: 'disc', r: 0.5, c: PAL.blue, z: 0.012 },
    { k: 'poly', pts: [[-0.36, -0.34], [0.34, -0.34], [0.0, 0.3]], c: PAL.yellow, z: 0.02 },
    { k: 'disc', r: 0.14, c: PAL.coral, x: 0.16, y: -0.12, z: 0.026 },
  ],
};
export function viewGroup(ab, kind, { scale = 1 } = {}) {
  const g = new THREE.Group(); VIEWS[kind].forEach((sp) => g.add(fromSpec(ab, sp))); g.scale.setScalar(scale); return g;
}

// ---- a faceted 3-D mug ("杯杯"): ten flat coloured sides, a blue lining, a cream rim and a coral handle. Handle points to +x.
export function facetMug(ab, { scale = 1 } = {}) {
  const g = new THREE.Group(), N = 10, rt = 0.56, rb = 0.5, h = 1.3, cols = [PAL.cream, PAL.yellow, PAL.cream, PAL.coral, PAL.blue, PAL.cream, PAL.navy, PAL.yellow, PAL.cream, PAL.coral];
  for (let i = 0; i < N; i++) {
    const side = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 1, 1, true, (i / N) * Math.PI * 2, (Math.PI * 2) / N), ab.mat(cols[i], { trans: 0.1, solid: true }));
    g.add(side);
    const lin = new THREE.Mesh(new THREE.CylinderGeometry(rt - 0.06, rb - 0.06, h, 1, 1, true, (i / N) * Math.PI * 2, (Math.PI * 2) / N), ab.mat(i % 2 ? PAL.navy : '#255f7e', { trans: 0.05, solid: true }));
    g.add(lin);
  }
  const rim = new THREE.Mesh(new THREE.RingGeometry(rt - 0.07, rt + 0.005, N), ab.mat(PAL.cream, { solid: true })); rim.rotation.x = -Math.PI / 2; rim.position.y = h / 2 + 0.002; g.add(rim);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(rb - 0.06, N), ab.mat('#1d4f66', { solid: true })); floor.rotation.x = -Math.PI / 2; floor.position.y = -h / 2 + 0.03; g.add(floor);
  const hd = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.07, 5, 9, Math.PI), ab.mat(PAL.coral, { solid: true })); hd.rotation.z = -Math.PI / 2; hd.position.set(rt - 0.03, 0.08, 0); g.add(hd);
  g.scale.setScalar(scale); return g;
}

// ---- background floaters: little cut-paper triangles / discs that drift behind the action (parallax + life)
export function floaters(ab, n = 14, seed = 3) {
  let r = seed * 9301 + 49297; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  const items = [];
  for (let i = 0; i < n; i++) {
    const c = COLS[Math.floor(rnd() * COLS.length)], kind = rnd() > 0.5;
    const m = new THREE.Mesh(kind ? polyGeo([[-0.3, -0.25], [0.3, -0.25], [0, 0.35]]) : discGeo(0.22), ab.mat(c, { opacity: 0.55 + rnd() * 0.3, trans: 0.2 }));
    const x = (rnd() - 0.5) * 22, y = (rnd() - 0.5) * 11, z = -5 - rnd() * 6; m.position.set(x, y, z); m.rotation.z = rnd() * 6.28; const sc = 0.6 + rnd() * 1.4; m.scale.setScalar(sc);
    ab.scene.add(m); items.push({ m, x, y, ph: rnd() * 6.28, sp: 0.15 + rnd() * 0.3, rs: (rnd() - 0.5) * 0.3 });
  }
  return (t) => items.forEach((o) => { o.m.position.x = o.x + Math.sin(t * o.sp + o.ph) * 0.35; o.m.position.y = o.y + Math.cos(t * o.sp * 0.8 + o.ph) * 0.3; o.m.rotation.z += 0.0015 * o.rs * 60 * 0.016; });
}

export const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export { E, clamp, lerp };
