/* Posture illustrations: a jointed stick-figure driven by joint angles,
   with 2-bone inverse kinematics for hands/feet that reach a target.
   Angles are absolute degrees: 0 = up, 90 = forward (right), 180 = down, 270 = back (left).
   Side-view figures face right. "N" = near limb (darker), "F" = far limb (lighter).

   Pose spec:
     t      torso angle (hip → shoulder)        h     head angle (default t)
     arch   torso curve: + bulges to the chest (backbend), − rounds the back
     lN/lF  leg:  [thigh, shin, foot]  or  { to: [ref, dx, dy], bend: angle, ft: angle }
     aN/aF  arm:  [upper, forearm]      or  { to: [ref, dx, dy], bend: angle }
     front  true for front-view postures (both sides drawn the same tone)
   refs: hip, shoulder, mid, head, kneeN/F, ankleN/F, toeN/F, floor (x relative to hip, y = floor) */
window.AB = window.AB || {};

(function () {
  const LEN = { torso: 24, neck: 8.5, headR: 5.5, ua: 14, fa: 14, th: 21, sh: 20, ft: 6 };
  const rad = (a) => (a * Math.PI) / 180;
  const dir = (a) => [Math.sin(rad(a)), -Math.cos(rad(a))];
  const add = (p, a, l) => { const d = dir(a); return [p[0] + d[0] * l, p[1] + d[1] * l]; };

  function ik(base, target, l1, l2, hint) {
    const dx = target[0] - base[0], dy = target[1] - base[1];
    const d = Math.min(Math.max(Math.hypot(dx, dy), Math.abs(l1 - l2) + 0.01), l1 + l2 - 0.01);
    const ang = Math.atan2(dy, dx);
    const c = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d));
    const mid = [(base[0] + target[0]) / 2, (base[1] + target[1]) / 2];
    const h = dir(hint);
    const cands = [ang + c, ang - c].map((a) => [base[0] + Math.cos(a) * l1, base[1] + Math.sin(a) * l1]);
    const score = (j) => (j[0] - mid[0]) * h[0] + (j[1] - mid[1]) * h[1];
    const j = score(cands[0]) >= score(cands[1]) ? cands[0] : cands[1];
    const ea = Math.atan2(target[1] - j[1], target[0] - j[0]);
    return [j, [j[0] + Math.cos(ea) * l2, j[1] + Math.sin(ea) * l2]];
  }

  function solve(spec) {
    const P = { hip: [0, 0] };
    P.shoulder = add(P.hip, spec.t, LEN.torso);
    P.mid = [(P.hip[0] + P.shoulder[0]) / 2, (P.hip[1] + P.shoulder[1]) / 2];
    // shift mid toward the arch so binds land on the curved back
    if (spec.arch) { const n = dir(spec.t + 90); P.mid = [P.mid[0] + n[0] * spec.arch, P.mid[1] + n[1] * spec.arch]; }
    P.head = add(P.shoulder, spec.h ?? spec.t, LEN.neck);
    let floorY = -Infinity;
    const ref = (r) => {
      const [name, dx = 0, dy = 0] = r;
      if (name === 'floor') return [P.hip[0] + dx, floorY + dy];
      return [P[name][0] + dx, P[name][1] + dy];
    };
    for (const side of ['N', 'F']) {
      const l = spec['l' + side];
      if (Array.isArray(l)) {
        P['knee' + side] = add(P.hip, l[0], LEN.th);
        P['ankle' + side] = add(P['knee' + side], l[1], LEN.sh);
        P['toe' + side] = add(P['ankle' + side], l[2] ?? 90, LEN.ft);
      } else {
        const [k, a] = ik(P.hip, ref(l.to), LEN.th, LEN.sh, l.bend ?? 90);
        P['knee' + side] = k; P['ankle' + side] = a;
        P['toe' + side] = add(a, l.ft ?? 90, LEN.ft);
      }
    }
    floorY = Math.max(...['hip', 'shoulder', 'head', 'kneeN', 'kneeF', 'ankleN', 'ankleF', 'toeN', 'toeF'].map((k) => P[k][1]));
    for (const side of ['N', 'F']) {
      const a = spec['a' + side];
      if (Array.isArray(a)) {
        P['elbow' + side] = add(P.shoulder, a[0], LEN.ua);
        P['hand' + side] = add(P['elbow' + side], a[1], LEN.fa);
      } else {
        const [e, h] = ik(P.shoulder, ref(a.to), LEN.ua, LEN.fa, a.bend ?? 180);
        P['elbow' + side] = e; P['hand' + side] = h;
      }
    }
    return P;
  }

  const pts = (...ps) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const line = (cls, w, ...ps) => `<polyline class="${cls}" stroke-width="${w}" points="${pts(...ps)}"/>`;

  function drawFrame(spec, ox) {
    const P = solve(spec);
    const tr = (p) => [p[0] + ox, p[1]];
    const Q = {};
    for (const k in P) Q[k] = tr(P[k]);
    const far = spec.front ? 'fig-near' : 'fig-far';
    const n = dir(spec.t + 90);
    const m = [(Q.hip[0] + Q.shoulder[0]) / 2, (Q.hip[1] + Q.shoulder[1]) / 2];
    const ctrl = [m[0] + n[0] * (spec.arch || 0) * 1.6, m[1] + n[1] * (spec.arch || 0) * 1.6];
    // Abstract stick figure: thin, even strokes and a small floating head dot (no neck, no body mass).
    const svg =
      line(far, 2.2, Q.shoulder, Q.elbowF, Q.handF) +
      line(far, 2.2, Q.hip, Q.kneeF, Q.ankleF, Q.toeF) +
      `<path class="fig-near" stroke-width="2.6" d="M${pts(Q.hip)} Q${pts(ctrl)} ${pts(Q.shoulder)}"/>` +
      `<circle class="fig-head" cx="${Q.head[0].toFixed(1)}" cy="${Q.head[1].toFixed(1)}" r="3.4"/>` +
      line('fig-near', 2.6, Q.hip, Q.kneeN, Q.ankleN, Q.toeN) +
      line('fig-near', 2.6, Q.shoulder, Q.elbowN, Q.handN);
    const all = Object.values(Q);
    const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
    return { svg, minX: Math.min(...xs), maxX: Math.max(...xs), minY: Math.min(...ys), maxY: Math.max(...ys), floor: ys.length ? Math.max(...ys) : 0 };
  }

  // thumb: true draws only the most recognisable frame of a multi-frame sequence (the last one).
  AB.renderPose = function (id, { cls = '', thumb = false } = {}) {
    const def = AB.POSES[id];
    if (!def) return '';
    const frames = Array.isArray(def) ? (thumb ? [def[def.length - 1]] : def) : [def];
    // Lay frames side by side, each bottom-aligned on a shared floor.
    let x = 0;
    const out = [];
    for (const f of frames) {
      const probe = drawFrame(f, 0);
      const ox = x - probe.minX;
      const fr = drawFrame(f, ox);
      out.push({ ...fr, dy: -fr.floor });
      x = fr.maxX + 14;
    }
    const pad = 8;
    const minX = Math.min(...out.map((f) => f.minX)) - pad;
    const maxX = Math.max(...out.map((f) => f.maxX)) + pad;
    const minY = Math.min(...out.map((f) => f.minY + f.dy)) - pad;
    const maxY = 4;
    const w = Math.max(maxX - minX, 50), h = maxY - minY;
    const cx = (minX + maxX) / 2;
    const vb = `${(cx - w / 2).toFixed(1)} ${minY.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`;
    const body = out.map((f) => `<g transform="translate(0 ${f.dy.toFixed(1)})">${f.svg}</g>`).join('');
    return `<svg class="pose ${cls}" viewBox="${vb}" role="img" aria-label="Illustration of ${AB.byId[id] ? AB.byId[id].en : id}">
      <line class="fig-floor" x1="${(cx - w / 2 + 2).toFixed(1)}" x2="${(cx + w / 2 - 2).toFixed(1)}" y1="3" y2="3"/>${body}</svg>`;
  };
})();
