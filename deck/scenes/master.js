// S5 大師連線 — an original abstract "two-angles-one-face" portrait on a gallery wall (NOT a copy of any painting).
// b0 the wall: framed cubist mug · b1 camera pushes to a face whose left half is front-on and right half is in profile · b2 HERO the halves pull apart and rejoin.
import * as THREE from 'three';
import { E, clamp, lerp } from '@engine/scene.js';
import { byId } from '../script.js';
import { shell } from './lib/shell.js';
import { PAL, abstractWorld, rectGeo, polyGeo, discGeo, ringGeo, halfGeo, VIEWS, fromSpec, floaters } from './lib/abstract.js';

const S = byId('master');
export const master = {
  id: S.id, title: S.title, enterWith: S.enterWith, bed: S.bed, beats: S.beats, notes: S.notes,
  create(ctx) {
    const ab = abstractWorld(ctx, { fov: 28 }), { scene, cam, mat } = ab, drift = floaters(ab, Math.ceil(10 * 0.5), 14);
    const M = (g, c, x, y, z, o = {}) => { const m = new THREE.Mesh(g, mat(c, { opacity: o.op ?? 1 })); m.position.set(x, y, z); m.rotation.z = o.rot || 0; if (o.sx) m.scale.set(o.sx, o.sy ?? 1, 1); return m; };
    // ---- left: a framed "student collage" mug
    const frameL = new THREE.Group(); frameL.position.set(-3.1, 0, 0); scene.add(frameL);
    frameL.add(M(rectGeo(3.0, 3.8, 0.06), PAL.yellow, 0, 0, -0.02), M(rectGeo(2.7, 3.5, 0.04), '#f1e6c8', 0, 0, 0.03));
    [['front', -0.25, 0.35, -0.16], ['side', 0.2, -0.2, 0.2], ['top', -0.05, 0.9, 0.08]].forEach(([kd, x, y, rt], vi) => {
      const g = new THREE.Group(); VIEWS[kd].forEach((sp) => g.add(fromSpec(ab, sp))); g.position.set(x, y, 0.06 + vi * 0.05); g.rotation.z = rt; g.scale.setScalar(0.95); frameL.add(g);
    });
    // ---- right: the two-angle face. front half (left) + profile half (right), assembled from flat shapes
    const face = new THREE.Group(); face.position.set(2.2, 0.0, 0); scene.add(face);
    const frameR = new THREE.Group(); frameR.add(M(rectGeo(3.4, 4.2, 0.06), PAL.coral, 0, 0, -0.04), M(rectGeo(3.1, 3.9, 0.04), PAL.blue, 0, 0, 0.0)); face.add(frameR);
    const halfL = new THREE.Group(), halfR = new THREE.Group(); face.add(halfL, halfR);
    // front half: peach half-disc facing left with a round eye and half a smile
    halfL.add(M(halfGeo(1.2), PAL.peach, 0, 0, 0.05, { rot: Math.PI / 2, sx: 1, sy: 1 }));
    halfL.add(M(discGeo(0.3), '#ffffff', -0.55, 0.35, 0.09), M(discGeo(0.14), PAL.ink, -0.52, 0.35, 0.1), M(discGeo(0.32), PAL.coral, -0.62, -0.38, 0.08, { op: 0.8 }));
    halfL.add(M(polyGeo([[-0.9, 0.9], [0.0, 1.2], [0.0, 0.62]]), PAL.brown, 0, 0, 0.1), M(rectGeo(0.55, 0.12, 0.01), PAL.coral, -0.4, -0.78, 0.09, { rot: -0.05 }));
    // profile half: yellow half-disc facing right with a pointed nose, eye seen side-on, a green cheek
    halfR.add(M(halfGeo(1.2), PAL.yellow, 0, 0, 0.05, { rot: -Math.PI / 2 }));
    halfR.add(M(polyGeo([[1.0, 0.1], [1.65, -0.18], [1.0, -0.3]]), PAL.yellow, 0, 0, 0.06), M(polyGeo([[0.6, 0.5], [0.95, 0.38], [0.6, 0.26]]), PAL.ink, 0, 0, 0.1));
    halfR.add(M(discGeo(0.34), PAL.green, 0.45, -0.35, 0.08, { op: 0.8 }), M(polyGeo([[0.0, 1.2], [0.9, 0.9], [0.0, 0.62]]), PAL.navy, 0, 0, 0.1), M(rectGeo(0.5, 0.1, 0.01), PAL.coral, 0.55, -0.82, 0.09, { rot: 0.1 }));
    // little tags that appear in the hero beat
    const tag = (c, x, y) => { const g = new THREE.Group(); const a = new THREE.Mesh(discGeo(0.1, 0.01), mat(c, { solid: true })), b = new THREE.Mesh(ringGeo(0.2, 0.15, 0.01), mat(c, { solid: true })); [a, b].forEach((m) => { m.material.depthTest = false; m.renderOrder = 20; g.add(m); }); g.position.set(x, y, 0.4); face.add(g); return g; };
    const tags = [tag(PAL.cream, -0.9, 0.35), tag(PAL.ink === 0 ? PAL.coral : PAL.cream, 0.95, 0.38)];
    const sh = shell(ctx, ab.st, 'master', { scrimStrength: 0.45 });
    return {
      update(s) {
        const k1 = s.k(1, 0.5, 4.5, E.io3), k2 = s.k(2, 1.0, 4.0, E.io3), k2b = s.k(2, 5.0, 8.5, E.io3), push = k1 * 0.5 + k2b * 0.1;
        cam.position.set(lerp(0, 0.9, k1), lerp(0.1, 0.0, k1), 12.5 - 3.2 * k1 - 0.6 * k2b); cam.lookAt(lerp(0, 0.9, k1), 0, 0); cam.fov = 28; cam.updateProjectionMatrix();
        ab.W.tick(s, cam); drift(s.t);
        const e0 = s.k(0, 0, 1.8, E.out3);
        frameL.scale.setScalar(Math.max(0.001, e0)); frameL.rotation.z = (1 - e0) * -0.3 + Math.sin(s.t * 0.4) * 0.01; face.scale.setScalar(Math.max(0.001, s.k(0, 1.0, 2.6, E.out3))); face.rotation.z = Math.sin(s.t * 0.35) * 0.01;
        // the halves pull apart (b2) and rejoin, the profile half swinging a little in depth
        const apart = k2 * (1 - k2b); halfL.position.x = -0.6 * apart; halfR.position.x = 0.6 * apart; halfR.rotation.y = -0.6 * apart; halfL.rotation.y = 0.5 * apart;
        tags.forEach((g, i) => { const k = s.k(2, 1.6 + i * 1.0, 2.4 + i * 1.0, E.out3) * (1 - k2b), pulse = 1 + 0.15 * Math.sin(s.t * 4 + i); g.scale.setScalar(Math.max(0.001, k * pulse)); g.position.x = (i ? 1 : -1) * (0.95 + 0.6 * apart); });
        sh.update(s);
      },
      render(rt, s) { ab.st.render(rt, s); },
    };
  },
};
