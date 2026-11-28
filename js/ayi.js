/* Links to Ronald Steiner's posture pages on AYI (ayi.info). Photos and full descriptions
   are his work and stay on his site (member login required); this app only links to them.
   Each posture maps to one or more pages: [label, path]. Variation pages are listed separately.
   Postures with no entry had no matching page in AYI's series listings (checked 2026-11-25). */
window.AB = window.AB || {};

(function () {
  const ROOT = 'https://ayi.info/en/ashtanga-yoga/';
  const B = 'basic-sequence-fundamental-positions/';
  const P = 'primary-series-yoga-chikitsa-1/';
  const P1 = 'traditional-practice-series/primary-series-yoga-chikitsa/';
  const S = 'second-series-nadi-shodhana/';
  const T = '3rd-series-sthira-bhaga/';
  const T2 = '3-serie-sthira-bhaga/';
  const F = 'the-finishing-sequence/';
  const one = (path) => [['', path]];
  const abc = (labels, make) => labels.map((l) => [l, make(l.toLowerCase())]);

  const LINKS = {
    'surya-a': one('surya-namaskara-a-sun-salutation-a'),
    'surya-b': one('surya-namaskara-b-sun-salutation-b'),

    // Fundamental standing
    padangusthasana: one(B + 'padangusthasana'),
    padahastasana: one(B + '210331-pada-hastasana-ronald-richard'),
    'utthita-trikonasana': one(B + '210322-utthita-trikonasana-ronald-richard'),
    'parivrtta-trikonasana': one(B + '210322-parivrtta-trikonasana-ronald-richard'),
    'utthita-parsvakonasana': one(B + '210322-utthita-parshva-konasana-ronald-richard'),
    'parivrtta-parsvakonasana': one(B + '210322-parivritta-parshva-konasana-ronald-richard'),
    'prasarita-padottanasana': abc(['A', 'B', 'C', 'D'], (v) => `${B}210322-prasarita-padottanasana-${v}-ronald-richard`),
    parsvottanasana: one(B + '210322-parshvottanasana-ronald-richard'),

    // Primary series
    'utthita-hasta-padangusthasana': [
      ['A', P1 + '200420-utthita-hasta-paadaangushthasana-a-ronald-richard'],
      ['Pārśva sahita', P + '200420-utthita-parshva-sahita-ronald-richard'],
      ['B', P1 + '200420-utthita-hasta-padangushthasana-b-ronald-richard'],
    ],
    'ardha-baddha-padmottanasana': one(P + '200427-ardha-baddha-padmottanasana-ronald-richard'),
    utkatasana: one(P + '200504-utkatasana-ronald-richard'),
    virabhadrasana: [['I', P + '200330-virabhadrasana-a-ronald-richard'], ['II', P + '200330-virabhadrasana-b-ronald-richard']],
    dandasana: one(P1 + '200406-dandasana-ronald-richard'),
    paschimottanasana: [
      ['A', P + '200406-pashchimottanasana-a-ronald-richard'],
      ['B', P1 + '200406-pashchimottanasana-b-ronald-richard'],
      ['C', P + '200406-pashchimottanasana-c-ronald-richard'],
      ['D', P + '200406-pashchimottanasana-d-ronald-richard'],
      ['After backbending', P + '210328-pashchimottanasana-ronald-richard'],
    ],
    purvottanasana: one(P + '200411-purvottanasana-ronald-richard'),
    'ardha-baddha-padma-paschimottanasana': one(P + '200504-ardha-baddha-padma-pashchimottanasana-ronald-richard'),
    'janu-sirsasana': [
      ['A', P + '200518-janu-shirshasana-a-ronald-richard'],
      ['B', P + '200525-janu-shirshasana-b-ronald-richard'],
      ['C', P + '200601-janu-shirshasana-c-ronald-richard'],
    ],
    'marichyasana-a': one(P + '200608-maricyasana-a-ronald-richard'),
    'marichyasana-b': one(P + '200615-maricyasana-b-ronald-richard'),
    'marichyasana-c': one(P + '200622-maricyasana-c-ronald-richard'),
    'marichyasana-d': one(P + '200629-maricyasana-d-ronald-richard'),
    navasana: one(P + '200706-navasana-ronald-richard'),
    bhujapidasana: one(P + '200715-bhuja-pidasana-ronald-richard'),
    kurmasana: [['Kūrmāsana', P + '200722-kurmasana-ronald-richard'], ['Supta Kūrmāsana', P + '200817-supta-kurmasana-ronald-richard']],
    'garbha-pindasana': one(P + '210115-garbha-pindasana-ronald-richard'),
    kukkutasana: one(P + '210115-kukkutasana-ronald-richard'),
    'baddha-konasana': abc(['A', 'B', 'C'], (v) => `${P}210126-baddha-konasana-${v}-ronald-richard`),
    'upavistha-konasana': abc(['A', 'B'], (v) => `${P}210205-upavishtha-konasana-${v}-ronald-richard`),
    'supta-konasana': one(P + '210301-supta-konasana-ronald-richard'),
    'supta-padangusthasana': [
      ['', P + '210302-supta-padangushthasana-ronald-richard'],
      ['Supta Pārśvasahita', P + '210303-supta-parshvasahita-ronald-richard'],
    ],
    'ubhaya-padangusthasana': one(P + '210304-ubhaya-padangushthasana-ronald-richard'),
    'urdhva-mukha-paschimottanasana': one(P + '210310-urdhva-mukha-pashchimottanasana-ronald-richard'),
    'setu-bandhasana': one(P + '210126-setu-bandhasana-ronald-richard'),

    // Intermediate series
    pasasana: one(S + 'pashasana-ronald'),
    krounchasana: one(S + 'kraunchasana-ronald'),
    shalabhasana: abc(['A', 'B'], (v) => `${S}shalabhasana-${v}-ronald`),
    bhekasana: one(S + 'bhekasana-ronald'),
    dhanurasana: one(S + 'dhanurasana-ronald'),
    'parsva-dhanurasana': [['Part 1', S + 'parshva-dhanurasana-teil-1-ronald'], ['Part 2', S + 'parshva-dhanurasana-teil-2-ronald']],
    ustrasana: one(S + 'ushtrasana-ronald'),
    'laghu-vajrasana': one(S + 'laghu-vajrasana-ronald'),
    kapotasana: [['A', S + 'kapotasana-a-ronald'], ['B', S + 'kapotasana-b-ronald-1-1']],
    'supta-vajrasana': one(S + 'supta-vajrasana-ronald'),
    bakasana: abc(['A', 'B'], (v) => `${S}bakasana-${v}-ronald`),
    bharadvajasana: one(S + 'bharadvajasana-ronald'),
    'ardha-matsyendrasana': one(S + 'ardha-matsyendrasana-ronald'),
    'eka-pada-sirsasana': one(S + 'eka-pada-shirshasana-ronald'),
    'dwi-pada-sirsasana': [['Part 1', S + 'dvi-pada-shirshasana-teil-1-ronald'], ['Part 2', S + 'dvi-pada-shirshasana-teil-2-ronald']],
    yoganidrasana: one(S + 'yoga-nidrasana-ronald'),
    tittibhasana: abc(['A', 'B', 'C'], (v) => `${S}tittibhasana-${v}-ronald`),
    'pincha-mayurasana': one(S + 'pincha-mayurasana-ronald'),
    karandavasana: one(S + 'karandavasana-ronald'),
    mayurasana: one(S + 'mayurasana-ronald'),
    nakrasana: one(S + 'nakrasana-ronald'),
    vatayanasana: one(S + 'vatayanasana-ronald'),
    parighasana: one(S + 'parighasana-ronald'),
    gomukhasana: abc(['A', 'B'], (v) => `${S}gomukhasana-${v}-ronald`),
    'supta-urdhva-pada-vajrasana': one(S + 'suptordhva-pada-vajrasana-ronald'),
    'mukta-hasta-sirsasana': abc(['A', 'B', 'C'], (v) => `${S}mukta-hasta-shirshasana-${v}-ronald`),
    'baddha-hasta-sirsasana': abc(['A', 'B', 'C', 'D'], (v) => `${S}baddha-hasta-shirshasana-${v}-ronald`),

    // Advanced A
    vasisthasana: one(T + 'vasishthasana-ronald'),
    vishvamitrasana: one(T + 'vishvamitrasana-ronald-1'),
    kasyapasana: one(T + 'kashyapasana-ronald'),
    chakorasana: one(T2 + 'chakorasana-ronald'),
    bhairavasana: one(T + 'bhairavasana-ronald'),
    skandasana: one(T + 'skandasana-ronald'),
    durvasasana: one(T + 'durvasana-ronald'),
    'urdhva-kukkutasana': [
      ['A', T + 'urdhva-kukkutasana-a-ronald'],
      ['B', T + 'urdhva-kukkutasana-b-ronald'],
      ['B (second page)', T + 'urdhva-kukkutasana-b-ronald-1'],
    ],
    galavasana: one(T + 'galavasana-ronald'),
    'eka-pada-bakasana': abc(['A', 'B'], (v) => `${T}eka-pada-bakasana-${v}-ronald`),
    koundinyasana: abc(['A', 'B'], (v) => `${T}kaundinyasana-${v}-ronald`),
    astavakrasana: abc(['A', 'B'], (v) => `${T}ashtavakrasana-${v}-ronald`),
    'purna-matsyendrasana': one(T + 'purna-matsyendrasana-ronald'),
    viranchyasana: abc(['A1', 'A2', 'A3', 'B1', 'B2', 'B3'], (v) => `${T}virancyasana-${v}-ronald`),
    'viparita-dandasana': one(T + 'dvi-pada-viparita-dandasana-ronald'),
    'eka-pada-viparita-dandasana': one(T + 'eka-pada-viparita-dandasana-ronald'),
    'viparita-salabhasana': one(T + 'viparita-salabhasana-ronald'),
    'ganda-bherundasana': one(T + 'ganda-bherundasana-ronald'),
    hanumanasana: one(T + 'hanumanasana-ronald'),
    'supta-trivikramasana': one(T + 'supta-trivikramasana-ronald'),
    dighasana: abc(['A', 'B'], (v) => `${T}digasana-${v}-ronald`),
    trivikramasana: one(T + 'utthita-trivikramasana-ronald'),
    natarajasana: one(T + 'nata-rajasana-ronald'),
    'raja-kapotasana': one(T + 'raja-kapotasana-ronald'),
    'eka-pada-raja-kapotasana': one(T + 'eka-pada-raja-kapotasana-ronald'),

    // Finishing sequence
    'urdhva-dhanurasana': one(P + '210328-urdhva-dhanurasana-ronald-richard'),
    'salamba-sarvangasana': one(F + '210608-salamba-sarvangasana-ronald-richard'),
    halasana: one(F + '210615-halasana-ronald-richard'),
    karnapidasana: one(F + '210623-karnapidasana-ronald-richard'),
    'urdhva-padmasana': one(F + '210630-urdhva-padmasana-ronald-richard'),
    pindasana: one(F + '210707-pindasana-ronald-richard'),
    matsyasana: one(F + '210714-matsyasana-ronald-richard'),
    'uttana-padasana': one(F + '210722-uttana-padasana-ronald-richard'),
    sirsasana: [
      ['A', F + '210729-shirshasana-a-ronald-richard'],
      ['B', F + '210805-shirshasana-b-ronald-richard'],
      ['C', F + '210811-shirshasana-c-ronald-richard'],
    ],
    'yoga-mudra': [['Baddha Padmāsana', F + '210818-baddha-padmasana-ronald-richard'], ['Yoga Mudrā', F + '210828-yoga-mudrasana-ronald-richard']],
    padmasana: one(F + '210908-padmasana-ronald-richard'),
    utplutih: one(F + '210608-utplutih-ronald-richard'),
    savasana: one(F + '210608-shavasana-ronald-richard'),
  };

  AB.AYI = {
    home: 'https://ayi.info/en/ashtanga-yoga/practice-series',
    // [{ label, url }] for a posture, or [] if AYI has no matching page.
    linksFor(id) {
      return (LINKS[id] || []).map(([label, path]) => ({ label, url: ROOT + path }));
    },
  };
})();
