/* Prescription engine: parse a free-text issue/goal, then build a time-boxed
   Ashtanga-shaped sequence (sun salutations → standing → targeted postures →
   finishing → rest) scored against the goal. Rule-based and fully offline. */
window.AB = window.AB || {};

(function () {
  const JOINTS = new Set(['knees', 'wrists', 'lowerBack', 'neck', 'shoulders', 'hamstrings']);

  // Specific muscles, bones, joints and conditions first, then the everyday words.
  const REGION_TERMS = [
    // neck and upper back
    [/levator( scapulae)?|upper trap(s|ezius)?/, ['neck', 'upperBack']],
    [/scalen(e|es|i)\b|sternocleidomastoid|\bscm\b|sub-?occipitals?|splenius|whiplash|\bc[1-7]\b/, ['neck']],
    [/rhomboids?|mid(dle)? trap(s|ezius)?|lower trap(s|ezius)?|thoracic|t-?spine|kyphos|scapula[re]?|shoulder ?blades?|winging/, ['upperBack']],
    // shoulders, arms, hands
    [/supraspinatus|infraspinatus|teres minor|subscapularis|deltoids?|labrum|\bac joint|acromi|glenohumeral|frozen shoulder|impingement/, ['shoulders']],
    [/teres major|latissimus/, ['lats']],
    [/serratus/, ['chest', 'lats']],
    [/pec(toralis)? (minor|major)|sternum|intercostals?|\bribs?\b|rib ?cage/, ['chest']],
    [/(?<!femoris )\bbiceps?\b(?! femoris)|triceps?|brachialis|brachioradialis|\belbows?\b|tennis elbow|golfer'?s elbow/, ['arms']],
    [/carpal tunnel|forearm (flexors?|extensors?)|wrist (flexors?|extensors?)|\bthumbs?\b|\bfingers?\b|knuckles?/, ['wrists']],
    // trunk
    [/rectus abdominis|transvers(e|us) abdominis|\btva?\b|diastasis|six[- ]pack|pelvic floor/, ['core']],
    [/(external|internal) obliques?|love handles/, ['obliques']],
    [/erector spinae|\berectors?\b|multifidus|quadratus lumborum|\bql\b|\bl[1-5]\b|sacroiliac|coccyx|tailbone/, ['lowerBack']],
    // hips and legs
    [/iliacus|iliopsoas|sartorius|rectus femoris/, ['hipFlexors', 'quads']],
    [/gluteus (maximus|medius|minimus)|glute (max|med|min)|deep (hip )?rotators|sciatica/, ['glutes', 'outerHips']],
    [/iliotibial|\btfl\b|tensor fasciae latae|greater trochanter|trochanteric/, ['outerHips']],
    [/adductor (magnus|longus|brevis)|gracilis|pectineus/, ['adductors']],
    [/vastus (medialis|lateralis|intermedius)|\bvmo\b|patellar tendon/, ['quads', 'knees']],
    [/biceps femoris|semitendinosus|semimembranosus|ischial|sit(ting)? bones?/, ['hamstrings']],
    [/meniscus|\b(acl|mcl|pcl|lcl)\b|patell(a|ofemoral)|kneecap|runner'?s knee/, ['knees']],
    [/gastrocnemius|\bgastroc\b|soleus|tibialis|shin splints|peroneal|fibula/, ['lowerLegs']],
    [/plantar (fascia|fasciitis)|bunions?|metatarsals?|\bheels?\b|\btoes?\b/, ['feet']],
    [/\bquad(s|riceps)?\b|front of (my )?thighs?/, ['quads']],
    [/hamstrings?|back of (my )?(thigh|leg)s?/, ['hamstrings']],
    [/hip flexors?|psoas|iliopsoas/, ['hipFlexors']],
    [/\bglutes?\b|\bbutt\b|piriformis|sciatic/, ['glutes', 'outerHips']],
    [/\bit ?band|\bitb\b|outer (hip|thigh)s?/, ['outerHips']],
    [/groin|inner thighs?|adductors?/, ['adductors']],
    [/\bhips?\b/, ['glutes', 'outerHips', 'hipFlexors', 'adductors']],
    [/\bcal(f|ves)\b|\bshins?\b|achilles/, ['lowerLegs']],
    [/ankles?|\bfeet\b|\bfoot\b|plantar|\barch(es)?\b/, ['feet']],
    [/\bknees?\b/, ['knees']],
    [/lower back|low back|lumbar|\bsi joint|sacr(um|al)/, ['lowerBack']],
    [/upper back|mid(dle)?[- ]back|rhomboids?|\btraps?\b|trapezius|between (my )?shoulder blades/, ['upperBack']],
    [/\bneck\b|cervical/, ['neck']],
    [/shoulders?|rotator cuff|\bdelts?\b/, ['shoulders']],
    [/\bchest\b|\bpecs?\b|pectorals?/, ['chest']],
    [/\blats?\b|latissimus/, ['lats']],
    [/\barms?\b|biceps?|triceps?/, ['arms']],
    [/wrists?|forearms?|carpal|\bhands?\b/, ['wrists']],
    [/\bcore\b|\babs\b|abdominals?/, ['core']],
    [/obliques?|side body|\bwaist\b/, ['obliques']],
    [/\bback\b/, ['lowerBack', 'upperBack'], 'genericBack'],
    [/\bspine\b|spinal/, ['upperBack', 'lowerBack'], 'genericBack'],
  ];

  const MODE_TERMS = {
    protect: /pain|hurt|injur|strain|sprain|tweak|tender|inflam|\btear\b|torn|surgery|recover|sensitive|\bbad\b|dodgy|niggl|tendin|bursitis|herniat|disc/,
    strengthen: /strength|stronger|\bweak|build|\btone\b|stabil|power/,
    sore: /\bsore|\bdoms\b/,
  };

  // Whole-text states and themes.
  const THEMES = [
    { re: /anxi|stress|overwhelm|wired|racing|panic|nervous|restless|\bcalm|relax|unwind|wind down|sleep|insomnia|evening|bedtime|frazzled|burn(ed|t)? ?out|agitat|angry|irritab|on edge/, state: 'calm', label: 'Calm the nervous system' },
    { re: /tired|fatigue|sluggish|low energy|lethargic|morning|energi[sz]|wake (me )?up|motivat|depress|\bflat\b|foggy|brain fog|groggy|\bblah\b|lack of energy/, state: 'energize', label: 'Energise' },
    { re: /focus|concentrat|scattered|distract|clarity/, state: 'focus', label: 'Sharpen focus' },
    { re: /gentle|restorative|\beasy\b|beginner|recovering|\bsick\b|unwell|\bcold\b|\bflu\b|low[- ]key|\bslow\b/, state: 'gentle', label: 'Keep it gentle' },
    { re: /vigorous|intense|challeng|sweat|workout|strong practice|\bpush\b/, state: 'vigorous', label: 'Make it vigorous' },
    { re: /digest|bloat|constipat|\bgut\b|stomach|\bibs\b|indigest|gassy|ate too much/, organs: ['intestines', 'stomach', 'liver'], label: 'Support digestion',
      note: 'Practise on an empty stomach (2–3 hours after a meal). Twists and folds compress the abdomen; benefits for digestion are traditional and mostly anecdotal.' },
    { re: /breath|lungs?|asthma|congest|short of breath/, organs: ['lungs', 'diaphragm'], extra: [['chest', 'release']], label: 'Open the breath' },
    { re: /hangover|detox|cleanse|toxin/, organs: ['liver', 'kidneys', 'intestines'], state: 'gentle', label: 'Gentle "detox" (twists)',
      note: 'Hydrate first. "Detox" via twisting is a traditional framing — the liver and kidneys detoxify regardless of yoga.' },
    { re: /period|menstrua|\bcramps\b|time of the month|\bpms\b/, organs: ['pelvis'], state: 'calm', exclude: ['inversion', 'strongCore', 'forcefulBreath'], label: 'Menstruation-friendly',
      note: 'Traditional Ashtanga takes a break on the first days of menstruation ("ladies\' holiday") and many teachers advise skipping inversions. Do what feels right.' },
    { re: /pregnan|expecting|trimester/, state: 'gentle', exclude: ['inversion', 'bellyDown', 'closedTwist', 'deepBackbend', 'strongCore', 'abdominal', 'forcefulBreath'], noHolds: true, label: 'Pregnancy-safe filter',
      note: 'Pregnancy changes a lot. Use this only as a starting point and practise with a qualified prenatal teacher.' },
    { re: /blood pressure|hypertension|glaucoma|headache|migraine/, exclude: ['inversion', 'forcefulBreath'], noHolds: true, cooling: true, state: 'calm', label: 'No inversions',
      note: 'Inversions, forceful breathing and breath holds are removed: head-down positions raise eye pressure (Jasien et al. 2015). If you have a medical condition, check with your clinician.' },
    { re: /\bdesk\b|sitting all day|computer|laptop|hunch|slouch|posture/, extra: [['hipFlexors', 'release'], ['chest', 'release'], ['upperBack', 'strengthen'], ['neck', 'release']], label: 'Undo desk posture' },
    { re: /\brun(ning|ner|s)?\b|\bran\b|marathon|cycl|\bbike|hik(e|ing)|\bski(ing)?\b|climb/, extra: [['quads', 'release'], ['hamstrings', 'release'], ['lowerLegs', 'release'], ['hipFlexors', 'release'], ['outerHips', 'release']], label: 'Recover from endurance sport' },
    { re: /flexib|mobility|limber/, extra: [['hamstrings', 'release'], ['hipFlexors', 'release'], ['shoulders', 'release']], label: 'Flexibility' },
    { re: /back ?bends?|backbending|\bwheel\b|urdhva dhanur|heart[- ]open|open (my |the )?chest/, extra: [['chest', 'release'], ['hipFlexors', 'release'], ['upperBack', 'strengthen'], ['lowerBack', 'strengthen'], ['shoulders', 'release']], label: 'Work toward backbends' },
    { re: /\bbalance\b/, state: 'focus', extra: [['feet', 'strengthen'], ['core', 'strengthen']], label: 'Balance' },
  ];

  AB.parseTime = function (text) {
    const t = text.toLowerCase();
    if (/hour and a half|one and a half hours?/.test(t)) return 90;
    if (/half (an )?hour/.test(t)) return 30;
    if (/\ban hour\b/.test(t) && !/\d/.test(t)) return 60;
    let m = t.match(/(\d+(?:\.\d+)?)\s*(?:h|hr|hrs|hours?)\s*(?:and\s*)?(\d+)\s*(?:m|min|mins|minutes?)?\b/);
    if (m) return Math.round(parseFloat(m[1]) * 60 + parseInt(m[2], 10));
    m = t.match(/(\d+(?:\.\d+)?)\s*(?:h|hr|hrs|hours?)\b/);
    if (m) return Math.round(parseFloat(m[1]) * 60);
    m = t.match(/(\d+)\s*(?:m|min|mins|minutes?)\b/);
    if (m) return parseInt(m[1], 10);
    return null;
  };

  AB.parseRequest = function (text) {
    const raw = (text || '').toLowerCase();
    const req = { targets: [], states: new Set(), exclude: new Set(), notes: [], themes: [], unmatched: [], minutes: AB.parseTime(raw) };
    const addTarget = (region, mode, sore = false, why = '') => {
      const existing = req.targets.find((t) => t.region === region);
      const rank = { protect: 3, strengthen: 2, release: 1, organ: 1 };
      if (existing) {
        if (rank[mode] > rank[existing.mode]) existing.mode = mode;
        existing.sore = existing.sore || sore;
        return;
      }
      req.targets.push({ region, mode, sore, why });
    };

    // Clause-level body parts with their modifiers.
    const clauses = raw.split(/[.,;!?\n]|\band\b|\bbut\b|\bplus\b|\balso\b/);
    for (const clause of clauses) {
      const hits = [];
      let specificBack = false;
      for (const [re, regions, kind] of REGION_TERMS) {
        if (!re.test(clause)) continue;
        if (kind === 'genericBack' && (specificBack || /lower back|low back|upper back|mid(dle)?[- ]back/.test(clause))) continue;
        if (regions.includes('lowerBack') || regions.includes('upperBack')) specificBack = true;
        hits.push(...regions);
      }
      if (!hits.length) {
        // A clause that says something hurts or needs work but names no body part we know.
        const said = clause.trim();
        const wantsSomething = MODE_TERMS.protect.test(said) || MODE_TERMS.sore.test(said) || /tight|stiff|open|stretch|release/.test(said);
        if (said && wantsSomething && !THEMES.some((th) => th.re.test(said))) req.unmatched.push(said);
        continue;
      }
      let mode = 'release';
      if (MODE_TERMS.protect.test(clause)) mode = 'protect';
      else if (MODE_TERMS.strengthen.test(clause)) mode = 'strengthen';
      const sore = MODE_TERMS.sore.test(clause);
      for (const r of new Set(hits)) addTarget(r, mode, sore);
    }

    for (const th of THEMES) {
      if (!th.re.test(raw)) continue;
      req.themes.push(th.label);
      if (th.state) req.states.add(th.state);
      (th.organs || []).forEach((o) => addTarget(o, 'organ'));
      (th.extra || []).forEach(([r, m]) => addTarget(r, m));
      (th.exclude || []).forEach((x) => req.exclude.add(x));
      if (th.noHolds) req.noHolds = true;
      if (th.cooling) req.cooling = true;
      if (th.note) req.notes.push(th.note);
    }
    if (req.states.has('calm') && req.states.has('energize')) {
      // "tired but wired" etc. — favour calm, it is the safer default.
      req.states.delete('energize');
      req.notes.push('You mentioned both low energy and agitation; the sequence leans calming, which usually helps "tired but wired".');
    }
    if (req.states.has('gentle')) req.states.delete('vigorous');

    for (const t of req.targets) if (t.mode === 'protect' && JOINTS.has(t.region)) req.exclude.add(t.region);
    if (req.targets.some((t) => t.mode === 'protect')) {
      req.notes.push('For pain or injury, this tool only suggests what to leave out and what is gentle. Sharp, worsening or lasting pain needs a clinician.');
    }
    for (const u of req.unmatched) req.notes.push(`Couldn't match "${u}" to a body part, so it wasn't used. Try naming the area (for example neck, upper back, hip flexors) or a common muscle name.`);
    return req;
  };

  AB.describeTarget = function (t) {
    const label = AB.REGIONS[t.region].label;
    if (t.mode === 'organ') return `${label}`;
    if (t.mode === 'protect') return `Protect ${label.toLowerCase()}`;
    if (t.mode === 'strengthen') return `Strengthen ${label.toLowerCase()}`;
    return t.sore ? `Sore ${label.toLowerCase()}: gentle stretch, no heavy loading` : `Release ${label.toLowerCase()}`;
  };

  /* ---- Scoring ---- */
  AB.exclusionReason = (p, req, opts) => exclusionReason(p, req, opts);
  function exclusionReason(p, req, opts) {
    for (const tag of p.tags) {
      if (!req.exclude.has(tag)) continue;
      if (JOINTS.has(tag)) return `loads your ${AB.REGIONS[tag].label.toLowerCase()}`;
      return {
        forcefulBreath: 'forceful breathing', inversion: 'inversion', bellyDown: 'lying on the belly', closedTwist: 'closed twist',
        deepBackbend: 'deep backbend', strongCore: 'strong core work', abdominal: 'strong abdominal compression',
      }[tag] || tag;
    }
    for (const t of req.targets) {
      if (t.mode !== 'protect') continue;
      if (p.e.some(([r, type, lvl]) => r === t.region && (type === 'caution' || lvl >= 3))) {
        return `works your ${AB.REGIONS[t.region].label.toLowerCase()} too hard`;
      }
    }
    if (req.states.has('gentle') && p.lvl >= 3) return 'too demanding for a gentle practice';
    if (opts && opts.maxLevel && p.lvl > opts.maxLevel) return 'needs a longer warm-up than this practice allows';
    return null;
  }

  function verb(type) {
    return { stretch: 'Stretches', strengthen: 'Strengthens', compress: 'Compresses', open: 'Opens', stimulate: 'Stimulates', calm: 'Calms', caution: 'Loads' }[type];
  }

  /* Interleave candidates so every goal gets postures in turn, instead of one kind (often backbends,
     which touch many regions at once) taking all the time. Groups come from the request's targets. */
  const GOAL_GROUP = {
    glutes: 'hips', outerHips: 'hips', hipFlexors: 'hips', adductors: 'hips',
    core: 'core', obliques: 'core',
    chest: 'chest', shoulders: 'chest', lats: 'chest', arms: 'chest', wrists: 'chest',
    upperBack: 'back', lowerBack: 'back', neck: 'neck',
    quads: 'legs', hamstrings: 'legs', lowerLegs: 'legs', feet: 'legs', knees: 'legs',
  };
  AB.goalOrder = function (cands, req) {
    const groups = {};
    for (const t of req.targets) (groups[GOAL_GROUP[t.region] || 'organs'] = groups[GOAL_GROUP[t.region] || 'organs'] || []).push(t);
    const overall = [...cands].sort((a, b) => b.score - a.score);
    const keys = Object.keys(groups);
    if (keys.length < 2) return overall;
    const lists = keys.map((k) => {
      const sub = { ...req, targets: groups[k], states: new Set() };
      return cands.map((c) => ({ c, g: AB.scorePosture(c.p, sub).score + 0.02 * c.score })).filter((x) => x.g >= 1).sort((a, b) => b.g - a.g).map((x) => x.c);
    });
    const out = [];
    const seen = new Set();
    const ptr = lists.map(() => 0);
    let added = true;
    while (added) {
      added = false;
      lists.forEach((l, i) => {
        while (ptr[i] < l.length && seen.has(l[ptr[i]].p.id)) ptr[i]++;
        if (ptr[i] < l.length) { const c = l[ptr[i]++]; seen.add(c.p.id); out.push(c); added = true; }
      });
    }
    for (const c of overall) if (!seen.has(c.p.id)) out.push(c);
    return out;
  };

  AB.scorePosture = function (p, req) {
    let s = 0;
    const reasons = [];
    for (const t of req.targets) {
      for (const [r, type, lvl] of p.e) {
        if (r !== t.region) continue;
        let v = 0;
        if (t.mode === 'release') {
          if (type === 'stretch') v = lvl;
          else if (type === 'strengthen') v = t.sore && lvl >= 2 ? -1.5 * lvl : 0.2 * lvl;
          else if (type === 'caution') v = -1;
        } else if (t.mode === 'strengthen') {
          if (type === 'strengthen') v = lvl;
          else if (type === 'stretch') v = 0.3 * lvl;
        } else if (t.mode === 'protect') {
          if (type === 'caution') v = -4 * lvl;
          else if (type === 'stretch') v = lvl <= 1 ? 0.8 : lvl === 2 ? 0.4 : -2;
          else if (type === 'strengthen') v = lvl === 1 ? 0.5 : -1.5 * lvl;
        } else if (t.mode === 'organ') {
          if (type === 'compress' || type === 'open' || type === 'stimulate') v = lvl;
          else if (type === 'calm') v = 0.5 * lvl;
        }
        s += v;
        if (v >= 1) reasons.push({ v, text: `${verb(type)} ${AB.REGIONS[r].label.toLowerCase()}` });
        if (v <= -2) reasons.push({ v, text: `Heavy on ${AB.REGIONS[r].label.toLowerCase()}` });
      }
    }
    if (req.states.has('calm')) {
      s += -p.n * 1.2;
      if (p.n <= -1) reasons.push({ v: -p.n, text: 'Calming' });
    }
    if (req.states.has('energize')) {
      s += p.n * 1.0;
      if (p.n >= 1) reasons.push({ v: p.n, text: 'Energising' });
    }
    if (req.states.has('focus')) {
      const f = p.e.filter(([r, type]) => r === 'brain' && type === 'stimulate').reduce((a, x) => a + x[2], 0)
        + (p.e.some(([r, type]) => r === 'feet' && type === 'strengthen') ? 1 : 0);
      s += f * 1.5;
      if (f) reasons.push({ v: f, text: 'Builds focus' });
    }
    if (req.states.has('vigorous')) s += p.lvl * 0.3 + Math.max(0, p.n) * 0.5;
    if (req.states.has('gentle') && p.lvl >= 2) s -= 1;
    reasons.sort((a, b) => Math.abs(b.v) - Math.abs(a.v));
    const pos = [...new Set(reasons.filter((r) => r.v > 0).map((r) => r.text))].slice(0, 3);
    return { score: s, reasons: pos };
  };

  /* ---- Sequence builder ---- */
  const CLOSING_FULL = ['urdhva-dhanurasana', 'paschimottanasana', 'salamba-sarvangasana', 'halasana', 'karnapidasana',
    'urdhva-padmasana', 'pindasana', 'matsyasana', 'uttana-padasana', 'sirsasana', 'balasana', 'yoga-mudra', 'padmasana', 'utplutih'];
  const CLOSING_MED = ['salamba-sarvangasana', 'halasana', 'matsyasana', 'sirsasana', 'balasana', 'padmasana', 'utplutih'];
  const CLOSING_SHORT = ['padmasana'];
  const SUBSTITUTE = { padmasana: 'sukhasana', 'salamba-sarvangasana': 'viparita-karani' };
  const SECTION_RANK = { opening: 0, standing: 1, pressprep: 1.5, seated: 2, intermediate: 3, advanced: 4, advancedB: 5, extras: 6, closing: 7, pranayama: 7.5, rest: 8 };
  // Series each practice level draws from, in order; the last one is the "home" series.
  AB.LEVELS = {
    primary: ['primary'],
    intermediate: ['primary', 'intermediate'],
    advanced: ['primary', 'intermediate', 'advanced'],
    advancedB: ['primary', 'intermediate', 'advanced', 'advancedB'],
  };
  const SERIES_NAME = { primary: 'Primary', intermediate: 'Intermediate', advanced: 'Advanced A', advancedB: 'Advanced B' };

  AB.buildSequence = function (req, { minutes = 60, level = 'primary', pressPrep = false, pranayama = false, approach = 'ashtanga' } = {}) {
    if (approach === 'vk') return AB.buildVK(req, { minutes, level, pressPrep, pranayama });
    const levelSeries = AB.LEVELS[level] || AB.LEVELS.primary;
    const home = levelSeries[levelSeries.length - 1];
    // Handstand extras are offered from Intermediate up, and only when they match a goal.
    const poolSeries = new Set([...levelSeries, ...(level !== 'primary' ? ['extras'] : [])]);
    const practised = new Set(['sun', 'standing', 'finishing', 'modification', ...poolSeries, ...(pressPrep ? ['pressprep'] : [])]);
    const budget = minutes * 60;
    const notes = [...req.notes];
    const excluded = [];
    const used = new Set();
    const items = [];
    const s = req.states;
    const hasGoals = req.targets.length > 0 || s.has('calm') || s.has('energize') || s.has('focus');
    const reasonCache = {};
    const scoreOf = (p) => (reasonCache[p.id] = reasonCache[p.id] || AB.scorePosture(p, req));

    const maxLevel = minutes < 40 && !s.has('vigorous') ? 2 : 3;
    const ok = (p) => {
      const why = exclusionReason(p, req, { maxLevel });
      if (why) { if (!excluded.find((x) => x.p.id === p.id)) excluded.push({ p, why }); return false; }
      return true;
    };
    const mk = (p, role, section, extra = {}) => {
      // Tic-tacs kick over from wheel, so they belong right after Urdhva Dhanurasana in the finishing sequence.
      if (p.id === 'tic-tacs') return { p, role, section: 'closing', breaths: p.b, rounds: 1, seq: 0.5, ...extra };
      return { p, role, section, breaths: p.b, rounds: 1, seq: p.order, ...extra };
    };
    const secOf = (it) => it.secOverride ?? AB.postureSeconds(it.p, it.breaths) * it.rounds;

    // 1. Sun salutations
    let aRounds = minutes < 25 ? 3 : 5;
    let bRounds = minutes < 25 ? 1 : minutes < 45 ? 2 : minutes < 75 ? 3 : 5;
    if (s.has('calm')) bRounds = Math.max(1, bRounds - 2);
    if (s.has('energize') || s.has('vigorous')) { aRounds = 5; bRounds = Math.max(bRounds, minutes >= 30 ? 3 : 2); }
    if (s.has('gentle')) { aRounds = 3; bRounds = Math.min(bRounds, 1); }
    const soreLoaded = req.targets.some((t) => (t.sore || t.mode === 'protect') &&
      AB.byId['surya-b'].e.some(([r, type, lvl]) => r === t.region && type === 'strengthen' && lvl >= 2));
    if (hasGoals && (soreLoaded || scoreOf(AB.byId['surya-b']).score < 0)) {
      bRounds = Math.min(bRounds, 2);
      notes.push(soreLoaded
        ? 'Sun Salutation B is cut back because its chair and warrior lunges work the areas you want to rest.'
        : 'Sun Salutation B is cut back because it is the most stimulating part of the practice.');
    }
    const sunA = { ...mk(AB.byId['surya-a'], 'opening', 'opening'), rounds: aRounds };
    const sunB = { ...mk(AB.byId['surya-b'], 'opening', 'opening'), rounds: bRounds };
    if (req.exclude.has('wrists') || req.exclude.has('shoulders')) { sunA.rounds = 3; notes.push('Sun salutations reduced to protect wrists/shoulders — step back instead of jumping, knees down in chaturanga.'); }
    items.push(sunA);
    if (ok(sunB.p) && sunB.rounds > 0 && !(req.exclude.has('shoulders'))) items.push(sunB);

    // 2. Foundation standing postures
    const standingAll = AB.POSTURES.filter((p) => p.series === 'standing');
    const standingShort = ['padangusthasana', 'padahastasana', 'utthita-trikonasana'];
    const standing = (minutes >= 30 ? standingAll : standingAll.filter((p) => standingShort.includes(p.id))).filter(ok);
    standing.forEach((p) => { items.push(mk(p, 'foundation', 'standing')); used.add(p.id); });

    // 2b. Optional Handstand Factory press prep, done warm after standing and before the series.
    // Drills that load a joint you want to protect, or one you said is sore, are left out. The block isn't
    // trimmed for time apart from the optional Press Lean.
    const press = pressPrep ? AB.POSTURES.filter((p) => p.series === 'pressprep').filter((p) => {
      let why = exclusionReason(p, req, {});
      const sore = req.targets.find((t) => (t.sore || t.mode === 'protect') &&
        p.e.some(([r, type, lvl]) => r === t.region && type === 'strengthen' && lvl >= 2));
      if (!why && sore) why = `loads your sore ${AB.REGIONS[sore.region].label.toLowerCase()}`;
      if (why && !excluded.find((x) => x.p.id === p.id)) excluded.push({ p, why });
      return !why;
    }).map((p) => mk(p, 'pressprep', 'pressprep')) : [];
    items.push(...press);
    if (pressPrep && !press.length) notes.push('Press prep left out: every drill loads something you asked to protect.');

    // 3. Finishing
    const closingList = minutes >= 45 ? CLOSING_FULL : minutes >= 25 ? CLOSING_MED.filter((id) => id !== 'sirsasana' || minutes >= 35) : CLOSING_SHORT;
    const closing = [];
    closingList.forEach((id, i) => {
      let p = AB.byId[id];
      if (s.has('gentle') && p.lvl >= 2 && !SUBSTITUTE[id]) return;
      if (id === 'paschimottanasana' && !closing.some((c) => c.p.id === 'urdhva-dhanurasana')) return;
      if (!ok(p)) {
        if (!SUBSTITUTE[id]) return;
        p = AB.byId[SUBSTITUTE[id]];
      }
      closing.push(mk(p, 'closing', 'closing', { seq: i, breaths: id === 'paschimottanasana' ? 10 : p.b }));
    });
    items.push(...closing);

    // 3b. Optional closing pranayama (Ramaswami's "winding down"), before rest.
    if (pranayama) {
      const prSec = minutes <= 15 ? 120 : minutes < 30 ? 240 : Math.min(900, Math.max(300, Math.round(minutes * 0.1) * 60));
      AB.pranayamaItems(req, prSec, ok).forEach((x, i) => items.push({ ...mk(x.p, 'pranayama', 'pranayama', { seq: i }), secOverride: x.sec, hold: x.hold }));
    }

    // 4. Rest
    let restSec = minutes <= 30 ? 300 : Math.min(900, Math.max(300, Math.round(minutes * 0.1) * 60));
    if (s.has('calm')) restSec = Math.min(900, restSec + 180);
    if (s.has('gentle')) restSec = Math.min(900, restSec + 120);
    const rest = { ...mk(AB.byId.savasana, 'rest', 'rest'), restSec };

    const total = () => items.reduce((a, it) => a + secOf(it), 0) + rest.restSec;

    // Reserve time for backbend preparation when the session is short and ends in wheel.
    const wheelInClosing = items.some((it) => it.p.id === 'urdhva-dhanurasana');
    const prepReserve = wheelInClosing && minutes < 75 ? ['vk-bhujangasana', 'vk-dvipada-pitham'].reduce((a, id) => a + AB.vkSeconds(AB.byId[id], 3, 2), 0) : 0;

    // Trim fixed parts if they overrun the budget.
    // Finishing postures dropped first when time is short (wheel, shoulderstand and lotus kept longest).
    const CLOSING_DROP = ['uttana-padasana', 'pindasana', 'urdhva-padmasana', 'karnapidasana', 'yoga-mudra', 'halasana', 'matsyasana', 'balasana', 'utplutih', 'sirsasana', 'paschimottanasana'];
    const dropClosing = () => { for (const id of CLOSING_DROP) { const i = items.findIndex((it) => it.role === 'closing' && it.p.id === id); if (i >= 0) { items.splice(i, 1); return true; } } return false; };
    const dropStanding = () => { const i = items.findIndex((it) => it.role === 'foundation' && !standingShort.includes(it.p.id)); if (i >= 0) { items.splice(i, 1); return true; } return false; };
    // Soft trims make room for your goals (at least a quarter of the session): sun salutations down to
    // 3 × A and 1 × B, shorter rest, then the shorter finishing and standing sequences.
    const soft = [
      () => { const i = items.findIndex((it) => it.p.id === 'hf-press-lean'); if (i >= 0) { items.splice(i, 1); notes.push('Press Lean Isometric (optional) dropped for time.'); return true; } },
      () => { if (sunB.rounds > 1) { sunB.rounds--; return true; } },
      () => { if (sunA.rounds > 3) { sunA.rounds--; return true; } },
      () => { if (rest.restSec > 300) { rest.restSec -= 60; return true; } },
      dropClosing,
      dropStanding,
    ];
    // Hard trims only make the session fit at all.
    const hard = [
      ...soft,
      () => { if (rest.restSec > 180) { rest.restSec -= 60; return true; } },
      () => { const pr = items.filter((it) => it.section === 'pranayama'); if (pr.length > 1) { items.splice(items.indexOf(pr[pr.length - 1]), 1); return true; } },
      () => { if (rest.restSec > 120) { rest.restSec -= 60; return true; } },
      () => { const i = items.indexOf(sunB); if (i >= 0 && minutes < 20) { items.splice(i, 1); return true; } },
    ];
    const goalReserve = hasGoals ? Math.round(budget * 0.25) : 0;
    const before = { a: sunA.rounds, b: sunB.rounds };
    for (const trim of soft) while (total() > budget - prepReserve - goalReserve && trim());
    for (const trim of hard) while (total() > budget - prepReserve && trim());
    if (hasGoals && (sunA.rounds < before.a || sunB.rounds < before.b)) notes.push(`Sun salutations shortened to ${sunA.rounds} × A and ${items.includes(sunB) ? sunB.rounds : 0} × B to leave time for your goals.`);
    const pressSec = items.filter((it) => it.section === 'pressprep').reduce((a, it) => a + secOf(it), 0);
    if (pressSec) {
      notes.push(`Press prep (Handstand Factory) takes about ${Math.round(pressSec / 60)} min of your ${minutes}. Take the full rests; the reps are about quality.`);
      if (minutes - pressSec / 60 < 30) notes.push('That leaves little time for the Ashtanga practice. Allow 75 min or more if you want a fuller series as well.');
    }

    // 5. Targeted / practice postures
    const pool = AB.POSTURES.filter((p) =>
      (poolSeries.has(p.series) || (p.series === 'standing' && !used.has(p.id))) && ok(p));

    let remaining = budget - total() - prepReserve;
    const chosen = [];
    if (hasGoals) {
      const ranked = AB.goalOrder(pool.map((p) => ({ p, ...scoreOf(p) })).filter((x) => x.score >= 1.5), req);
      for (const x of ranked) {
        const it = mk(x.p, 'targeted', x.p.section === 'standing' ? 'standing' : x.p.section);
        const sec = secOf(it);
        if (sec <= remaining) { chosen.push(it); remaining -= sec; }
      }
      // Therapeutic holds: lengthen the strongest matches (Ashtanga normally holds 5 breaths).
      const top = chosen.filter((it) => it.p.b <= 5 && !it.p.fixed);
      for (const it of top) {
        const extra = AB.postureSeconds(it.p, 10) - AB.postureSeconds(it.p, it.breaths);
        if (extra <= remaining - budget * 0.05) { it.breaths = 10; it.longHold = true; remaining -= extra; }
      }
      // Fill with neutral postures from your home series (the most advanced you practise), in traditional order.
      for (const p of pool) {
        if (p.series !== home && p.series !== 'standing' && !(home === 'primary' && p.series === 'primary')) continue;
        if (chosen.some((c) => c.p.id === p.id)) continue;
        if (scoreOf(p).score < 0) continue;
        const it = mk(p, 'practice', p.section);
        const sec = secOf(it);
        if (sec <= remaining && remaining > 60) { chosen.push(it); remaining -= sec; }
      }
    } else {
      // No goal: a standard practice — go as far into the series as time allows.
      const series = home;
      const seq = pool.filter((p) => p.series === series || (series !== 'primary' && p.series === 'standing'));
      for (const p of seq) {
        const it = mk(p, 'practice', p.section);
        const sec = secOf(it);
        if (sec > remaining) break; // traditional: stop where time runs out
        chosen.push(it); remaining -= sec;
      }
      notes.push(`No specific goal given, so this is a standard ${SERIES_NAME[series]} Series practice — continuing through the series in order as far as time allows.`);
    }
    const seriesUsed = new Set(chosen.map((c) => c.p.series).filter((x) => levelSeries.includes(x)));
    if (hasGoals && seriesUsed.size > 1) {
      notes.push('This mixes postures from more than one series — not traditional Mysore sequencing, but useful for a targeted practice. Postures stay in their usual series order.');
    }
    items.push(...chosen);
    const goalSec = chosen.filter((c) => c.role === 'targeted').reduce((a, c) => a + secOf(c), 0);
    if (hasGoals && goalSec < budget * 0.15) {
      const extras = [pressPrep && 'press prep', pranayama && 'pranayama'].filter(Boolean);
      notes.push(`Only ${Math.round(goalSec / 60)} min went to postures for your goals${extras.length ? `: ${extras.join(' and ')} and the fixed parts of the practice took the rest` : ''}. Allow more time${extras.length ? ` or leave out ${extras.join(' or ')}` : ''} for a more targeted practice.`);
    }

    // Preparation before deep backbends picked out of series order (Vinyasa Krama prep: cobra, locust, bridge).
    remaining += prepReserve;
    const firstDeep = items.filter((c) => c.p.tags.includes('deepBackbend')).sort((a, b) => SECTION_RANK[a.section] - SECTION_RANK[b.section] || a.seq - b.seq)[0];
    if (firstDeep && (minutes < 75 || firstDeep.role === 'targeted')) {
      const prep = ['vk-bhujangasana', 'vk-dvipada-pitham'].map((id) => AB.byId[id]).filter((p) => p && !items.some((it) => it.p.id === p.id) && !chosen.some((c) => c.p.id === p.id) && ok(p));
      const pre = prep.map((p, i) => ({ ...mk(p, 'prep', firstDeep.section, { seq: firstDeep.seq - (prep.length - i) * 0.01 }), prepFor: firstDeep.p.sk, secOverride: AB.vkSeconds(p, 3, 2) }));
      const cost = pre.reduce((a, it) => a + secOf(it), 0);
      if (pre.length) {
        // Make room by dropping the lowest-priority neutral postures if needed.
        while (cost > remaining) {
          let i = chosen.findIndex((c) => c.role === 'practice');
          if (i < 0) {
            const cands = chosen.filter((c) => c.role === 'targeted' && !c.p.tags.includes('deepBackbend'));
            const worst = cands.sort((a, b) => scoreOf(a.p).score - scoreOf(b.p).score)[0];
            i = chosen.indexOf(worst);
          }
          if (i < 0) break;
          const drop = chosen[i]; remaining += secOf(drop); chosen.splice(i, 1); items.splice(items.indexOf(drop), 1);
        }
        if (cost <= remaining) {
          items.push(...pre); remaining -= cost;
          notes.push(`Added Vinyasa Krama preparation (${pre.map((it) => it.p.en.toLowerCase()).join(', ')}) before ${firstDeep.p.sk}. Vinyasa Krama builds up to deep backbends through gentler ones rather than going in cold.`);
        }
      }
    }

    // Counterpose: deep backbends need a forward fold before the inversions.
    if (chosen.some((c) => c.p.tags.includes('deepBackbend')) && !items.some((it) => it.section === 'closing' && it.p.id === 'paschimottanasana') && ok(AB.byId.paschimottanasana)) {
      const cp = mk(AB.byId.paschimottanasana, 'closing', 'closing', { seq: 1.5, breaths: 10, counter: true });
      if (secOf(cp) <= remaining) { items.push(cp); remaining -= secOf(cp); }
    }

    // Leftover time goes to rest (up to 15 min), then to breathing.
    if (remaining > 0) {
      const add = Math.min(remaining, Math.max(0, 900 - rest.restSec));
      rest.restSec += Math.floor(add / 60) * 60;
      remaining = budget - total();
    }
    if (remaining >= 120) notes.push(`About ${Math.round(remaining / 60)} min unallocated — use it for seated breathing (e.g. nadi shodhana) before rest, or hold your favourite postures longer.`);

    items.push(rest);
    for (const it of items) {
      const sc = scoreOf(it.p);
      it.reasons = hasGoals ? sc.reasons : [];
      if (it.role === 'prep') it.reasons = [`Prepares for ${it.prepFor}`];
      it.sec = it.p.id === 'savasana' ? it.restSec : secOf(it);
    }
    items.sort((a, b) => SECTION_RANK[a.section] - SECTION_RANK[b.section] || a.seq - b.seq);

    // Only report exclusions that matter for this request.
    const relevantExcluded = excluded.filter((x, i, arr) => arr.findIndex((y) => y.p.id === x.p.id) === i)
      .filter((x) => practised.has(x.p.series));
    return { items, totalSec: items.reduce((a, it) => a + it.sec, 0), budgetSec: budget, excluded: relevantExcluded, notes, req, hasGoals, approach: 'ashtanga', level, maxLevel, removed: [] };
  };
})();
