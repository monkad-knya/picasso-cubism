// 終章 — the end card, a sibling of the title card, in the same abstract-collage look: film title and subtitle on the left,
// the five lesson titles as one numbered map on the right, then the next-lesson preview.
// b0 title + map rise · b1 HERO the closing line and the preview of the next lesson.
import * as THREE from 'three';
import { E, clamp, lerp } from '@engine/scene.js';
import { byId, SCRIPT } from '../script.js';
import { shell } from './lib/shell.js';
import { PAL, abstractWorld, viewGroup, floaters } from './lib/abstract.js';

const S = byId('finale');
const GOLD = '#f2c75c', PAPERC = '#f6ecd2', DIM = '#a9c3c6';

export const finale = {
  id: S.id, title: S.title, enterWith: S.enterWith, bed: S.bed, beats: S.beats, notes: S.notes,
  create(ctx) {
    const ab = abstractWorld(ctx, { fov: 28 }), { scene, cam } = ab, drift = floaters(ab, Math.ceil(22 * 0.5), 17);
    const ov = ab.st.ov, T = (str, o) => ov.add(ctx.text(str, { shadow: 0, valign: 'middle', order: 5, ...o }));
    // decoration: the three views of the mug, side by side at the lower left
    const decos = ['front', 'side', 'top'].map((k, i) => { const g = viewGroup(ab, k, { scale: 0.62 }); g.position.set(1.1 + i * 1.55, -1.45, 0); scene.add(g); return g; });
    const X = 150;
    const kick = T('終章　·　第 1 節', { x: X + 86, y: 230, size: 20, weight: 300, color: GOLD, tracking: 0.5 });
    const kickRule = ov.add(new ctx.Panel({ x: X, y: 230, w: 64, h: 1, color: GOLD, order: 5 }));
    const title = T('認識畢卡索', { x: X - 4, y: 330, size: 104, weight: 900, font: 'serif', color: PAPERC, tracking: 0.05 });
    const title2 = T('與立體派', { x: X - 4, y: 450, size: 104, weight: 900, font: 'serif', color: PAPERC, tracking: 0.05 });
    const sub = T('從一個馬克杯開始的藝術探險', { x: X, y: 548, size: 30, weight: 500, font: 'serif', color: '#bfe0e6', tracking: 0.16 });
    const LX = 1090, L0 = 270, LG = 82;
    const lessons = SCRIPT.filter((q) => q.slide).map((q, i) => ({
      no: T(String(i + 1).padStart(2, '0'), { x: LX, y: L0 + i * LG, size: 22, weight: 500, font: 'mono', color: GOLD, tracking: 0.08 }),
      t: T(q.slide.title, { x: LX + 66, y: L0 + i * LG, size: 36, weight: 600, font: 'serif', color: PAPERC, tracking: 0.04 }),
      dot: ov.add(new ctx.Panel({ x: LX - 26, y: L0 + i * LG - 2, w: 6, h: 6, r: 3, color: GOLD, order: 5 })),
    }));
    const n = lessons.length, spine = ov.add(new ctx.Panel({ x: LX - 24, y: L0, w: 1, h: LG * (n - 1), color: GOLD, order: 4 }));
    const rule = ov.add(new ctx.Panel({ x: X, y: 690, w: 560, h: 1, color: GOLD, order: 5 }));
    const close = T('換個角度，世界就有新的樣子。', { x: X, y: 770, size: 40, weight: 700, font: 'serif', color: '#ffe3a0', tracking: 0.06 });
    const next = T('下一節：替同學畫一張立體派肖像', { x: X, y: 850, size: 26, weight: 500, font: 'serif', color: DIM, tracking: 0.14 });
    const sh = shell(ctx, ab.st, 'finale', { scrimStrength: 0 });
    return {
      update(s) {
        cam.position.set(0, 0, 10); cam.lookAt(0, 0, 0); ab.W.tick(s, cam); drift(s.t); sh.update(s);
        const out = 1 - clamp(s.exit * 1.6), a = s.k(0, 0, 1.4, E.out3);
        decos.forEach((g, i) => { const k = s.k(0, 0.3 + i * 0.4, 1.6 + i * 0.4, E.out3) * out; g.scale.setScalar(Math.max(0.001, 0.62 * k)); g.rotation.z = Math.sin(s.t * 0.6 + i) * 0.04; });
        const f1 = (txt, a0, z0, style = 'fade') => txt.show(s.k(0, a0, z0, E.lin) * out, { style, by: style === 'blur' ? 'glyph' : 'line', stagger: style === 'blur' ? 0.5 : 0 });
        f1(kick, 0.2, 1.0); kickRule.alpha(s.k(0, 0.2, 1.0, E.lin) * out);
        title.show(s.k(0, 0.4, 2.0, E.lin) * out, { style: 'blur', by: 'glyph', stagger: 0.55 }); title2.show(s.k(0, 0.9, 2.5, E.lin) * out, { style: 'blur', by: 'glyph', stagger: 0.55 });
        f1(sub, 1.8, 2.8);
        spine.alpha(0.28 * s.k(0, 1.0, 2.6, E.io2) * out); spine.set(LX - 24, L0, 1, LG * (n - 1) * s.k(0, 1.0, 2.6, E.io2));
        lessons.forEach((q, i) => { const a0 = 1.2 + i * 0.32, k = s.k(0, a0, a0 + 0.7, E.lin) * out; q.no.show(k, { style: 'fade', by: 'line', stagger: 0 }); q.t.show(k, { style: 'rise', by: 'line', stagger: 0 }); q.dot.alpha(k); });
        const r = s.k(1, 0.3, 1.5, E.io3); rule.set(X, 690, 560 * r, 1); rule.alpha(0.7 * out * (r > 0 ? 1 : 0));
        close.show(s.k(1, 0.8, 2.4, E.lin) * out, { style: 'blur', by: 'glyph', stagger: 0.5 }); next.show(s.k(1, 2.2, 3.4, E.lin) * out, { style: 'fade', by: 'line', stagger: 0 });
      },
      render(rt, s) { ab.st.render(rt, s); },
    };
  },
};
