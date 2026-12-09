// S2 平面和立體 — a flat photo-card of the mug beside the real (faceted) mug. The camera swings round: the card is a sheet, the mug is a thing.
// b0 front view: they look alike · b1 camera swings to the side · b2 HERO the camera circles while four touch-points light up on the mug.
import * as THREE from 'three';
import { E, clamp, lerp } from '@engine/scene.js';
import { byId } from '../script.js';
import { shell } from './lib/shell.js';
import { PAL, abstractWorld, rectGeo, discGeo, ringGeo, viewGroup, facetMug, floaters } from './lib/abstract.js';

const S = byId('flat');
export const flat = {
  id: S.id, title: S.title, enterWith: S.enterWith, bed: S.bed, beats: S.beats, notes: S.notes,
  create(ctx) {
    const ab = abstractWorld(ctx, { ground: true }), { scene, cam, mat } = ab, drift = floaters(ab, Math.ceil(12 * 0.5), 11);
    ab.floor.position.y = -0.74;
    const mug = facetMug(ab, { scale: 1.1 }); mug.position.set(1.4, 0, 0); mug.rotation.y = 0.0; scene.add(mug);

    // the photo: a cream card with a navy mat and the mug's front view painted on it — one sheet, no back
    const photo = new THREE.Group(); photo.position.set(-1.5, 0.3, 0); scene.add(photo);
    const card = new THREE.Mesh(rectGeo(1.9, 2.2, 0.03), mat('#f3e9cf', { solid: false })); photo.add(card);
    const matte = new THREE.Mesh(rectGeo(1.6, 1.9, 0.03), mat(PAL.navy, { solid: true })); matte.position.z = 0.02; photo.add(matte);
    const pic = viewGroup(ab, 'front', { scale: 0.95 }); pic.position.set(-0.12, -0.05, 0.05); photo.add(pic);
    const stand = new THREE.Mesh(rectGeo(0.14, 1.5, 0.05), mat('#b98a3e', { solid: true })); stand.position.set(0, -0.15, -0.12); stand.rotation.x = -0.18; photo.add(stand);

    // four touch-points (billboards, drawn on top): rim, side, handle, base
    const pts = [[0, 0.78, 0, PAL.yellow], [-0.62, 0.05, 0, PAL.coral], [0.99, 0.1, 0, PAL.blue], [0, -0.7, 0, PAL.green]];
    const marks = pts.map(([x, y, z, c]) => {
      const g = new THREE.Group(); const m1 = new THREE.Mesh(discGeo(0.13, 0.01), mat(c, { solid: true })), m2 = new THREE.Mesh(ringGeo(0.26, 0.2, 0.01), mat(c, { solid: true }));
      [m1, m2].forEach((m) => { m.material.depthTest = false; m.renderOrder = 20; g.add(m); }); g.position.set(1.4 + x * 1.1, y * 1.1, z); scene.add(g); return { g, m2 };
    });
    const R = 9.6, tgt = new THREE.Vector3(0, 0.15, 0);
    const sh = shell(ctx, ab.st, 'flat', { scrimStrength: 0.45 });
    return {
      update(s) {
        const k1 = s.k(1, 0.4, 4.2, E.io3), k2 = s.k(2, 0, 10.5, E.io2);
        const phi = 0.03 + k1 * 1.3 + k2 * (Math.PI * 1.45);
        cam.position.set(tgt.x + R * Math.sin(phi), 0.9 + 0.5 * k2, tgt.z + R * Math.cos(phi)); cam.lookAt(tgt); cam.fov = 28; cam.updateProjectionMatrix();
        ab.W.tick(s, cam); drift(s.t);
        mug.rotation.y = Math.sin(s.t * 0.4) * 0.04;
        marks.forEach((o, i) => { const k = s.k(2, 1.2 + i * 2.1, 2.0 + i * 2.1, E.out3), pulse = 1 + 0.18 * Math.sin(s.t * 4 + i); o.g.scale.setScalar(Math.max(0.001, k * pulse)); o.g.quaternion.copy(cam.quaternion); });
        sh.update(s);
      },
      render(rt, s) { ab.st.render(rt, s); },
    };
  },
};
