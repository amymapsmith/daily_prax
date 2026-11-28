/* Srivatsa Ramaswami's Vinyasa Krama, as taught to him by T. Krishnamacharya (1955–1988).
   Sequence names and membership follow the chapters of his Complete Book of Vinyasa Yoga (2005), via
   Anthony Grim Hall's list of its subroutines. Descriptions and effects here are this app's own.
   Breath: each movement rides one slow inhale (expanding) or exhale (contracting) of 5–10 seconds,
   with attention on the breath (Ramaswami, June 2012 newsletter). Postures are entered and left
   several times with the breath before the hold, and each subroutine includes its counterposes. */
window.AB = window.AB || {};

(function () {
  const P = AB.makePosture;
  const VKREF = ['ramaswami2005', 'ramaswami2012', 'grimmly2012'];

  // The ten sequences (book chapters I–X) plus the closing pranayama (chapter XII).
  AB.VK_SEQUENCES = [
    { id: 'vk-feet', name: 'On Your Feet', ch: 'I', en: 'Tadasana sequence', desc: 'Arm movements, side bends, forward bends and squats from standing. The warm-up for everything else: it moves every joint gently with long breaths.' },
    { id: 'vk-asym', name: 'Asymmetric Seated', ch: 'II', en: 'One leg bent, one straight', desc: 'Seated postures that work one side at a time: Mahamudra, Marichyasana, half lotus, twists. Good for noticing and evening out left–right differences.' },
    { id: 'vk-seated', name: 'Seated Posterior Stretch', ch: 'III', en: 'Paschimatana sequence', desc: 'Symmetrical forward bends, always followed by their counterposes (Purvatanasana, Chatushpada Pitham). Calming and cooling.' },
    { id: 'vk-oneleg', name: 'On One Leg', ch: 'IV', en: 'Balancing postures', desc: 'Standing balances from Tree to Natarajasana. Strengthens feet and hips and trains attention.' },
    { id: 'vk-supine', name: 'Supine', ch: 'V', en: 'Lying on the back', desc: 'From Apanasana and Dvipada Pitham to shoulderstand. Krishnamacharya prepared shoulderstand with these supine movements rather than going straight up.' },
    { id: 'vk-bow', name: 'Bow', ch: 'VI', en: 'Prone backbends', desc: 'Backbends lying on the belly: Bhujangasana, Shalabhasana, Dhanurasana. Builds the back strength that makes deeper backbends safer.' },
    { id: 'vk-triangle', name: 'Triangle', ch: 'VII', en: 'Wide-legged standing', desc: 'Trikonasana, Parsvakonasana, Virabhadrasana and wide-legged forward bends, entered and left several times with the breath.' },
    { id: 'vk-inverted', name: 'Inverted', ch: 'VIII', en: 'Headstand sequence', desc: 'Headstand and its variations. Practised only once the body is warm and the neck prepared.' },
    { id: 'vk-meditative', name: 'Meditative', ch: 'IX', en: 'Vajrasana sequence', desc: 'Kneeling postures from Vajrasana: the base for pranayama, with Ushtrasana and Kapotasana as the backbends.' },
    { id: 'vk-lotus', name: 'Lotus', ch: 'X', en: 'Padmasana sequence', desc: 'Half lotus, then lotus and its variations. Approached gradually; the knees are the joint to protect.' },
  ];

  // Ashtanga postures that also appear in each Vinyasa Krama sequence, in book order.
  const MEMBERS = {
    'vk-feet': ['vk-samasthiti', 'vk-hasta-vinyasa', 'vk-parsva-bhangi', 'vk-ardha-uttanasana', 'vk-uttanasana', 'vk-ardha-utkatasana', 'utkatasana', 'vk-malasana', 'pasasana', 'vk-tadasana'],
    'vk-asym': ['dandasana', 'marichyasana-a', 'vk-mahamudra', 'janu-sirsasana', 'ardha-baddha-padma-paschimottanasana', 'akarna-dhanurasana', 'chakorasana', 'eka-pada-sirsasana', 'tiryang-mukha-eka-pada-paschimottanasana', 'marichyasana-c', 'bharadvajasana', 'ardha-matsyendrasana'],
    'vk-seated': ['paschimottanasana', 'purvottanasana', 'vk-chatushpada-pitham', 'upavistha-konasana', 'sama-konasana', 'baddha-konasana', 'vk-siddhasana', 'gomukhasana'],
    'vk-oneleg': ['vk-vrksasana', 'utthita-hasta-padangusthasana', 'virabhadrasana', 'trivikramasana', 'natarajasana', 'durvasasana'],
    'vk-supine': ['vk-tatakamudra', 'vk-jathara-parivritti', 'vk-apanasana', 'vk-dvipada-pitham', 'setu-bandhasana', 'urdhva-dhanurasana', 'vk-urdhva-prasarita-padasana', 'supta-padangusthasana', 'supta-trivikramasana', 'yoganidrasana', 'salamba-sarvangasana', 'halasana', 'urdhva-padmasana', 'karnapidasana', 'savasana'],
    'vk-bow': ['vk-makarasana', 'vk-bhujangasana', 'raja-kapotasana', 'shalabhasana', 'viparita-salabhasana', 'ganda-bherundasana', 'dhanurasana', 'parsva-dhanurasana'],
    'vk-triangle': ['utthita-trikonasana', 'parivrtta-trikonasana', 'utthita-parsvakonasana', 'parivrtta-parsvakonasana', 'virabhadrasana', 'prasarita-padottanasana', 'sama-konasana'],
    'vk-inverted': ['sirsasana', 'urdhva-dandasana', 'viparita-dandasana', 'vrschikasana', 'adho-mukha-vrksasana'],
    'vk-meditative': ['vk-vajrasana', 'balasana', 'ustrasana', 'kapotasana', 'vk-virasana'],
    'vk-lotus': ['padmasana', 'utplutih', 'yoga-mudra', 'matsyasana', 'garbha-pindasana', 'kukkutasana'],
  };

  const NEW = [
    // ---- I. On Your Feet ----
    P('vk-samasthiti', 'Samasthiti', 'Standing with attention on the breath', 'vk-feet', 'vk-feet', { b: 6, reps: 0 },
      'Standing evenly, feet together, breathing slowly with ujjayi before moving. Ramaswami starts every standing practice here.',
      [['feet', 'strengthen', 1, 'Weight spread evenly through both feet'], ['lungs', 'open', 1, 'Slow, full ujjayi breaths'], ['brain', 'calm', 1, 'Attention settles on the breath']], -1),
    P('vk-hasta-vinyasa', 'Tadasana Hasta Vinyasa', 'Arm raises with the breath', 'vk-feet', 'vk-feet', { b: 0, reps: 6 },
      'Raising the arms overhead on a long inhale and lowering them on a long exhale, in several directions. Mobilises the shoulders and sets the breath for the whole practice.',
      [['shoulders', 'stretch', 2, 'Full overhead range, repeated slowly'], ['lats', 'stretch', 1, 'Arms reach up'], ['upperBack', 'strengthen', 1, 'Shoulder blades rotate up and settle'], ['lungs', 'open', 2, 'Inhale as the arms rise, exhale as they lower'], ['brain', 'calm', 1, 'Breath-led movement']], -1),
    P('vk-parsva-bhangi', 'Parsva Bhangi', 'Standing side bends', 'vk-feet', 'vk-feet', { s: 2, b: 2, reps: 3 },
      'Side bends from standing with one or both arms overhead, exhaling into the bend.',
      [['obliques', 'stretch', 2, 'Side waist lengthens'], ['lats', 'stretch', 2, 'Top-side lat and ribs open'], ['lungs', 'open', 1, 'Opens the top-side ribs'], ['lowerBack', 'stretch', 1, 'Quadratus lumborum']], 0),
    P('vk-ardha-uttanasana', 'Ardha Uttanasana', 'Half forward bend', 'vk-feet', 'vk-feet', { b: 2, reps: 3 },
      'Folding forward with a flat back to horizontal, hands on the knees or shins, then lifting back up. The gentle step before a full forward bend.',
      [['hamstrings', 'stretch', 1, 'Mild lengthening with a long spine'], ['lowerBack', 'strengthen', 1, 'Back muscles hold the spine flat'], ['upperBack', 'strengthen', 1, 'Upper back holds the spine flat']], 0, ['hamstrings']),
    P('vk-uttanasana', 'Uttanasana', 'Standing forward bend', 'vk-feet', 'vk-feet', { b: 4, reps: 3 },
      'Exhaling down into a full standing forward bend, knees soft if needed, and inhaling back up.',
      [['hamstrings', 'stretch', 2, 'Back of the legs'], ['lowerBack', 'stretch', 2, 'Spine hangs in flexion'], ['lowerLegs', 'stretch', 1, 'Calves'], ['brain', 'calm', 1, 'Head below the heart, long exhales']], -1, ['hamstrings', 'lowerBack']),
    P('vk-ardha-utkatasana', 'Ardha Utkatasana', 'Half squat', 'vk-feet', 'vk-feet', { b: 2, reps: 3 },
      'Bending the knees to a half squat with arms forward or overhead, heels down.',
      [['quads', 'strengthen', 2, 'Hold the half squat'], ['glutes', 'strengthen', 2, 'Hip extensors control the descent'], ['feet', 'strengthen', 1, 'Heels stay grounded'], ['knees', 'caution', 1, 'Moderate knee flexion under load']], 1, ['knees']),
    P('vk-malasana', 'Malasana', 'Full squat', 'vk-feet', 'vk-feet', { b: 5, reps: 2 },
      'A full squat with the heels down, arms forward or wrapped. In Vinyasa Krama it leads into Pasasana.',
      [['adductors', 'stretch', 2, 'Inner thighs open'], ['lowerLegs', 'stretch', 2, 'Deep ankle bend stretches the calves'], ['lowerBack', 'stretch', 1, 'Lower back rounds gently'], ['knees', 'caution', 2, 'Full knee flexion'], ['intestines', 'compress', 1, 'Thighs press the belly']], 0, ['knees']),
    P('vk-tadasana', 'Tadasana', 'Rising onto the toes', 'vk-feet', 'vk-feet', { b: 4, reps: 3 },
      'Rising onto the toes with the arms overhead on the inhale, lowering on the exhale. In Krishnamacharya\'s teaching, Tadasana is this balance on the toes.',
      [['lowerLegs', 'strengthen', 2, 'Calves lift the body'], ['feet', 'strengthen', 2, 'Balance on the balls of the feet'], ['shoulders', 'stretch', 1, 'Arms overhead'], ['brain', 'stimulate', 1, 'Balance']], 0),

    // ---- II. Asymmetric ----
    P('vk-mahamudra', 'Mahamudra', 'The great seal', 'vk-asym', 'vk-asym', { s: 2, b: 6, reps: 2 },
      'One leg straight, the other heel at the perineum; holding the foot with a long spine and chin lowered, with the locks (bandhas) and long exhales. Ramaswami treats it as a key posture for both asana and pranayama.',
      [['hamstrings', 'stretch', 2, 'Straight leg'], ['lowerBack', 'strengthen', 1, 'Spine held long, not rounded'], ['pelvis', 'compress', 1, 'Heel presses the pelvic floor (traditional)'], ['intestines', 'compress', 1, 'Abdomen drawn in on the exhale (traditional)'], ['vagus', 'calm', 2, 'Long exhales and breath holds'], ['brain', 'calm', 2, 'Stillness and inward attention']], -2, ['hamstrings']),

    // ---- III. Seated ----
    P('vk-chatushpada-pitham', 'Chatushpada Pitham', 'Four-footed table', 'vk-seated', 'vk-seated', { b: 3, reps: 3 },
      'From sitting, lifting the hips into a tabletop on hands and feet on the inhale. The counterpose to seated forward bends.',
      [['hipFlexors', 'stretch', 2, 'Hips lift into extension'], ['chest', 'stretch', 2, 'Front body opens'], ['glutes', 'strengthen', 2, 'Lift the hips'], ['shoulders', 'stretch', 2, 'Shoulders extend behind'], ['wrists', 'strengthen', 1, 'Weight on the hands'], ['hamstrings', 'strengthen', 1, 'Help hold the hips up']], 1, ['wrists', 'shoulders']),
    P('vk-siddhasana', 'Siddhasana', 'Accomplished pose', 'vk-seated', 'vk-seated', { b: 10, reps: 0 },
      'Cross-legged with one heel at the perineum and the other in front. A classical seat for pranayama that is easier on the knees than lotus.',
      [['outerHips', 'stretch', 1, 'External rotation'], ['lowerBack', 'strengthen', 1, 'Upright spine'], ['brain', 'calm', 2, 'Seated stillness']], -2, ['knees']),

    // ---- IV. On One Leg ----
    P('vk-vrksasana', 'Vrksasana', 'Tree', 'vk-oneleg', 'vk-oneleg', { s: 2, b: 6, reps: 2 },
      'Balancing on one leg, the other foot on the inner thigh, arms overhead with the breath.',
      [['feet', 'strengthen', 2, 'Standing foot balances'], ['outerHips', 'strengthen', 2, 'Hip abductors steady the pelvis'], ['adductors', 'stretch', 1, 'Bent-leg hip opens'], ['shoulders', 'stretch', 1, 'Arms overhead'], ['brain', 'stimulate', 1, 'Balance and focus']], 0),

    // ---- V. Supine ----
    P('vk-tatakamudra', 'Tatakamudra', 'Pond gesture', 'vk-supine', 'vk-supine', { b: 4, reps: 2 },
      'Lying on the back with the arms overhead, exhaling fully and drawing the belly in and up (uddiyana). Opens the supine sequence.',
      [['lats', 'stretch', 1, 'Arms overhead'], ['core', 'strengthen', 1, 'Abdomen drawn in'], ['diaphragm', 'open', 2, 'Full exhale lifts the diaphragm'], ['intestines', 'compress', 1, 'Abdominal lift (traditional)'], ['vagus', 'calm', 1, 'Long exhales']], -2, ['abdominal']),
    P('vk-jathara-parivritti', 'Jathara Parivritti', 'Supine twist', 'vk-supine', 'vk-supine', { s: 2, b: 4, reps: 3 },
      'Lying on the back, knees bent, lowering both knees to one side on the exhale and back to centre on the inhale.',
      [['obliques', 'stretch', 2, 'Gentle rotation of the trunk'], ['lowerBack', 'stretch', 2, 'Unloaded spinal rotation'], ['chest', 'stretch', 1, 'Opposite shoulder stays down'], ['intestines', 'compress', 1, 'Rotation of the belly (traditional)'], ['vagus', 'calm', 1, 'Lying down, long breaths']], -2),
    P('vk-apanasana', 'Apanasana', 'Knees to chest', 'vk-supine', 'vk-supine', { b: 4, reps: 6 },
      'Lying on the back, drawing the knees toward the chest on the exhale and releasing on the inhale. The everyday counterpose to backbends.',
      [['lowerBack', 'stretch', 2, 'Gentle lumbar flexion, fully supported'], ['glutes', 'stretch', 1, 'Hips flex'], ['intestines', 'compress', 2, 'Thighs press the abdomen (traditional; named for apana, downward-moving energy)'], ['vagus', 'calm', 2, 'Lying down with long exhales'], ['brain', 'calm', 1, 'Settling']], -2),
    P('vk-dvipada-pitham', 'Dvipada Pitham', 'Two-footed desk (bridge with the breath)', 'vk-supine', 'vk-supine', { b: 3, reps: 6 },
      'Lying with knees bent, lifting the hips on the inhale, often raising the arms overhead, and lowering on the exhale. Ramaswami\'s preparation for backbends and shoulderstand.',
      [['glutes', 'strengthen', 2, 'Lift the hips'], ['hamstrings', 'strengthen', 1, 'Help hold the bridge'], ['hipFlexors', 'stretch', 2, 'Front of the hips opens'], ['chest', 'stretch', 1, 'Chest moves toward the chin'], ['upperBack', 'stretch', 1, 'Gentle extension'], ['thyroid', 'compress', 1, 'Chin lock (traditional)'], ['lungs', 'open', 1, 'Inhale with the lift']], 0, ['neck']),
    P('vk-urdhva-prasarita-padasana', 'Urdhva Prasarita Padasana', 'Leg raises', 'vk-supine', 'vk-supine', { b: 2, reps: 6 },
      'Lying on the back, raising straight legs (and often the arms) on the exhale and lowering on the inhale.',
      [['core', 'strengthen', 2, 'Abdominals hold the pelvis'], ['hipFlexors', 'strengthen', 2, 'Lift the legs'], ['hamstrings', 'stretch', 1, 'Legs at vertical'], ['lowerBack', 'caution', 1, 'Keep the lower back down as the legs lower']], 1, ['strongCore', 'lowerBack']),

    // ---- VI. Bow ----
    P('vk-makarasana', 'Makarasana', 'Crocodile (prone rest)', 'vk-bow', 'vk-bow', { b: 8, reps: 0 },
      'Lying on the belly, forehead on the stacked hands. The rest between prone backbends.',
      [['lowerBack', 'stretch', 1, 'Spine rests neutral'], ['diaphragm', 'open', 1, 'Breath moves the back of the ribs'], ['vagus', 'calm', 2, 'Rest with slow breathing']], -2, ['bellyDown']),
    P('vk-bhujangasana', 'Bhujangasana', 'Cobra', 'vk-bow', 'vk-bow', { b: 3, reps: 4 },
      'Lying on the belly, lifting the chest on the inhale with the back muscles, hands light, and lowering on the exhale. The first step toward any deep backbend.',
      [['lowerBack', 'strengthen', 2, 'Back extensors lift the chest'], ['upperBack', 'strengthen', 2, 'Thoracic extension'], ['chest', 'stretch', 2, 'Front of the chest opens'], ['hipFlexors', 'stretch', 1, 'Front of the hips on the floor'], ['spine', 'stimulate', 1, 'Spinal extension (traditional)']], 1, ['bellyDown']),

    // ---- IX. Meditative ----
    P('vk-vajrasana', 'Vajrasana', 'Thunderbolt, with forward bends', 'vk-meditative', 'vk-meditative', { b: 6, reps: 4 },
      'Kneeling, sitting on the heels, raising the arms on the inhale and folding forward to the floor on the exhale. A stable seat for pranayama.',
      [['quads', 'stretch', 2, 'Front of the thighs in full knee flexion'], ['feet', 'stretch', 2, 'Tops of the feet and ankles'], ['lowerBack', 'stretch', 1, 'Forward fold rounds the back'], ['knees', 'caution', 1, 'Full knee flexion'], ['brain', 'calm', 2, 'Steady seat, long breaths']], -2, ['knees']),
    P('vk-virasana', 'Virasana', 'Hero', 'vk-meditative', 'vk-meditative', { b: 10, reps: 0 },
      'Kneeling with the hips between the heels. A balanced seat for breathing practice if the knees allow.',
      [['quads', 'stretch', 2, 'Full knee flexion'], ['feet', 'stretch', 2, 'Tops of the feet'], ['knees', 'caution', 2, 'Internal rotation at the knee'], ['brain', 'calm', 2, 'Upright, still seat']], -2, ['knees']),
  ];

  // ---- Pranayama (book chapter XII, "The winding down procedure") ----
  const PR = [
    P('pr-kapalabhati', 'Kapalabhati', 'Skull-shining breath', 'pranayama', 'pranayama', { fixed: 120, lvl: 2 },
      'Short, forceful exhales from the belly with passive inhales, in rounds. Ramaswami places it before the slower pranayama. Activating rather than calming.',
      [['core', 'strengthen', 2, 'Abdominals snap the exhale'], ['diaphragm', 'strengthen', 2, 'Rapid diaphragm movement'], ['lungs', 'open', 2, 'Rapid air exchange'], ['brain', 'stimulate', 2, 'Raises alertness'], ['vagus', 'stimulate', 1, 'Lowers parasympathetic activity while practising'], ['intestines', 'compress', 1, 'Pumping of the abdomen (traditional)']], 2, ['forcefulBreath', 'abdominal'],
      'Skip if pregnant, menstruating, or with high blood pressure, hernia, glaucoma or recent abdominal surgery. Stop if dizzy.'),
    P('pr-ujjayi', 'Ujjayi Pranayama', 'Victorious breath', 'pranayama', 'pranayama', { fixed: 300 },
      'Slow breathing through the nose with a soft constriction in the throat, so the breath is audible. Practised in ratios such as 1:1:1:1 or 1:1:2:1 (inhale : hold : exhale : hold), building up slowly.',
      [['diaphragm', 'open', 2, 'Long, full breaths'], ['lungs', 'open', 2, 'Slow, deep ventilation'], ['heart', 'calm', 2, 'Slow breathing raises baroreflex sensitivity'], ['vagus', 'calm', 2, 'Long exhales'], ['brain', 'calm', 2, 'Audible breath holds attention']], -2, [],
      'Leave out the breath holds if pregnant or with high blood pressure.'),
    P('pr-nadi-shodhana', 'Nadi Shodhana', 'Alternate-nostril breathing', 'pranayama', 'pranayama', { fixed: 360 },
      'Inhaling through one nostril and exhaling through the other, alternating, with the fingers closing each nostril. Often with a longer exhale (1:2).',
      [['heart', 'calm', 2, 'Lowers systolic blood pressure in studies'], ['vagus', 'calm', 3, 'Raises vagal heart-rate measures'], ['brain', 'calm', 2, 'Balancing and settling'], ['lungs', 'open', 1, 'Slow nasal breathing']], -3),
    P('pr-viloma-ujjayi', 'Viloma Ujjayi', 'Ujjayi with alternate nostrils', 'pranayama', 'pranayama', { fixed: 360, lvl: 2 },
      'Ujjayi inhale through both nostrils and exhale through one nostril, alternating, as Ramaswami teaches it.',
      [['diaphragm', 'open', 2, 'Long breaths'], ['heart', 'calm', 2, 'Slow breathing'], ['vagus', 'calm', 2, 'Long, controlled exhales'], ['brain', 'calm', 2, 'Steady attention']], -2),
    P('pr-sitali', 'Sitali', 'Cooling breath', 'pranayama', 'pranayama', { fixed: 180 },
      'Inhaling through the curled tongue (or through the teeth, Sitkari) and exhaling through the nose. Traditionally cooling; Ramaswami included it in his teaching.',
      [['heart', 'calm', 2, 'Lowered blood pressure in a hypertension study'], ['vagus', 'calm', 2, 'Slow breathing'], ['brain', 'calm', 1, 'Cooling (traditional)']], -2),
    P('pr-bandhas', 'Bandhas', 'The three locks', 'pranayama', 'pranayama', { fixed: 180, lvl: 2 },
      'Chin lock (jalandhara), abdominal lift (uddiyana) and root lock (mula), held during breath retention after the exhale.',
      [['pelvis', 'strengthen', 2, 'Root lock engages the pelvic floor'], ['core', 'strengthen', 2, 'Abdominal lift'], ['diaphragm', 'open', 1, 'Diaphragm drawn up after the exhale'], ['brain', 'calm', 1, 'Inward attention (traditional)']], -1, ['abdominal', 'forcefulBreath'],
      'Skip the abdominal lift if pregnant, menstruating, after eating, or with high blood pressure.'),
  ];

  AB.POSTURES.push(...NEW, ...PR);

  // Vinyasa Krama postures: entered and left with the breath several times before the hold.
  for (const p of NEW) { p.vk = p.series; p.reps = p.reps ?? 3; p.cite = VKREF; }
  for (const p of PR) { p.cite = ['ramaswami2005', 'ramaswami2001']; }
  // Mark Ashtanga postures with the Vinyasa Krama sequences they belong to.
  AB.VK_MEMBERS = MEMBERS;
  for (const [seq, ids] of Object.entries(MEMBERS)) {
    ids.forEach((id, i) => {
      const p = AB.POSTURES.find((x) => x.id === id);
      if (!p) return;
      p.vkSeqs = p.vkSeqs || [];
      if (!p.vkSeqs.includes(seq)) p.vkSeqs.push(seq);
      if (p.vkOrder == null) p.vkOrder = AB.VK_SEQUENCES.findIndex((s) => s.id === seq) * 100 + i;
    });
  }

  // Series entries for Explore.
  AB.SERIES.push(
    ...AB.VK_SEQUENCES.map((s) => ({
      id: s.id, name: `${s.name}`, en: `Vinyasa Krama ${s.ch} · ${s.en}`, desc: s.desc, tradition: 'vk',
      list: () => MEMBERS[s.id].map((id) => AB.POSTURES.find((p) => p.id === id)).filter(Boolean).map((p) => ({ p, rounds: 1 })),
    })),
    {
      id: 'pranayama', name: 'Pranayama', en: 'Breathing practice (Vinyasa Krama ch. XII)', tradition: 'vk',
      desc: 'Ramaswami ends practice by "winding down": a seated posture, Kapalabhati, then slow pranayama with ratios and breath holds, the locks, and sitting quietly. The asanas are there to make this possible.',
    },
  );
  AB.SERIES.forEach((s) => { s.tradition = s.tradition || (['pressprep', 'extras', 'modification'].includes(s.id) ? 'other' : 'ashtanga'); });

  AB.POSTURES.forEach((p, i) => { p.order = i; });
  AB.byId = Object.fromEntries(AB.POSTURES.map((p) => [p.id, p]));
})();
