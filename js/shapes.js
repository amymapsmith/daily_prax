/* Body diagram: Adriana Danaila's outline from img/body_outline.svg (back figure on the left, front on
   the right), with one or two soft, organic filled shapes per region placed inside it. No outlines.
   Region shapes are written in the outline's own units, as dx from the body's centre line and y from the
   top of the SVG, then mapped into each figure's viewBox (0 0 200 380, body centred on x = 100).
   The heart uses the Iconoir "heart" icon (iconoir.com, MIT licence), filled. */
window.AB = window.AB || {};

(function () {
  const S = 4; // outline units → viewBox units
  const OY = -27.4; // so the top of the head sits at y ≈ 8
  const X = (dx) => 100 + dx * S;
  const Y = (y) => y * S + OY;
  const f = (n) => +n.toFixed(2);
  const K = 0.8; // overlays are drawn at 80% so they sit inside the outline with a margin

  // Deterministic wobble so shapes look hand-made but never change between renders.
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 - 0.5; };

  // Smooth closed curve through points (Catmull-Rom → cubic Bézier).
  function smoothClosed(pts) {
    const n = pts.length;
    let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${f(c1[0])},${f(c1[1])} ${f(c2[0])},${f(c2[1])} ${f(p2[0])},${f(p2[1])}`;
    }
    return d + 'Z';
  }

  /* Organic blob centred at (dx, y) in outline units.
     taper: narrows the ends of the long axis (muscle bellies); belly: moves the widest point toward +y (+) or -y (-);
     dent: pushes in the side facing +x (bean shapes: kidneys, stomach); wob: irregularity. mirror flips left/right. */
  function blob(dx, y, rx, ry, rot = 0, { taper = 0, belly = 0, dent = 0, wob = 0.05, n = 12 } = {}, mirror = 1) {
    const pts = [];
    const a = (rot * Math.PI) / 180;
    rx *= K; ry *= K;
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2;
      const c = Math.cos(t), sn = Math.sin(t);
      let lx = rx * c * (1 - taper * Math.abs(sn) ** 2.2) * (1 + belly * sn);
      let ly = ry * sn;
      if (dent && c > 0) lx *= 1 - dent * c ** 3;
      const w = 1 + rnd() * 2 * wob;
      lx *= w; ly *= 1 + rnd() * wob;
      lx *= mirror;
      const ax = lx * Math.cos(a) - ly * Math.sin(a);
      const ay = lx * Math.sin(a) + ly * Math.cos(a);
      pts.push([X(dx + ax), Y(y + ay)]);
    }
    return { t: 'path', d: smoothClosed(pts) };
  }
  // A left/right pair: the right side is the mirror image of the left.
  const pair = (dx, y, rx, ry, rot = 0, o = {}) => [blob(dx, y, rx, ry, rot, o, 1), blob(-dx, y, rx, ry, -rot, o, -1)];

  // A filled band along a smooth open curve (for nerves, the spine and the diaphragm). width(t) for t in 0..1.
  function ribbon(ctrl, width) {
    const sample = [];
    const m = ctrl.length;
    for (let i = 0; i < m - 1; i++) {
      const p0 = ctrl[Math.max(0, i - 1)], p1 = ctrl[i], p2 = ctrl[i + 1], p3 = ctrl[Math.min(m - 1, i + 2)];
      for (let k = 0; k < 8; k++) {
        const t = k / 8, t2 = t * t, t3 = t2 * t;
        const q = (j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3);
        sample.push([q(0), q(1)]);
      }
    }
    sample.push(ctrl[m - 1]);
    const left = [], right = [];
    sample.forEach((p, i) => {
      const a = sample[Math.max(0, i - 1)], b = sample[Math.min(sample.length - 1, i + 1)];
      const tx = b[0] - a[0], ty = b[1] - a[1], len = Math.hypot(tx, ty) || 1;
      const w = (width(i / (sample.length - 1)) * K) / 2;
      left.push([X(p[0] - (ty / len) * w), Y(p[1] + (tx / len) * w)]);
      right.push([X(p[0] + (ty / len) * w), Y(p[1] - (tx / len) * w)]);
    });
    const pts = [...left, ...right.reverse()];
    return { t: 'path', d: `M${pts.map((p) => `${f(p[0])},${f(p[1])}`).join(' L')}Z` };
  }
  // Closed smooth shape through given [dx, y] points.
  const shape = (pts) => ({ t: 'path', d: smoothClosed(pts.map(([dx, y]) => [X(dx), Y(y)])) });

  // Iconoir "heart" (regular, v7.11.0), filled. Icon box is 24×24 with the heart spanning x 2–22, y 3–21.
  const HEART_D = 'M22 8.86222C22 10.4087 21.4062 11.8941 20.3458 12.9929C17.9049 15.523 15.5374 18.1613 13.0053 20.5997C12.4249 21.1505 11.5042 21.1304 10.9488 20.5547L3.65376 12.9929C1.44875 10.7072 1.44875 7.01723 3.65376 4.73157C5.88044 2.42345 9.50794 2.42345 11.7346 4.73157L11.9998 5.00642L12.2648 4.73173C13.3324 3.6245 14.7864 3 16.3053 3C17.8242 3 19.2781 3.62444 20.3458 4.73157C21.4063 5.83045 22 7.31577 22 8.86222Z';
  const heart = (dx, y, size) => {
    const k = (size * S) / 20;
    return { t: 'path', d: HEART_D, tr: `translate(${f(X(dx) - 12 * k)} ${f(Y(y) - 12 * k)}) scale(${f(k)}) rotate(-8 12 12)` };
  };

  // The outline itself, with the transform that puts each figure's centre line on x = 100.
  AB.OUTLINE = {
    front: { d: 'M81.2,54.45c-.3-.4-.4-1.2-.9-1.5-.6-.3-1.1-.6-1.6-1-.6-.6-.7-1.8-.9-2.6-.6-2.4-.5-4.8-.7-7.2-.1-1.3-.7-2.5-1.1-3.7-.4-1-.4-9-.4-10.2-.1-1.1,0-2.5-.7-3.3-.6-.7-1.4-.9-2.2-1.1-1-.3-5.4-1.7-5.2-3,.1-.3.7-2.4,1-2.5.5-.1.6-1.8.7-2.2h0c.2-.6.3-1.3.3-2,0-2.9-2.1-5.3-4.6-5.3h-.5c-2.5,0-4.6,2.4-4.6,5.3,0,.7.1,1.4.3,2h0c.1.4.2,2.1.7,2.2.3.1,1,2.1,1,2.5.2,1.3-4.1,2.6-5.2,3-.8.2-1.6.5-2.2,1.1-.7.8-.7,2.3-.7,3.3-.1,1.1-.1,9.1-.4,10.2-.4,1.2-1,2.4-1.1,3.7-.3,2.4-.1,4.8-.7,7.2-.2.8-.2,2-.9,2.6-.5.4-1.1.7-1.6,1s-.6,1-.9,1.5c-.2.3-1.4,1.6-.5,1.6,1.1,0,1.1-1.6,1.9-1.7-.1,1.4-.6,2.6-.7,3.9,0,.2.1,1.2.6.7.2-.2.6-2.4.7-2.4-.1.6-.3,2.1-.4,2.7,0,.3.5.6.7.3.2-.4.7-2.7.9-2.9-.1.7-.1,1.4-.2,2.1-.1.3-.1.5,0,.8.2.2.6.2.7-.1.1-.6.3-1.3.4-1.9,0-.2.1-1.7.4-.7.1.4,0,1.3.3,1.6.6.6.6-1,.6-1.2-.2-1.5.4-2.7.5-4.2s.6-2.9,1-4.3c.4-1.7,1-3.3,1.5-4.9.5-1.5.7-2.9.6-4.4,0-.7.2-1.5.3-2.2.1-.8,0-2,.4-2.8.6,2.9.3,9.5.3,10.1,0,.8-.1,1.5-.3,2.2-.2,1.5-.6,3-.8,4.5-.1,1.3-.5,2.6-.5,3.9-.1,1.6.2,3.3.1,4.9,0,.9.6,8.7.8,9.1.2.4-.6,5.9-.6,6.2-.3,1.1-.3,2.4-.3,3.5,0,3.1,1.1,5.8,1.7,9.1.1.4.1,1,.2,1.7.1,1.9-.2,3.6-1.5,5.2-1.6,2-1.5,2.2.7,3.4.2.1.6.3.9.3s.5-.1.8-.3c1.3-1.8,2.3-3.6,2.2-6.1,0-1.1-.1-2.4,0-3.4.3-2.9.5-5.9.6-6.1.2-.7.6-4.6.4-5.9-.7-1-.2-2,0-3.1.2-1,1.2-10.4,1.3-11.2.2-1.4.5-2.9.5-4.3,0-.5-.3-1.4.2-1.5.5.1.2,1,.2,1.5,0,1.4.3,2.9.5,4.3.1.7,1.1,10.2,1.3,11.2.3,1.1.7,2.2.6,3.3-.2,1.3.2,5.2.4,5.9.1.2.3,3.2.6,6.1.1,1,0,2.3,0,3.4-.1,2.4.9,4.3,2.2,6.1.3.2.5.3.8.3s.6-.3.9-.3c2.1-1.2,2.2-1.4.7-3.4-1.3-1.6-1.5-3.3-1.5-5.2,0-.6.1-1.2.2-1.7.6-3.3,1.8-6,1.7-9.1,0-1.2,0-2.5-.3-3.5-.1-.3-.9-5.8-.6-6.2.2-.3.8-8.2.8-9.1,0-1.6.2-3.3.1-4.9,0-1.3-.4-2.6-.5-3.9-.2-1.5-.6-3-.8-4.5-.1-.8-.3-1.4-.3-2.2,0-.6-.3-7.2.3-10.1.3.7.2,2,.4,2.8.1.7.3,1.5.3,2.2-.1,1.5.1,2.9.6,4.4.6,1.6,1.1,3.2,1.5,4.9.4,1.4,1,2.9,1,4.3.1,1.5.7,2.7.5,4.2,0,.2,0,1.8.6,1.2.3-.3.2-1.2.3-1.6.3-1,.3.4.3.7.1.6.2,1.3.4,1.9.1.3.5.4.7.1.1-.3.1-.5,0-.8-.1-.7-.1-1.4-.2-2.1.2.2.7,2.5.9,2.9.2.4.7.1.7-.3-.1-.6-.3-2.1-.4-2.7.1,0,.5,2.2.7,2.4.4.5.6-.5.6-.7-.1-1.3-.6-2.6-.7-3.9.8.1.8,1.6,1.9,1.7C82.6,56.05,81.4,54.75,81.2,54.45Z', transform: `matrix(${S} 0 0 ${S} ${100 - 64.6 * S} ${OY})` },
    back: { d: 'M42.5,54.45c-.3-.4-.4-1.2-.9-1.5-.6-.3-1.1-.6-1.6-1-.6-.6-.7-1.8-.9-2.6-.6-2.4-.5-4.8-.7-7.2-.1-1.3-.7-2.5-1.1-3.7-.4-1-.4-9-.4-10.2-.1-1.1,0-2.5-.7-3.3-.6-.7-1.4-.9-2.2-1.1-1-.3-5.4-1.7-5.2-3,.1-.3.7-2.4,1-2.5.5-.1.6-1.8.7-2.2h0c.2-.6.3-1.3.3-2,0-2.9-2.1-5.3-4.6-5.3h-.5c-2.5,0-4.6,2.4-4.6,5.3,0,.7.1,1.4.3,2h0c.1.4.2,2.1.7,2.2.3.1,1,2.1,1,2.5.2,1.3-4.1,2.6-5.2,3-.8.2-1.6.5-2.2,1.1-.7.8-.7,2.3-.7,3.3-.1,1.1-.1,9.1-.4,10.2-.4,1.2-1,2.4-1.1,3.7-.3,2.4-.1,4.8-.7,7.2-.2.8-.2,2-.9,2.6-.5.4-1.1.7-1.6,1s-.6,1-.9,1.5c-.2.3-1.4,1.6-.5,1.6,1.1,0,1.1-1.6,1.9-1.7-.1,1.4-.6,2.6-.7,3.9,0,.2.1,1.2.6.7.2-.2.6-2.4.7-2.4-.1.6-.3,2.1-.4,2.7,0,.3.5.6.7.3.2-.4.7-2.7.9-2.9-.1.7-.1,1.4-.2,2.1-.1.3-.1.5,0,.8.2.2.6.2.7-.1.1-.6.3-1.3.4-1.9,0-.2.1-1.7.4-.7.1.4,0,1.3.3,1.6.6.6.6-1,.6-1.2-.2-1.5.4-2.7.5-4.2s.6-2.9,1-4.3c.4-1.7,1-3.3,1.5-4.9.5-1.5.7-2.9.6-4.4,0-.7.2-1.5.3-2.2.1-.8,0-2,.4-2.8.6,2.9.3,9.5.3,10.1,0,.8-.1,1.5-.3,2.2-.2,1.5-.6,3-.8,4.5-.1,1.3-.4,2.6-.5,3.9-.1,1.6.2,3.3.1,4.9,0,.9.6,8.7.8,9.1s-.6,5.9-.6,6.2c-.8,1.2-.8,2.5-.8,3.7,0,3.1,1.1,5.8,1.8,9.1.2,1.2.6,4-1,4.4-.5.1-1,1-.4,1.4q.45.3.9.6c.3.2.3.6.6.8,1.2.9,2.9.5,2.8-1.1,0-.6.9-11.1,1-11.5.2-.7.6-4.6.4-5.9-.2-1.2.3-2.2.6-3.3.2-1,1.2-10.4,1.3-11.2.2-1.4.5-2.9.5-4.3,0-.5-.3-1.4.2-1.5.5.1.2,1,.2,1.5,0,1.4.3,2.9.5,4.3.1.7,1.1,10.2,1.3,11.2.3,1.1.7,2.2.6,3.3-.2,1.3.2,5.2.4,5.9.1.4,1,10.9,1,11.5-.1,1.6,1.6,2,2.8,1.1.3-.2.3-.6.6-.8q.45-.3.9-.6c.5-.4.1-1.3-.4-1.4-1.5-.4-1.2-3.2-1-4.4.6-3.3,1.8-6,1.8-9.1,0-1.2,0-2.5-.3-3.5-.1-.3-.9-5.8-.6-6.2.2-.3.8-8.2.8-9.1,0-1.6.2-3.3.1-4.9,0-1.3-.4-2.6-.5-3.9-.2-1.5-.6-3-.8-4.5-.1-.8-.3-1.4-.3-2.2,0-.6-.3-7.2.3-10.1.3.7.2,2,.4,2.8.1.7.3,1.5.3,2.2-.1,1.5.1,2.9.6,4.4.6,1.6,1.1,3.2,1.5,4.9.4,1.4,1,2.9,1,4.3.1,1.5.7,2.7.5,4.2,0,.2,0,1.8.6,1.2.3-.3.2-1.2.3-1.6.3-1,.3.4.4.7.1.6.2,1.3.4,1.9.1.3.5.4.7.1.1-.3.1-.5,0-.8-.1-.7-.1-1.4-.2-2.1.2.2.7,2.5.9,2.9s.7.1.7-.3c-.1-.6-.3-2.1-.4-2.7.1,0,.5,2.2.7,2.4.4.5.6-.5.6-.7-.1-1.3-.6-2.6-.7-3.9.8.1.8,1.6,1.9,1.7C43.9,56.05,42.7,54.75,42.5,54.45Z', transform: `matrix(${S} 0 0 ${S} ${100 - 26 * S} ${OY})` },
  };

  const lowerLegsF = pair(-5.1, 79, 2.3, 6.4, 0, { taper: 0.35, belly: -0.15 });
  const lowerLegsB = pair(-5.6, 80, 2.4, 6.4, 0, { taper: 0.35, belly: -0.2 });

  AB.SHAPES = {
    // ---- Muscles & joints ----
    neck: { front: [blob(0, 22.9, 2.3, 1.8, 0, { taper: 0.1 })], back: [blob(0, 22.9, 2.4, 1.9, 0, { taper: 0.1 })] },
    shoulders: { front: pair(-8.6, 27.8, 2.6, 2.6, -20, { taper: 0.25, belly: 0.2 }), back: pair(-8.6, 27.8, 2.6, 2.6, -20, { taper: 0.25, belly: 0.2 }) },
    chest: { front: pair(-3.4, 30, 3.2, 2.3, 8, { belly: 0.15, wob: 0.06 }) },
    upperBack: { back: [shape([[0, 24.4], [3.6, 25.6], [6.6, 27.6], [5.6, 31], [4.2, 35.4], [1.8, 38.4], [0, 39.4], [-1.8, 38.4], [-4.2, 35.4], [-5.6, 31], [-6.6, 27.6], [-3.6, 25.6]])] },
    arms: { front: pair(-9.6, 37.5, 1.75, 4.4, 6, { taper: 0.4, belly: -0.2 }), back: pair(-9.6, 37.5, 1.75, 4.4, 6, { taper: 0.4, belly: -0.2 }) },
    wrists: {
      front: [...pair(-11.3, 47.3, 1.35, 4.4, 8, { taper: 0.45, belly: -0.25 }), ...pair(-13.1, 55.2, 1.35, 1.45, 10, { wob: 0.05 })],
      back: [...pair(-11.3, 47.3, 1.35, 4.4, 8, { taper: 0.45, belly: -0.25 }), ...pair(-13.1, 55.2, 1.35, 1.45, 10, { wob: 0.05 })],
    },
    core: { front: [blob(0, 40, 2.6, 7.6, 0, { taper: 0.25, belly: 0.05, wob: 0.03, n: 16 })] },
    obliques: { front: pair(-5.1, 41.5, 1.5, 4.6, -6, { taper: 0.45, belly: 0.2 }) },
    lats: { back: pair(-4.4, 35.5, 2.3, 5.2, -14, { taper: 0.5, belly: -0.3 }) },
    lowerBack: { back: [blob(0, 45, 2.3, 5.6, 0, { taper: 0.3, belly: 0.15 })] },
    hipFlexors: { front: pair(-3.7, 52.4, 1.6, 3, -25, { taper: 0.45 }) },
    glutes: { back: pair(-3.6, 54, 3.6, 3.3, 8, { belly: 0.15, wob: 0.06 }) },
    outerHips: { back: pair(-6.8, 58.5, 1.1, 4.4, 3, { taper: 0.4 }) },
    adductors: { front: pair(-2.1, 60.5, 1.1, 4, -4, { taper: 0.45, belly: -0.3 }) },
    quads: { front: pair(-4.3, 62.6, 2.8, 6.2, 3, { taper: 0.4, belly: 0.1 }) },
    hamstrings: { back: pair(-4.3, 63.6, 2.6, 5.8, -3, { taper: 0.4, belly: -0.1 }) },
    knees: { front: pair(-4.6, 70.8, 2, 2.2, 0, { wob: 0.07 }) },
    lowerLegs: { front: lowerLegsF, back: lowerLegsB },
    feet: { front: pair(-6.2, 96, 2, 1.7, 0, { taper: 0.2, belly: 0.2 }), back: pair(-6.1, 93.4, 1.9, 1.2, 0, { taper: 0.15 }) },

    // ---- Organs ----
    thyroid: { front: [blob(0, 23.4, 1.7, 0.9, 0, { wob: 0.05, n: 10 })] },
    lungs: { front: pair(-3.7, 31.6, 2.9, 4.8, 4, { belly: 0.2, dent: 0.3, wob: 0.04, n: 14 }) },
    heart: { front: [heart(1.1, 32.6, 4)] },
    diaphragm: { front: [ribbon([[-5.4, 37.6], [-2.7, 35.6], [0, 35], [2.7, 35.6], [5.4, 37.6]], (t) => 0.25 + 0.75 * Math.sin(Math.PI * t))] },
    liver: { front: [blob(-2.4, 39.4, 3.4, 1.9, -10, { belly: -0.25, taper: 0.2, wob: 0.04 })] },
    stomach: { front: [blob(3, 40.2, 2.3, 1.8, 20, { dent: 0.35, wob: 0.04 }, -1)] },
    kidneys: { back: pair(-2.6, 44, 1.3, 2.1, 6, { dent: 0.4, wob: 0.03 }) },
    intestines: { front: [blob(0, 46.6, 4.2, 3.1, 0, { wob: 0.1, n: 16 })] },
    pelvis: { front: [blob(0, 52.4, 3.1, 1.8, 0, { belly: 0.25, wob: 0.05 })] },

    // ---- Nervous system ----
    brain: { front: [blob(0, 13.6, 3.9, 3.4, 0, { wob: 0.05, n: 14 })], back: [blob(0, 13.6, 3.9, 3.4, 0, { wob: 0.05, n: 14 })] },
    vagus: { front: [ribbon([[0, 20], [-0.6, 25], [-1.2, 31], [-1.2, 38], [-0.4, 44], [0, 50]], (t) => 0.75 - 0.45 * t)] },
    spine: { back: [ribbon([[0, 21], [0.15, 30], [-0.1, 40], [0.1, 48], [0, 55]], (t) => 1.25 - 0.45 * t)] },
  };
})();
