/* Body regions: anatomy labels and layer. Their drawn shapes live in js/shapes.js. */
window.AB = window.AB || {};

(function () {
  AB.LAYERS = [
    { id: 'muscles', label: 'Muscles & joints' },
    { id: 'organs', label: 'Organs' },
    { id: 'nervous', label: 'Nervous system' },
  ];

  AB.REGIONS = {
    // ---- Muscles & joints ----
    neck: {
      label: 'Neck', layer: 'muscles',
      desc: 'Cervical spine and the muscles around it (SCM, scalenes, upper trapezius, deep neck flexors).',
    },
    shoulders: {
      label: 'Shoulders', layer: 'muscles',
      desc: 'Deltoids and rotator cuff — the ball-and-socket joint that bears weight in vinyasa and arm balances.',
    },
    chest: {
      label: 'Chest', layer: 'muscles',
      desc: 'Pectoralis major and minor — they push (chaturanga) and get tight from desk posture.',
    },
    upperBack: {
      label: 'Upper back', layer: 'muscles',
      desc: 'Trapezius and rhomboids — hold the shoulder blades and the thoracic spine upright.',
    },
    arms: {
      label: 'Upper arms', layer: 'muscles',
      desc: 'Biceps (front) and triceps (back). Triceps do most of the work in chaturanga and arm balances.',
    },
    wrists: {
      label: 'Forearms & wrists', layer: 'muscles',
      desc: 'Wrist flexors/extensors and the carpal joints — loaded in every vinyasa and arm balance.',
    },
    core: {
      label: 'Abdominals', layer: 'muscles',
      desc: 'Rectus abdominis and transversus — the front wall of the core; engaged by uddiyana bandha.',
    },
    obliques: {
      label: 'Obliques & side body', layer: 'muscles',
      desc: 'Internal and external obliques plus quadratus lumborum — rotate and side-bend the trunk.',
    },
    lats: {
      label: 'Lats', layer: 'muscles',
      desc: 'Latissimus dorsi — the broad back muscle that pulls the arms down; tight lats limit overhead reach.',
    },
    lowerBack: {
      label: 'Lower back', layer: 'muscles',
      desc: 'Lumbar spine and erector spinae — extends the spine; vulnerable in deep folds and backbends.',
    },
    hipFlexors: {
      label: 'Hip flexors', layer: 'muscles',
      desc: 'Psoas and iliacus — lift the leg and shorten with long sitting.',
    },
    glutes: {
      label: 'Glutes', layer: 'muscles',
      desc: 'Gluteus maximus/medius and deep rotators (incl. piriformis) — extend and rotate the hip.',
    },
    outerHips: {
      label: 'Outer hips & IT band', layer: 'muscles',
      desc: 'TFL, glute med and the iliotibial band — stabilise the pelvis; external rotation in lotus.',
    },
    adductors: {
      label: 'Inner thighs', layer: 'muscles',
      desc: 'Adductor group — draw the legs together; lengthened in wide-legged and bound-angle postures.',
    },
    quads: {
      label: 'Quadriceps', layer: 'muscles',
      desc: 'Four muscles on the front of the thigh that straighten the knee; rectus femoris also flexes the hip.',
    },
    hamstrings: {
      label: 'Hamstrings', layer: 'muscles',
      desc: 'Three muscles on the back of the thigh that bend the knee and extend the hip — the target of most forward folds.',
    },
    knees: {
      label: 'Knees', layer: 'muscles',
      desc: 'A hinge joint with little tolerance for twisting under load — the joint most at risk in lotus variations.',
    },
    lowerLegs: {
      label: 'Calves & shins', layer: 'muscles',
      desc: 'Gastrocnemius, soleus and tibialis — stretched in downward dog and deep squats.',
    },
    feet: {
      label: 'Ankles & feet', layer: 'muscles',
      desc: 'Ankle joints and the arches — the foundation for every standing and balancing posture.',
    },

    // ---- Organs ----
    thyroid: {
      label: 'Thyroid & throat', layer: 'organs',
      desc: 'Endocrine gland at the front of the throat; jalandhara bandha (chin lock) compresses this area.',
    },
    lungs: {
      label: 'Lungs & ribcage', layer: 'organs',
      desc: 'Expanded by ujjayi breathing and by postures that open the chest and side ribs.',
    },
    heart: {
      label: 'Heart & circulation', layer: 'organs',
      desc: 'Heart rate rises with vinyasa and strength work; inversions change venous return.',
    },
    diaphragm: {
      label: 'Diaphragm', layer: 'organs',
      desc: 'The main breathing muscle — dome-shaped beneath the lungs; its movement massages the organs below.',
    },
    liver: {
      label: 'Liver & gallbladder', layer: 'organs',
      desc: 'Upper right abdomen; compressed by twists and folds to the right side.',
    },
    stomach: {
      label: 'Stomach', layer: 'organs',
      desc: 'Upper left abdomen; practise on an empty stomach.',
    },
    kidneys: {
      label: 'Kidneys & adrenals', layer: 'organs',
      desc: 'Sit against the back body below the ribs; backbends and twists are traditionally said to stimulate them.',
    },
    intestines: {
      label: 'Intestines', layer: 'organs',
      desc: 'Small and large intestine — compressed in folds and twists, traditionally linked to digestion and elimination.',
    },
    pelvis: {
      label: 'Pelvic organs', layer: 'organs',
      desc: 'Bladder, reproductive organs and the pelvic floor (mula bandha).',
    },

    // ---- Nervous system ----
    brain: {
      label: 'Brain & attention', layer: 'nervous',
      desc: 'Focus (drishti), alertness and mental quieting.',
    },
    vagus: {
      label: 'Vagus nerve (rest & digest)', layer: 'nervous',
      desc: 'Main parasympathetic nerve. Slow exhalation, forward folds and stillness are associated with higher vagal tone.',
    },
    spine: {
      label: 'Spinal cord & sympathetic chain', layer: 'nervous',
      desc: 'Spinal nerves and the sympathetic (fight-or-flight) chain run beside the spine. Backbends and vigorous vinyasa are stimulating.',
    },
  };

  AB.EFFECT_TYPES = {
    stretch: { label: 'Stretches', long: 'Stretches / lengthens' },
    strengthen: { label: 'Strengthens', long: 'Strengthens / engages' },
    caution: { label: 'Loads — protect', long: 'Joint under load — protect' },
    compress: { label: 'Compresses', long: 'Compresses / massages' },
    open: { label: 'Opens', long: 'Opens / expands' },
    stimulate: { label: 'Stimulates', long: 'Stimulates / energises' },
    calm: { label: 'Calms', long: 'Calms / soothes' },
  };
})();
