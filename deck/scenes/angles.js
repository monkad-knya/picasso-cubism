// S3 換個角度看杯子 — the camera walks round a faceted mug; each stop leaves a flat "sketch" of that view on the right.
// b0 camera settles at the front · b1 HERO front → side → top, three sketches appear · b2 the three sketches side by side.
import * as THREE from 'three';
import { E, clamp, lerp } from '@engine/scene.js';
import { byId } from '../script.js';
import { shell } from './lib/shell.js';
import { PAL, abstractWorld, viewGroup, facetMug, floaters } from './lib/abstract.js';

const S = byId('angles');
export const angles = {
  id: S.id, title: S.title, enterWith: S.enterWith, bed: S.bed, beats: S.beats, notes: S.notes,
  create(ctx) {
    const ab = abstractWorld(ctx, { fov: 28 }), { scene, cam } = ab, drift = floaters(ab, Math.ceil(14 * 0.5), 5);
    const mug = facetMug(ab, { scale: 1.25 }); scene.add(mug);
    const base = new THREE.Mesh(new THREE.CircleGeometry(1.5, 40), ab.mat(PAL.navy, { opacity: 0.35, solid: true })); base.rotation.x = -Math.PI / 2; base.position.y = -0.84; scene.add(base);
    // sketches live in camera space (children of the camera) so they stay put while the camera moves
    const kinds = ['front', 'side', 'top'], sk = kinds.map((k, i) => {
      const g = viewGroup(ab, k, { scale: 1.0 }); g.position.set(-0.05 + i * 1.6, -0.1, -10); cam.add(g);
      const frame = new THREE.Mesh(new THREE.RingGeometry(0.9, 0.94, 4, 1, Math.PI / 4), ab.mat(PAL.yellow, { solid: true })); frame.scale.set(0.95, 1.1, 1); frame.position.z = -0.02; g.add(frame);
      return { g, frame };
    });
    const tgt = new THREE.Vector3(0, 0, 0), R = 9.5;
    const sh = shell(ctx, ab.st, 'angles', { scrimStrength: 0.45 });
    return {
      update(s) {
        // az: 0 = front (camera on +z, handle to the right) · π/2 = camera on +x (handle toward us) · el: elevation, ~π/2 = from above
        const kA = s.k(0, 0.2, 5.0, E.io3), kS = s.k(1, 3.4, 5.6, E.io3), kT = s.k(1, 7.6, 10.0, E.io3), kEnd = s.k(2, 0, 5.5, E.io2);
        const az = lerp(0.9, 0, kA) + kS * Math.PI / 2 - kEnd * 0.15, el = 0.16 + kT * 1.32 - kT * kS * 0 - kEnd * 0.2;
        const cx = R * Math.cos(el) * Math.sin(az), cy = R * Math.sin(el), cz = R * Math.cos(el) * Math.cos(az);
        cam.position.set(cx, cy, cz); cam.up.set(0, 1, 0); cam.lookAt(tgt);
        // shift the whole view sideways so the mug sits on the left of the frame (parallel move keeps the angle)
        const right = new THREE.Vector3().setFromMatrixColumn(cam.matrix, 0); cam.position.addScaledVector(right, 2.35); tgt.set(0, 0, 0);
        const look = new THREE.Vector3().addVectors(tgt, right.clone().multiplyScalar(2.35)); cam.lookAt(look); cam.updateMatrixWorld();
        ab.W.tick(s, cam); drift(s.t);
        mug.rotation.y = kEnd * Math.PI * 0.6 + Math.sin(s.t * 0.5) * 0.02;
        const show = [s.k(1, 1.0, 2.2, E.out3), s.k(1, 5.6, 6.8, E.out3), s.k(1, 9.8, 11.0, E.out3)];
        sk.forEach((o, i) => { const k = show[i] * (1 - 0.0), pulse = 1 + 0.05 * Math.sin(s.t * 3 + i) * (s.n === 1 ? 1 : 0); o.g.scale.setScalar(Math.max(0.001, k * pulse)); o.g.rotation.z = (1 - k) * 0.5; o.frame.visible = k > 0.01; });
        sh.update(s);
      },
      render(rt, s) { ab.st.render(rt, s); },
    };
  },
};
