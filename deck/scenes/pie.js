// S1 新貴派？立體派？ — abstract: a lattice pie vs a faceted mug, then a round face whose eyes, nose and mouth swap places.
// b0 a pie turns slowly · b1 the mug joins it, both wobble (「立體派可以吃嗎？」) · b2 HERO the face appears and its features trade places.
import * as THREE from 'three';
import { E, clamp, lerp } from '@engine/scene.js';
import { byId } from '../script.js';
import { shell } from './lib/shell.js';
import { rig } from './lib/kit.js';
import { PAL, abstractWorld, polyGeo, rectGeo, discGeo, halfGeo, facetMug, floaters } from './lib/abstract.js';

const S = byId('pie');
export const pie = {
  id: S.id, title: S.title, enterWith: S.enterWith, bed: S.bed, beats: S.beats, notes: S.notes,
  create(ctx) {
    const ab = abstractWorld(ctx, {}), { scene, cam, mat } = ab, drift = floaters(ab, Math.ceil(16 * 0.5), 5);
    const M = (g, c, x = 0, y = 0, z = 0, o = {}) => { const m = new THREE.Mesh(g, mat(c, o)); m.position.set(x, y, z); return m; };

    // the pie: crust, filling and a woven lattice of strips
    const pieG = new THREE.Group(); scene.add(pieG);
    pieG.add(M(discGeo(1.15, 0.14), '#d99a45', 0, 0, 0), M(discGeo(0.98, 0.06), '#f2d58a', 0, 0, 0.08));
    for (const dir of [1, -1]) for (const d of [-0.52, 0, 0.52]) {
      const a = dir * Math.PI / 4, len = 2 * Math.sqrt(0.97 * 0.97 - d * d) - 0.02, m = M(rectGeo(len, 0.17, 0.03), PAL.coral, -Math.sin(a) * d, Math.cos(a) * d, 0.12 + (dir > 0 ? 0 : 0.035)); m.rotation.z = a; pieG.add(m);
    }
    for (const [x, y] of [[0.26, 0.26], [-0.26, 0.26], [0.26, -0.26], [-0.26, -0.26], [0.78, 0], [-0.78, 0], [0, 0.78], [0, -0.78]]) pieG.add(M(discGeo(0.07, 0.03), '#a8242d', x, y, 0.17));
    pieG.position.set(-2.1, 0.35, 0);

    const mug = facetMug(ab, { scale: 1.05 }); mug.position.set(2.2, 0.3, 0); mug.rotation.set(0.25, -0.6, 0); scene.add(mug);

    // the face (hero): peach disc, hair, ears, cheeks; features can swap between their normal and "swapped" places
    const face = new THREE.Group(); face.position.set(0, 0.1, 0); face.scale.setScalar(0.001); scene.add(face);
    face.add(M(discGeo(0.3, 0.04), PAL.peach, -1.38, 0, -0.05), M(discGeo(0.3, 0.04), PAL.peach, 1.38, 0, -0.05), M(discGeo(1.35, 0.1), PAL.peach, 0, 0, 0));
    face.add(M(polyGeo([[-1.3, 0.35], [-0.2, 1.62], [0.5, 0.95]], 0.04), PAL.brown, 0, 0.0, 0.07), M(polyGeo([[1.3, 0.35], [0.1, 1.5], [-0.5, 0.95]], 0.04), '#7a4f35', 0, 0, 0.075));
    face.add(M(discGeo(0.3, 0.03), PAL.coral, -0.85, -0.38, 0.08, { opacity: 0.8 }), M(discGeo(0.3, 0.03), PAL.coral, 0.85, -0.38, 0.08, { opacity: 0.8 }));
    const eye = () => { const g = new THREE.Group(); g.add(M(discGeo(0.25, 0.03), '#ffffff', 0, 0, 0), M(discGeo(0.12, 0.03), PAL.ink, 0.03, -0.01, 0.04)); return g; };
    const feats = [
      { g: eye(), a: [-0.5, 0.32, 0.1, 0, 1], b: [-0.12, -0.62, 0.1, 0.5, 1] },
      { g: eye(), a: [0.5, 0.32, 0.1, 0, 1], b: [0.8, 0.02, 0.1, -0.3, 1.45] },
      { g: M(polyGeo([[-0.15, -0.2], [0.15, -0.2], [0, 0.3]], 0.03), '#e8955a'), a: [0, -0.05, 0.1, 0, 1], b: [-0.85, 0.5, 0.1, 1.3, 1.2] },
      { g: M(halfGeo(0.38, 0.03), PAL.coral), a: [0, -0.6, 0.1, Math.PI, 1], b: [0.4, 0.78, 0.1, 0.9, 0.8] },
    ];
    feats.forEach((f) => { face.add(f.g); f.g.position.set(f.a[0], f.a[1], f.a[2]); });

    const cut = rig(cam, [{ p: [-0.2, -0.05, 9.2], t: [-0.2, -0.15, 0], fov: 28 }, { p: [0, -0.05, 9.4], t: [0, -0.15, 0], fov: 28 }, { p: [0, -0.05, 8.2], t: [0, -0.1, 0], fov: 28 }]);
    const sh = shell(ctx, ab.st, 'pie', { scrimStrength: 0.45 });
    return {
      update(s) {
        cut(s); ab.W.tick(s, cam); drift(s.t);
        const t = s.t, k0 = s.k(0, 0.2, 1.6, E.out3), out = clamp(s.exit * 1.2);
        pieG.rotation.y = Math.sin(t * 0.7) * 0.35; pieG.rotation.z = Math.sin(t * 0.5) * 0.05;
        const retreat = s.k(2, 0, 1.5, E.io3);
        pieG.scale.setScalar(lerp(0.4 + 0.6 * k0, 0.001, retreat) + 0.001); pieG.position.x = lerp(-2.1, -4.4, retreat); pieG.position.y = 0.35 + 0.08 * Math.sin(t * 1.6);
        const k1 = s.k(1, 0.3, 1.6, E.out3), q = s.k(2, 0, 1.5, E.io3);
        mug.scale.setScalar(Math.max(0.001, 1.05 * k1 * (1 - q))); mug.position.x = lerp(2.2, 4.4, q); mug.rotation.y = -0.6 + t * 0.5; mug.position.y = 0.3 + 0.08 * Math.sin(t * 1.3 + 1);
        const fk = s.k(2, 0.4, 2.2, E.out3); face.scale.setScalar(Math.max(0.001, 0.8 * fk)); face.rotation.z = Math.sin(t * 0.8) * 0.03;
        feats.forEach((f, i) => {
          const k = s.k(2, 3.2 + i * 0.7, 5.2 + i * 0.7, E.io3), w = Math.sin(k * Math.PI) * 0.35;
          f.g.position.set(lerp(f.a[0], f.b[0], k), lerp(f.a[1], f.b[1], k) + w * 0.3, f.a[2]); f.g.rotation.z = lerp(f.a[3], f.b[3], k) + w * 0.4; f.g.scale.setScalar(lerp(f.a[4], f.b[4], k));
        });
        sh.update(s);
      },
      render(rt, s) { ab.st.render(rt, s); },
    };
  },
};
