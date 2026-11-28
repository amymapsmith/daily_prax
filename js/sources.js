/* Sources for the effects shown on the body map, and the rules that attach them to each effect.

   How this was done (be honest about it): the effect notes in js/postures.js were first written from
   general anatomy and from Ashtanga / Krishnamacharya-lineage teaching. Sources were matched to them
   afterwards (2026-11-28). Each effect gets a "basis":
     anatomy    — follows from which muscles and joints the shape loads or lengthens (anatomy textbook)
     studied    — a study measured this practice (or this exact posture) directly
     evidence   — studies of yoga or breathing in general support the effect, not this posture specifically
     hypothesis — a published mechanism or model, not yet well tested
     tradition  — a traditional teaching claim; no clinical study found
     inference  — reasoned from the effort, balance or position involved; no source found, so none is cited
   Every study listed was checked on PubMed; links go to the PubMed record. */
window.AB = window.AB || {};

(function () {
  const pm = (id) => `https://pubmed.ncbi.nlm.nih.gov/${id}/`;
  const S = (short, title, where, url, kind, shows) => ({ short, title, where, url, kind, shows });

  AB.SOURCES = {
    // ---- Anatomy ----
    'openstax-muscles': S('OpenStax A&P 2e, ch. 11', 'Anatomy and Physiology 2e — The Muscular System', 'OpenStax, Rice University (2022), CC BY 4.0',
      'https://openstax.org/books/anatomy-and-physiology-2e/pages/11-introduction', 'textbook',
      'Which muscles cross each joint and what they do: the basis for "stretches" and "strengthens".'),
    'openstax-joints': S('OpenStax A&P 2e, ch. 9', 'Anatomy and Physiology 2e — Joints', 'OpenStax, Rice University (2022), CC BY 4.0',
      'https://openstax.org/books/anatomy-and-physiology-2e/pages/9-introduction', 'textbook',
      'Joint structure and range of motion: why knees, neck and lower back are the joints to protect.'),
    'openstax-respiratory': S('OpenStax A&P 2e, ch. 22', 'Anatomy and Physiology 2e — The Respiratory System', 'OpenStax, Rice University (2022), CC BY 4.0',
      'https://openstax.org/books/anatomy-and-physiology-2e/pages/22-introduction', 'textbook',
      'How the diaphragm and ribs move air: the basis for breath and chest-opening effects.'),
    'openstax-ans': S('OpenStax A&P 2e, ch. 15', 'Anatomy and Physiology 2e — The Autonomic Nervous System', 'OpenStax, Rice University (2022), CC BY 4.0',
      'https://openstax.org/books/anatomy-and-physiology-2e/pages/15-introduction', 'textbook',
      'Sympathetic ("fight or flight") and parasympathetic ("rest and digest") control, and the vagus nerve.'),

    // ---- Muscles, movement and load ----
    ni2014: S('Ni et al. 2014', 'Muscle utilization patterns vary by skill levels of the practitioners across specific yoga poses (asanas)',
      'Complement Ther Med', pm(25146071), 'study', 'EMG study: different poses activate specific muscle groups, and the pattern varies with skill level.'),
    salem2013: S('Salem et al. 2013', 'Physical demand profiles of hatha yoga postures performed by older adults',
      'Evid Based Complement Alternat Med', pm(24282431), 'study', 'Motion-lab study: standing postures load the ankle, knee and hip appreciably, and every posture tested engaged the abdominals.'),
    mullerpatan2020: S('Mullerpatan et al. 2020', 'Exploration of muscle activity using surface electromyography while performing Surya Namaskar',
      'Int J Yoga', pm(32669768), 'study', 'Sun salutation activates trunk and leg muscles moderately to highly, more in transitions than in held poses.'),
    page2012: S('Page 2012', 'Current concepts in muscle stretching for exercise and rehabilitation',
      'Int J Sports Phys Ther', pm(22319684), 'review', 'Review of what stretching does and doesn\'t do for flexibility and performance.'),
    youkhana2016: S('Youkhana et al. 2016', 'Yoga-based exercise improves balance and mobility in people aged 60 and over: a systematic review and meta-analysis',
      'Age Ageing', pm(26707903), 'review', 'Yoga gave small improvements in balance and medium improvements in mobility.'),

    // ---- Heart and metabolism ----
    mody2011: S('Mody 2011', 'Acute effects of Surya Namaskar on the cardiovascular & metabolic system',
      'J Bodyw Mov Ther', pm(21665111), 'study', 'Rounds of sun salutation averaged 80% of maximum heart rate: enough for a cardio training effect.'),
    hagins2007: S('Hagins et al. 2007', 'Does practicing hatha yoga satisfy recommendations for intensity of physical activity…?',
      'BMC Complement Altern Med', pm(18053143), 'study', 'A full hatha session is low intensity overall (like slow walking); sun salutation sections are more intense.'),
    konar2000: S('Konar et al. 2000', 'Cardiovascular responses to head-down-body-up postural exercise (Sarvangasana)',
      'Indian J Physiol Pharmacol', pm(11214493), 'study', 'Two weeks of daily shoulderstand lowered resting heart rate in a small study.'),
    cramer2014: S('Cramer et al. 2014', 'A systematic review and meta-analysis of yoga for hypertension',
      'Am J Hypertens', pm(24795403), 'review', 'Low-quality evidence that yoga may lower blood pressure as an add-on; no better than other exercise.'),

    // ---- Nervous system and breath ----
    pascoe2017: S('Pascoe et al. 2017', 'Yoga, mindfulness-based stress reduction and stress-related physiological measures: a meta-analysis',
      'Psychoneuroendocrinology', pm(28963884), 'review', 'Practices with yoga postures were linked to lower cortisol, blood pressure and resting heart rate: better stress regulation.'),
    zaccaro2018: S('Zaccaro et al. 2018', 'How breath-control can change your life: a systematic review on psycho-physiological correlates of slow breathing',
      'Front Hum Neurosci', pm(30245619), 'review', 'Slow breathing raises heart-rate variability (parasympathetic activity) and is linked to calmer mood.'),
    gerritsen2018: S('Gerritsen & Band 2018', 'Breath of life: the respiratory vagal stimulation model of contemplative activity',
      'Front Hum Neurosci', pm(30356789), 'review', 'Proposes that slow, long-exhale breathing stimulates the vagus nerve. A model, not yet a proven mechanism.'),
    streeter2012: S('Streeter et al. 2012', 'Effects of yoga on the autonomic nervous system, GABA, and allostasis…',
      'Med Hypotheses', pm(22365651), 'review', 'Hypothesis that yoga corrects low parasympathetic and GABA activity in stress-related conditions.'),
    bernardi2001: S('Bernardi et al. 2001', 'Effect of rosary prayer and yoga mantras on autonomic cardiovascular rhythms',
      'BMJ', pm(11751348), 'study', 'Breathing about six times a minute synchronised heart rhythms and increased baroreflex sensitivity.'),
    cole1989: S('Cole 1989', 'Postural baroreflex stimuli may affect EEG arousal and sleep in humans',
      'J Appl Physiol', pm(2606843), 'study', 'Head-up posture reduces baroreceptor firing and increases arousal; supports why head-level and head-down postures can calm.'),
    mason2013: S('Mason et al. 2013', 'Cardiovascular and respiratory effect of yogic slow breathing in the yoga beginner',
      'Evid Based Complement Alternat Med', pm(23710236), 'study', 'Slow equal breathing improved baroreflex sensitivity most; ujjayi also helped, with more effort.'),
    telles2014: S('Telles et al. 2014', 'Blood pressure and heart rate variability during yoga-based alternate nostril breathing practice and breath awareness',
      'Med Sci Monit Basic Res', pm(25408140), 'study', 'Alternate-nostril breathing lowered systolic blood pressure and raised vagal heart-rate measures.'),
    raghuraj2008: S('Raghuraj & Telles 2008', 'Immediate effect of specific nostril manipulating yoga breathing practices on autonomic and respiratory variables',
      'Appl Psychophysiol Biofeedback', pm(18347974), 'study', 'Alternate-nostril breathing lowered blood pressure; right-nostril breathing raised it.'),
    telles2011: S('Telles et al. 2011', 'Heart rate variability changes during high frequency yoga breathing and breath awareness',
      'Biopsychosoc Med', pm(21486495), 'study', 'Fast "breath of fire" style breathing reduced parasympathetic activity: it is activating, not calming.'),
    dinesh2015: S('Dinesh et al. 2015', 'Comparative effect of 12 weeks of slow and fast pranayama training on pulmonary function',
      'Int J Yoga', pm(25558130), 'study', 'Both slow and fast pranayama improved lung-function measures over 12 weeks.'),
    abel2013: S('Abel et al. 2013', 'The effects of regular yoga practice on pulmonary function in healthy individuals: a literature review',
      'J Altern Complement Med', pm(22978245), 'review', 'Lung function improves after about 10 weeks of regular yoga, more with more pranayama.'),
    shetty2017: S('Shetty et al. 2017', 'Effects of Sheetali and Sheetkari pranayamas on blood pressure and autonomic function in hypertensive patients',
      'Integr Med (Encinitas)', pm(30936803), 'study', 'Cooling breaths lowered systolic blood pressure and heart rate in people with hypertension.'),
    nivethitha2017: S('Nivethitha et al. 2017', 'Cerebrovascular hemodynamics during pranayama techniques',
      'J Neurosci Rural Pract', pm(28149083), 'study', 'Fast breathing (bhastrika) and breath retention (kumbhaka) had opposite effects on blood flow to the brain.'),
    sweta2018: S('Sweta et al. 2018', 'Effect of Mula Bandha yoga in mild grade pelvic organ prolapse: a randomized controlled trial',
      'Int J Yoga', pm(29755220), 'study', 'Root-lock practice improved pelvic-floor symptom scores slightly; below clinical significance.'),

    // ---- Organs ----
    schumann2016: S('Schumann et al. 2016', 'Effect of yoga in the therapy of irritable bowel syndrome: a systematic review',
      'Clin Gastroenterol Hepatol', pm(27112106), 'review', 'Yoga may help IBS symptoms, but studies are weak. Nothing tests a single posture "massaging" the gut.'),
    amrita2025: S('Amrita et al. 2025', 'Can yoga help to manage the symptoms of thyroid diseases?',
      'Int J Yoga', pm(40365364), 'review', 'Trend toward benefit in hypothyroid symptoms; evidence is thin and needs proper trials.'),

    // ---- Safety ----
    cramer2013: S('Cramer et al. 2013', 'Adverse events associated with yoga: a systematic review of published case reports and case series',
      'PLoS One', pm(24146758), 'review', 'Beginners should avoid extreme practices such as headstand, lotus and forceful breathing; glaucoma patients should avoid inversions.'),
    cramer2019: S('Cramer et al. 2019', 'Adverse effects of yoga: a national cross-sectional survey',
      'BMC Complement Altern Med', pm(31357980), 'study', 'Injuries were linked to hand-, shoulder- and headstands and to unsupervised self-practice.'),
    swain2016: S('Swain & McGwin 2016', 'Yoga-related injuries in the United States from 2001 to 2014',
      'Orthop J Sports Med', pm(27896293), 'study', 'Most yoga injuries were sprains and strains of the trunk; rates were highest over 65.'),
    hector2015: S('Hector & Jensen 2015', 'Sirsasana (headstand) technique alters head/neck loading: considerations for safety',
      'J Bodyw Mov Ther', pm(26118514), 'study', 'How you enter headstand changes neck loading; straight-leg symmetrical entry loaded the neck least.'),
    jasien2015: S('Jasien et al. 2015', 'Intraocular pressure rise in subjects with and without glaucoma during four common yoga positions',
      'PLoS One', pm(26698309), 'study', 'Head-down positions quickly raised eye pressure, which returned to normal within two minutes.'),
    baskaran2006: S('Baskaran et al. 2006', 'Intraocular pressure changes and ocular biometry during Sirsasana (headstand posture) in yoga practitioners',
      'Ophthalmology', pm(16806478), 'study', 'Eye pressure doubled during headstand in every age group.'),
    polis2015: S('Polis et al. 2015', 'Yoga in pregnancy: an examination of maternal and fetal responses to 26 yoga postures',
      'Obstet Gynecol', pm(26551176), 'study', '26 postures were well tolerated by healthy pregnant women, with no change in fetal heart rate.'),

    // ---- Tradition and teachers ----
    yogamala: S('Jois, Yoga Mala', 'Yoga Mala', 'K. Pattabhi Jois, North Point Press (English ed. 2002)',
      'https://us.macmillan.com/books/9780865477513/yogamala', 'tradition',
      'Pattabhi Jois\'s own account of the Ashtanga postures and their traditional benefits. Not checked claim by claim against this app.'),
    ramaswami2005: S('Ramaswami 2005', 'The Complete Book of Vinyasa Yoga', 'Srivatsa Ramaswami, Da Capo Press',
      'https://www.hachettebookgroup.com/titles/srivatsa-ramaswami/the-complete-book-of-vinyasa-yoga/9781569244029', 'teacher',
      'Ramaswami\'s ten Vinyasa Krama sequences as taught by Krishnamacharya, with counterposes and the closing pranayama.'),
    ramaswami2001: S('Ramaswami 2001', 'Yoga for the Three Stages of Life', 'Srivatsa Ramaswami, Inner Traditions',
      'https://www.innertraditions.com/books/yoga-for-the-three-stages-of-life', 'teacher',
      'Practice adapted to age and need, including nadi shodhana and pranayama ratios.'),
    ramaswami2012: S('Ramaswami 2012 newsletter', 'June 2012 newsletter — Asana and vinyasa', 'Srivatsa Ramaswami, Vinyasa Krama announcements list',
      'https://groups.google.com/g/vinyasa-krama-announce/c/kvQiKM8UZiE', 'teacher',
      'Inhale on expanding movements and exhale on contracting ones, each 5–10 seconds long; attention on the breath.'),
    grimmly2012: S('Hall 2012, VK sequence list', 'Asana lists, plus Vinyasa Krama sequences and subroutines', 'Anthony Grim Hall (student of Ramaswami), blog',
      'https://grimmly1997.blogspot.com/2012/12/lists-lists-and-more-lists-plus-tan.html', 'teacher',
      'List of the subroutines in each chapter of Ramaswami\'s book, and the note that each subroutine includes its counterposes.'),
  };

  /* ---- Rules: which sources back which kind of effect ---- */
  const DIRECT = {
    // posture id → sources that measured that posture (applied to the effects they cover)
    'surya-a': { keys: ['mody2011', 'mullerpatan2020', 'hagins2007'], regions: ['heart', 'core', 'arms', 'chest', 'shoulders', 'hamstrings', 'quads', 'glutes'] },
    'surya-b': { keys: ['mody2011', 'mullerpatan2020', 'hagins2007'], regions: ['heart', 'core', 'quads', 'glutes', 'arms', 'chest', 'shoulders'] },
    'salamba-sarvangasana': { keys: ['konar2000'], regions: ['heart'] },
    sirsasana: { keys: ['hector2015', 'baskaran2006'], regions: ['neck'] },
    'pr-ujjayi': { keys: ['mason2013', 'bernardi2001'], regions: ['heart', 'vagus', 'lungs', 'brain'] },
    'pr-nadi-shodhana': { keys: ['telles2014', 'raghuraj2008'], regions: ['heart', 'vagus', 'brain'] },
    'pr-viloma-ujjayi': { keys: ['mason2013', 'telles2014'], regions: ['heart', 'vagus', 'brain'] },
    'pr-kapalabhati': { keys: ['telles2011', 'dinesh2015'], regions: ['brain', 'vagus', 'lungs', 'heart'] },
    'pr-sitali': { keys: ['shetty2017'], regions: ['heart', 'vagus', 'brain'] },
    'pr-bandhas': { keys: ['sweta2018', 'nivethitha2017'], regions: ['pelvis', 'brain'] },
  };

  const TRADITION_KEYS = (p) => (p.vk || p.series === 'pranayama' ? ['ramaswami2005'] : ['yogamala']);

  // Returns { basis, keys } for one effect of posture p.
  AB.citeEffect = function (p, [region, type]) {
    const layer = AB.REGIONS[region].layer;
    const direct = DIRECT[p.id];
    if (direct && direct.regions.includes(region)) return { basis: 'studied', keys: direct.keys };
    if (layer === 'muscles') {
      if (type === 'caution') return { basis: 'evidence', keys: ['openstax-joints', 'cramer2013', 'swain2016'] };
      if (type === 'stretch') return { basis: 'anatomy', keys: ['openstax-muscles', 'page2012'] };
      if (region === 'feet' || (region === 'outerHips' && type === 'strengthen')) return { basis: 'anatomy', keys: ['openstax-muscles', 'youkhana2016'] };
      return { basis: 'anatomy', keys: ['openstax-muscles', 'ni2014', 'salem2013'] };
    }
    if (layer === 'nervous') {
      if (type === 'calm') {
        if (p.series === 'pranayama') return { basis: 'evidence', keys: ['zaccaro2018', 'gerritsen2018'] };
        if (p.tags.includes('inversion') || region === 'brain') return { basis: 'evidence', keys: ['pascoe2017', 'zaccaro2018', 'cole1989'] };
        return { basis: 'hypothesis', keys: ['gerritsen2018', 'streeter2012', 'pascoe2017'] };
      }
      // stimulate: arousal from effort, balance or spinal movement — reasoned, not measured
      if (region === 'spine') return { basis: 'tradition', keys: TRADITION_KEYS(p) };
      return { basis: 'inference', keys: [] };
    }
    // organs
    if (region === 'lungs' || region === 'diaphragm') return { basis: 'evidence', keys: ['openstax-respiratory', 'abel2013'] };
    if (region === 'heart') {
      if (type === 'stimulate') return { basis: 'evidence', keys: ['hagins2007', 'mody2011'] };
      if (p.tags.includes('inversion')) return { basis: 'evidence', keys: ['konar2000', 'cole1989'] };
      return { basis: 'evidence', keys: ['pascoe2017', 'zaccaro2018'] };
    }
    if (region === 'thyroid') return { basis: 'tradition', keys: [...TRADITION_KEYS(p), 'amrita2025'] };
    if (region === 'intestines' || region === 'stomach') return { basis: 'tradition', keys: [...TRADITION_KEYS(p), 'schumann2016'] };
    if (region === 'pelvis' && p.id === 'pr-bandhas') return { basis: 'studied', keys: ['sweta2018'] };
    return { basis: 'tradition', keys: TRADITION_KEYS(p) };
  };

  // Safety sources for a whole posture (shown with its caution).
  AB.safetyKeys = function (p) {
    const k = [];
    if (p.tags.includes('inversion')) k.push('jasien2015', 'cramer2013');
    if (['sirsasana', 'mukta-hasta-sirsasana', 'baddha-hasta-sirsasana', 'urdhva-kukkutasana', 'karandavasana'].includes(p.id)) k.push('hector2015', 'baskaran2006', 'cramer2019');
    if (['adho-mukha-vrksasana', 'tic-tacs', 'pincha-mayurasana', 'salamba-sarvangasana', 'hf-wall-rom-press', 'hf-wall-tuck-slides'].includes(p.id)) k.push('cramer2019');
    if (p.tags.includes('knees') && /padma|lotus|garbha|kukkut/.test(p.id + p.en.toLowerCase())) k.push('cramer2013');
    if (p.tags.includes('forcefulBreath')) k.push('cramer2013');
    return [...new Set(k)];
  };

  AB.BASIS = {
    studied: { label: 'Studied', long: 'A study measured this practice directly' },
    anatomy: { label: 'Anatomy', long: 'Follows from the anatomy of the shape' },
    evidence: { label: 'Some evidence', long: 'Supported by studies of yoga or breathing in general, not this posture' },
    hypothesis: { label: 'Hypothesis', long: 'A published mechanism, not yet well tested' },
    tradition: { label: 'Traditional', long: 'Traditional teaching; no clinical study found' },
    inference: { label: 'No study found', long: 'Reasoned from the effort, balance or position involved; no study found' },
  };

  // All sources for a posture, numbered in first-use order: { list: [key...], effects: [{basis, nums}] }.
  AB.sourcesFor = function (p) {
    const list = [];
    const num = (k) => { let i = list.indexOf(k); if (i < 0) { list.push(k); i = list.length - 1; } return i + 1; };
    const effects = p.e.map((e) => { const c = AB.citeEffect(p, e); return { basis: c.basis, nums: c.keys.map(num) }; });
    const safety = AB.safetyKeys(p).map(num);
    (p.cite || []).forEach(num);
    return { list, effects, safety };
  };
})();
