// S4 把角度拼在一起 — the three sketches are cut into pieces, turned, then piled into one cubist mug.
// b0 three sketches in a row · b1 pieces spread out and turn · b2 HERO they converge, overlapping, into one picture.
import * as THREE from 'three';
import { E, clamp, lerp } from '@engine/scene.js';
import { byId } from '../script.js';
import { shell } from './lib/shell.js';
import { PAL, abstractWorld, rectGeo, VIEWS, fromSpec, floaters } from './lib/abstract.js';

const S = byId('collage');
export const collage = {
  id: S.id, title: S.title, enterWith: S.enterWith, bed: S.bed, beats: S.beats, notes: S.notes,
  create(ctx) {
    const ab = abstractWorld(ctx, { fov: 28 }), { scene, cam } = ab, drift = floaters(ab, Math.ceil(12 * 0.5), 8);
    let r = 7919; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280) - 0.5;
    const sheet = new THREE.Mesh(rectGeo(7.6, 4.6, 0.03), ab.mat('#f1e6c8', { solid: true })); sheet.position.z = -0.25; sheet.rotation.z = -0.015; scene.add(sheet);
    const sheet2 = new THREE.Mesh(rectGeo(7.6, 4.6, 0.03), ab.mat('#cdb98c', { solid: true })); sheet2.position.set(0.12, -0.1, -0.3); sheet2.rotation.z = 0.02; scene.add(sheet2);
    const pieces = [], kinds = ['front', 'side', 'top'], centre = [[-0.9, 0.05], [0.55, -0.1], [0.0, 0.55]], tilt = [-0.18, 0.22, 0.1];
    let zc = 0;
    kinds.forEach((kd, vi) => VIEWS[kd].forEach((sp) => {
      const m = fromSpec(ab, { ...sp, op: 0.96 }); const bx = (vi - 1) * 2.35, sc = 1.15;
      const A = { x: bx + (sp.x || 0) * sc, y: (sp.y || 0) * sc, rot: sp.rot || 0, sx: (sp.sx ?? 1) * sc, sy: (sp.sy ?? 1) * sc };
      const B = { x: bx * 1.35 + (sp.x || 0) * sc + rnd() * 1.5, y: (sp.y || 0) * sc + rnd() * 2.0, rot: (sp.rot || 0) + rnd() * 2.6 };
      const C = { x: centre[vi][0] * 1.4 + (sp.x || 0) * 1.45 + rnd() * 0.3, y: centre[vi][1] * 1.4 + (sp.y || 0) * 1.45 + rnd() * 0.25, rot: tilt[vi] + (sp.rot || 0) + rnd() * 0.5 };
      const z = 0.04 + (zc++) * 0.02; scene.add(m); pieces.push({ m, A, B, C, z, sx: A.sx, sy: A.sy });
    }));
    // scissor cut lines in b1: thin cream bars that flash across each sketch
    const cuts = [0, 1, 2].map((i) => { const m = new THREE.Mesh(rectGeo(2.4, 0.04, 0.01), ab.mat(PAL.ink, { solid: true })); m.position.set((i - 1) * 2.35, 0, 0.9); m.rotation.z = 0.5 - i * 0.5; scene.add(m); return m; });
    const sh = shell(ctx, ab.st, 'collage', { scrimStrength: 0.45 });
    return {
      update(s) {
        cam.position.set(0, 0, 11.5 - 1.2 * s.k(2, 0, 8, E.io2)); cam.lookAt(0, 0, 0); ab.W.tick(s, cam); drift(s.t);
        const kB = s.k(1, 1.2, 4.6, E.io3), kC = s.k(2, 0.4, 7.2, E.io3), enter = s.k(0, 0, 1.6, E.out3);
        pieces.forEach((p, i) => {
          const wob = Math.sin(s.t * 1.6 + i) * 0.015, a = lerp(lerp(p.A.x, p.B.x, kB), p.C.x, kC), b = lerp(lerp(p.A.y, p.B.y, kB), p.C.y, kC), ro = lerp(lerp(p.A.rot, p.B.rot, kB), p.C.rot, kC);
          p.m.position.set(a, b, p.z + (kB - kC) * 0.0); p.m.rotation.z = ro + wob;
          const k = Math.max(0.001, enter * (1 - 0.0)); p.m.scale.set(p.sx * k * (1 + 0.38 * kC), p.sy * k * (1 + 0.38 * kC), 1);
        });
        cuts.forEach((m, i) => { const k = s.k(1, 0.3 + i * 0.3, 1.5 + i * 0.3, E.io2), out = 1 - s.k(1, 1.6 + i * 0.3, 2.4 + i * 0.3, E.lin); m.scale.set(Math.max(0.001, k * out), 1, 1); m.visible = s.n === 1; });
        sheet.scale.setScalar(1 + 0.02 * Math.sin(s.t * 0.5));
        sh.update(s);
      },
      render(rt, s) { ab.st.render(rt, s); },
    };
  },
};
