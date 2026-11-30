/* Vinyasa Krama prescriptions, plus two pieces shared with the Ashtanga builder:
   - preparation and counterposes around demanding postures (Ramaswami's subroutines each carry their
     own counterposes; Krishnamacharya prepared shoulderstand and backbends with supine and prone work)
   - a closing pranayama block (Ramaswami's "winding down": Kapalabhati, then slow pranayama, then the locks)
   Timing: each movement is one slow breath of about 5 s in or 5 s out (Ramaswami, June 2012 newsletter). */
window.AB = window.AB || {};

(function () {
  const T = { breath: 10, setup: 5 };
  AB.VK_TIMING = T;
  AB.vkSeconds = (p, breaths, reps) => {
    if (p.fixed) return p.fixed;
    const r = reps ?? p.reps ?? 2;
    const b = breaths ?? Math.min(p.b, 6);
    return p.k * p.s * (r * T.breath + b * T.breath + T.setup);
  };

  /* ---- Preparation and counterposes ---- */
  const LEG_BEHIND_HEAD = ['eka-pada-sirsasana', 'dwi-pada-sirsasana', 'yoganidrasana', 'skandasana', 'bhairavasana', 'durvasasana', 'chakorasana', 'kasyapasana', 'buddhasana', 'kapilasana', 'omkarasana', 'viranchyasana'];
  const SHOULDERSTAND = ['salamba-sarvangasana', 'halasana', 'karnapidasana', 'urdhva-padmasana', 'pindasana'];
  const TAN = ['paschimottanasana', 'upavistha-konasana', 'kurmasana', 'janu-sirsasana', 'vk-mahamudra', 'ubhaya-padangusthasana', 'urdhva-mukha-paschimottanasana', 'sama-konasana'];
  AB.CHAINS = [
    { id: 'backbend', label: 'deep backbend',
      test: (p) => p.tags.includes('deepBackbend') || ['dhanurasana', 'parsva-dhanurasana'].includes(p.id),
      prep: ['vk-bhujangasana', 'shalabhasana', 'vk-dvipada-pitham'], counter: ['vk-apanasana'] },
    { id: 'shoulderstand', label: 'shoulderstand family', test: (p) => SHOULDERSTAND.includes(p.id),
      prep: ['vk-apanasana', 'vk-dvipada-pitham'], counter: ['vk-bhujangasana'] },
    { id: 'headstand', label: 'headstand family',
      test: (p) => p.tags.includes('inversion') && p.tags.includes('neck') && !SHOULDERSTAND.includes(p.id),
      prep: ['vk-dvipada-pitham', 'vk-vajrasana'], counter: ['balasana'] },
    { id: 'lotus', label: 'lotus', test: (p) => p.tags.includes('knees') && /padma|garbha|kukkut|yoga-mudra|utplutih|pindasana/.test(p.id),
      prep: ['baddha-konasana', 'ardha-baddha-padma-paschimottanasana'], counter: [] },
    { id: 'lbh', label: 'leg behind the head', test: (p) => LEG_BEHIND_HEAD.includes(p.id),
      prep: ['supta-padangusthasana', 'baddha-konasana'], counter: ['vk-chatushpada-pitham'] },
    { id: 'fold', label: 'seated forward bend', test: (p) => TAN.includes(p.id),
      prep: [], counter: ['vk-chatushpada-pitham'] },
  ];
  AB.chainFor = (p) => AB.CHAINS.find((c) => c.test(p));

  /* ---- Pranayama block ---- */
  // Returns items [{ p, sec, hold }] filling about `seconds`, chosen for the request.
  AB.pranayamaItems = function (req, seconds, ok) {
    const s = req.states;
    const holds = !req.noHolds && !s.has('gentle');
    const ratio = s.has('calm') ? '1 : 0 : 2 : 0 (exhale twice as long)' : holds ? '1 : 1 : 2 : 1, building up slowly' : '1 : 0 : 1 : 0';
    const plan = [];
    const can = (id) => ok(AB.byId[id]);
    if (seconds >= 240 && !s.has('calm') && !s.has('gentle') && can('pr-kapalabhati')) plan.push(['pr-kapalabhati', 0.2, s.has('energize') ? '3 rounds of 30–50 quick exhales, rest between' : '2 rounds of 30 quick exhales, rest between']);
    if (req.cooling && can('pr-sitali')) plan.push(['pr-sitali', 0.25, '12–20 slow cooling breaths, no holds']);
    if (s.has('calm') || req.cooling) plan.push(['pr-nadi-shodhana', 0.45, `Alternate nostrils, ${ratio}`]);
    else plan.push(['pr-ujjayi', 0.45, `About 6 breaths a minute, ${ratio}`]);
    if (seconds >= 540) {
      if (s.has('calm')) plan.push(['pr-ujjayi', 0.25, 'Slow ujjayi, exhale longer than inhale']);
      else plan.push(['pr-nadi-shodhana', 0.25, `Alternate nostrils, ${ratio}`]);
    }
    if (seconds >= 600 && holds && can('pr-bandhas')) plan.push(['pr-bandhas', 0.15, '3–5 rounds: the locks held briefly after an exhale']);
    const total = plan.reduce((a, x) => a + x[1], 0);
    return plan.map(([id, w, hold]) => ({ p: AB.byId[id], sec: Math.max(60, Math.round((seconds * w) / total / 30) * 30), hold }));
  };

  /* ---- Editing a finished sequence: remove, then refill or add by hand ---- */
  // A sequence item for posture p, timed for the result's approach, placed at the given section and order.
  AB.makeItem = function (r, p, { section, seq, role = 'manual', reasons = [] } = {}) {
    const vk = r.approach === 'vk';
    const it = { p, role, section, seq, breaths: vk ? Math.min(p.b, 6) : p.b, reps: p.reps ?? 2, rounds: 1, reasons };
    it.sec = p.fixed ? p.fixed : vk ? AB.vkSeconds(p, it.breaths, it.reps) : AB.postureSeconds(p, it.breaths);
    if (vk && !p.fixed) {
      const side = p.s === 2 ? ' each side' : '';
      it.hold = !it.reps ? `${it.breaths} slow breaths${side}` : `${it.reps}× with the breath, then ${it.breaths} breaths${side}`;
    }
    return it;
  };

  // Recompute an item's time (and Vinyasa Krama hold text) after its breaths, rounds or reps change.
  AB.retime = function (r, it) {
    const p = it.p;
    if (p.series === 'sun') { it.sec = p.fixed * it.rounds; return; }
    if (p.id === 'savasana' || p.fixed) return; // minutes were set directly
    if (r.approach === 'vk' || it.secOverride != null) {
      it.sec = AB.vkSeconds(p, it.breaths, it.reps);
      if (it.secOverride != null) it.secOverride = it.sec;
      const side = p.s === 2 ? ' each side' : '';
      it.hold = !it.reps ? `${it.breaths} slow breaths${side}` : `${it.reps}× with the breath, then ${it.breaths} breaths${side}`;
    } else {
      it.sec = AB.postureSeconds(p, it.breaths) * it.rounds;
    }
  };

  // Postures that could go in this sequence: allowed for the approach and level, not already in it,
  // not removed by you, and not ruled out by what you said.
  AB.candidatesFor = function (r, manual = false) {
    const inSeq = new Set(r.items.map((it) => it.p.id));
    const levelSeries = new Set(AB.LEVELS[r.level] || AB.LEVELS.primary);
    const allowed = (p) => ['sun', 'standing', 'finishing', 'modification', 'pranayama'].includes(p.series) || levelSeries.has(p.series)
      || ((manual || r.approach === 'vk') && p.vk) || (p.series === 'extras' && r.level !== 'primary') || p.series === 'pressprep';
    return AB.POSTURES.filter((p) => !inSeq.has(p.id) && !r.removed.includes(p.id) && allowed(p));
  };

  // Best fill-in for a gap of `sec` seconds: scored against your goals, close to the freed time, and
  // nothing that needs its own preparation (deep backbends, inversions) or a breathing practice.
  AB.suggestFill = function (r, sec) {
    const req = r.req;
    const list = AB.candidatesFor(r).filter((p) => p.series !== 'pranayama' && p.series !== 'pressprep' && p.id !== 'savasana'
      && !p.tags.includes('deepBackbend') && !p.tags.includes('inversion') && !(AB.chainFor(p) && AB.chainFor(p).prep.length)
      && !AB.exclusionReason(p, req, { maxLevel: r.maxLevel || 2 }));
    let best = null;
    for (const p of list) {
      const it = AB.makeItem(r, p, {});
      const fit = -Math.abs(it.sec - sec) / 60;
      const score = (r.hasGoals ? AB.scorePosture(p, req).score : 0) + fit * 0.8 - (it.sec > sec + 60 ? 3 : 0);
      if (!best || score > best.score) best = { p, score };
    }
    return best && best.p;
  };

  /* ---- Vinyasa Krama builder ---- */
  const RANK = { 'vk-feet': 0, pressprep: 0.5, 'vk-triangle': 1, 'vk-oneleg': 2, 'vk-bow': 3, 'vk-supine': 4, 'vk-asym': 5, 'vk-seated': 6, 'vk-inverted': 7, 'vk-meditative': 8, 'vk-lotus': 9, pranayama: 10, rest: 11 };
  AB.VK_RANK = RANK;
  const vkSection = (p) => {
    if (p.vk) return p.vk;
    if (p.series === 'pressprep') return 'pressprep';
    if (p.series === 'pranayama') return 'pranayama';
    if (p.vkSeqs) return p.vkSeqs[0];
    if (p.tags.includes('inversion')) return 'vk-inverted';
    if (p.tags.includes('bellyDown')) return 'vk-bow';
    if (p.section === 'standing') return 'vk-triangle';
    if (p.tags.includes('deepBackbend')) return 'vk-meditative';
    return 'vk-seated';
  };
  const seqOf = (p) => (p.vkOrder ?? 5000 + p.order);

  // A balanced daily practice when no goal is given: one subroutine from most sequences.
  const GENERAL = ['utthita-trikonasana', 'vk-vrksasana', 'vk-bhujangasana', 'shalabhasana', 'vk-dvipada-pitham', 'vk-jathara-parivritti',
    'paschimottanasana', 'marichyasana-a', 'bharadvajasana', 'salamba-sarvangasana', 'vk-vajrasana', 'parivrtta-trikonasana', 'virabhadrasana',
    'vk-urdhva-prasarita-padasana', 'baddha-konasana', 'dhanurasana', 'upavistha-konasana', 'ardha-matsyendrasana'];

  AB.buildVK = function (req, { minutes = 60, level = 'primary', pressPrep = false, pranayama = true } = {}) {
    const budget = minutes * 60;
    const s = req.states;
    const notes = [];
    const excluded = [];
    const items = [];
    const have = new Set();
    const hasGoals = req.targets.length > 0 || s.has('calm') || s.has('energize') || s.has('focus');
    const series = new Set(AB.LEVELS[level] || AB.LEVELS.primary);
    // Tailored and unhurried: advanced postures only when you ask for a vigorous practice at Advanced level.
    const maxLvl = s.has('gentle') ? 1 : s.has('vigorous') && level !== 'primary' && minutes >= 40 ? 3 : 2;
    const allowed = (p) => p.vk || p.series === 'pranayama' || ['sun', 'standing', 'finishing', 'modification'].includes(p.series) || series.has(p.series) || (p.series === 'extras' && level !== 'primary');
    const ok = (p) => {
      if (!p) return false;
      const why = AB.exclusionReason(p, req, { maxLevel: maxLvl });
      if (why) { if (!excluded.find((x) => x.p.id === p.id)) excluded.push({ p, why }); return false; }
      return true;
    };
    const scoreOf = (p) => AB.scorePosture(p, req);
    const mk = (p, role, extra = {}) => {
      const it = { p, role, section: vkSection(p), seq: seqOf(p), breaths: Math.min(p.b, 6), reps: p.reps ?? 2, rounds: 1, ...extra };
      it.sec = it.sec ?? AB.vkSeconds(p, it.breaths, it.reps);
      return it;
    };
    const used = () => items.reduce((a, it) => a + it.sec, 0);
    const add = (it) => { items.push(it); have.add(it.p.id); return it; };

    // 1. On Your Feet opening: always, shortened when time is tight.
    const feet = minutes < 30 ? ['vk-samasthiti', 'vk-hasta-vinyasa', 'vk-uttanasana']
      : ['vk-samasthiti', 'vk-hasta-vinyasa', 'vk-parsva-bhangi', 'vk-ardha-uttanasana', 'vk-uttanasana', 'vk-ardha-utkatasana'];
    feet.map((id) => AB.byId[id]).filter(ok).forEach((p) => add(mk(p, 'opening')));

    if (pressPrep) {
      AB.POSTURES.filter((p) => p.series === 'pressprep').filter((p) => !AB.exclusionReason(p, req, {}))
        .forEach((p) => add(mk(p, 'pressprep', { sec: p.fixed, section: 'pressprep' })));
    }

    // 2. Pranayama and rest are reserved up front.
    let prSec = !pranayama ? 0 : minutes <= 15 ? 120 : minutes < 30 ? 240 : Math.min(900, Math.max(300, Math.round(minutes * 0.12) * 60));
    if (pranayama && s.has('calm')) prSec = Math.min(900, prSec + 120);
    let restSec = minutes <= 15 ? 120 : minutes < 30 ? 180 : Math.min(600, 300 + (s.has('calm') ? 120 : 0) + (s.has('gentle') ? 60 : 0));
    const reserved = () => prSec + restSec;

    // 3. Main postures, each with its preparation and counterpose.
    const pool = AB.POSTURES.filter((p) => (p.vk || p.vkSeqs) && allowed(p) && !['savasana'].includes(p.id) && !p.id.startsWith('vk-samasthiti'));
    const tryAdd = (p, role, why) => {
      if (have.has(p.id) || !ok(p)) return false;
      const chain = AB.chainFor(p);
      const prep = chain ? chain.prep.map((id) => AB.byId[id]).filter((x) => x && x.id !== p.id && !have.has(x.id) && ok(x)) : [];
      const counter = chain ? chain.counter.map((id) => AB.byId[id]).filter((x) => x && x.id !== p.id && !have.has(x.id) && ok(x)) : [];
      const main = mk(p, role, why ? { longHold: true, breaths: 8 } : {});
      const pre = prep.map((x, i) => mk(x, 'prep', { section: main.section, seq: main.seq - (prep.length - i) * 0.01, prepFor: p.sk, chain: chain.id, k: i }));
      const post = counter.map((x, i) => mk(x, 'counter', { section: main.section, seq: main.seq + (i + 1) * 0.01, counterFor: p.sk }));
      const cost = [...pre, main, ...post].reduce((a, it) => a + it.sec, 0);
      if (used() + cost + reserved() > budget) return false;
      [...pre, main, ...post].forEach(add);
      return true;
    };

    if (hasGoals) {
      const ranked = AB.goalOrder(pool.map((p) => ({ p, ...scoreOf(p) })).filter((x) => x.score >= 1.5), req);
      let n = 0;
      for (const x of ranked) if (tryAdd(x.p, 'targeted', n < 3)) n++;
      // Round out with a gentle general practice if time remains.
      for (const id of GENERAL) { const p = AB.byId[id]; if (p && allowed(p) && scoreOf(p).score >= 0) tryAdd(p, 'practice'); }
    } else {
      for (const id of GENERAL) { const p = AB.byId[id]; if (p && allowed(p)) tryAdd(p, 'practice'); }
      notes.push('No specific goal given, so this is a balanced Vinyasa Krama practice: one or two subroutines from most of the ten sequences, each with its counterpose.');
    }

    const goalSec = items.filter((it) => it.role === 'targeted').reduce((a, it) => a + it.sec, 0);
    if (hasGoals && goalSec < budget * 0.15) {
      const extras = [pressPrep && 'press prep', pranayama && 'pranayama'].filter(Boolean);
      notes.push(`Only ${Math.round(goalSec / 60)} min went to postures for your goals; Vinyasa Krama moves slowly${extras.length ? ` and ${extras.join(' and ')} took a large share` : ''}. Allow more time${extras.length ? ` or leave out ${extras.join(' or ')}` : ''} for a more targeted practice.`);
    }

    // 4. Pranayama, then rest.
    if (pranayama) {
      prSec = Math.max(prSec, Math.min(900, budget - used() - restSec));
      AB.pranayamaItems(req, prSec, ok).forEach((x) => add(mk(x.p, 'pranayama', { sec: x.sec, hold: x.hold, section: 'pranayama' })));
    }
    restSec = Math.max(minutes <= 15 ? 120 : 180, Math.min(restSec + Math.max(0, budget - used() - restSec), 600));
    restSec = Math.floor(restSec / 60) * 60;
    add(mk(AB.byId.savasana, 'rest', { section: 'rest', sec: restSec, restSec }));
    const spare = budget - used();
    if (spare >= 120) notes.push(`About ${Math.round(spare / 60)} min unallocated: sit longer in pranayama or hold your favourite postures longer.`);

    // Trim if over budget (very short sessions).
    const trimOrder = ['vk-ardha-utkatasana', 'vk-parsva-bhangi', 'vk-ardha-uttanasana', 'pr-bandhas', 'pr-ujjayi'];
    for (const id of trimOrder) {
      if (used() <= budget) break;
      if (id === 'pr-ujjayi' && items.filter((x) => x.section === 'pranayama').length <= 1) continue;
      const i = items.findIndex((it) => it.p.id === id);
      if (i >= 0) items.splice(i, 1);
    }

    notes.push('Move with the breath: inhale on expanding movements (arms up, chest lifting), exhale on folding and twisting, each about 5 seconds. Enter and leave each posture a few times before holding it.');
    if (pranayama && req.noHolds) notes.push('Breath holds are left out of the pranayama because of what you mentioned.');

    for (const it of items) {
      const sc = scoreOf(it.p);
      it.reasons = hasGoals && ['targeted', 'practice'].includes(it.role) ? sc.reasons : [];
      if (it.role === 'prep') it.reasons = [`Prepares for ${it.prepFor}`];
      if (it.role === 'counter') it.reasons = [`Counterpose to ${it.counterFor}`];
      if (!it.hold && it.section !== 'rest') {
        const side = it.p.s === 2 ? ' each side' : '';
        it.hold = it.p.fixed ? '' : !it.reps ? `${it.breaths} slow breaths${side}` : it.breaths ? `${it.reps}× with the breath, then ${it.breaths} breaths${side}` : `${it.reps}× with the breath${side}`;
      }
    }
    const cmp = (a, b) => RANK[a.section] - RANK[b.section] || a.seq - b.seq;
    // Preparation goes before the first posture of its kind, wherever that lands in the sequence.
    for (const chain of AB.CHAINS) {
      const pre = items.filter((it) => it.role === 'prep' && it.chain === chain.id);
      if (!pre.length) continue;
      const first = items.filter((it) => it.role !== 'prep' && it.role !== 'counter' && chain.test(it.p)).sort(cmp)[0];
      if (!first) continue;
      pre.forEach((it) => { it.section = first.section; it.seq = first.seq - (pre.length - it.k) * 0.01; it.prepFor = first.p.sk; });
    }
    items.sort(cmp);
    const sw = items.filter((it) => it.role === 'prep').map((it) => it.prepFor);
    if (sw.length) notes.unshift(`Preparation is added before ${[...new Set(sw)].join(', ')}, and counterposes after: in Vinyasa Krama you don't go into a demanding posture cold, and each one is followed by a posture that moves the spine the other way.`);
    items.forEach((it) => { if (it.role === 'prep') it.reasons = [`Prepares for ${it.prepFor}`]; });
    return { items, totalSec: used(), budgetSec: budget, excluded, notes: [...req.notes, ...notes], req, hasGoals, approach: 'vk', level, maxLevel: maxLvl, removed: [] };
  };
})();
