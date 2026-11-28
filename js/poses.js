/* Pose definitions for every posture illustration (see js/figures.js for the spec). */
window.AB = window.AB || {};

(function () {
  const STAND = [180, 180, 90];
  const SIT = [90, 90, 0];
  const LOTUS_N = [95, 282, 20];
  const LOTUS_F = [84, 276, 20];
  const FOLDED_BACK = [92, 268, 270]; // knee bent, shin folded back beside the hip
  const KNEE_UP = [40, 172, 90];
  const onHips = { to: ['hip', 3, 0], bend: 270 };
  const floorBeside = (dx = 2) => ({ to: ['floor', dx, 0], bend: 270 });

  const UP = { t: 0, aN: [4, 0], aF: [356, 0], lN: STAND, lF: STAND };
  const FOLD = { t: 150, h: 168, arch: -3, lN: STAND, lF: STAND, aN: { to: ['floor', 8, 0], bend: 90 }, aF: { to: ['floor', 5, 0], bend: 90 } };
  const CHAT = { t: 82, h: 92, lN: [258, 258, 180], lF: [258, 258, 180], aN: [250, 180], aF: [248, 180] };
  const UPDOG = { t: 55, h: 40, arch: 3, lN: [252, 252, 270], lF: [252, 252, 270], aN: [180, 180], aF: [182, 180] };
  const DOWNDOG = { t: 130, h: 140, lN: [210, 210, 90], lF: [212, 212, 90], aN: [130, 130], aF: [132, 132] };
  const CHAIR = { t: 30, h: 25, lN: [125, 205, 90], lF: [123, 205, 90], aN: [20, 20], aF: [18, 18] };
  const WAR1 = { t: 0, aN: [2, 0], aF: [358, 0], lN: [100, 180, 90], lF: [238, 238, 110] };

  AB.POSES = {
    'surya-a': [UP, FOLD, CHAT, UPDOG, DOWNDOG],
    'surya-b': [CHAIR, CHAT, UPDOG, DOWNDOG, WAR1],

    // ---- standing ----
    padangusthasana: { t: 148, h: 165, arch: -3, lN: STAND, lF: STAND, aN: { to: ['toeN', 0, -1], bend: 90 }, aF: { to: ['toeF', 0, -1], bend: 90 } },
    padahastasana: { t: 152, h: 170, arch: -3, lN: STAND, lF: STAND, aN: { to: ['ankleN', 1, 2], bend: 90 }, aF: { to: ['ankleF', 1, 2], bend: 90 } },
    'utthita-trikonasana': { front: true, t: 105, h: 80, lN: [148, 148, 90], lF: [212, 212, 270], aN: { to: ['ankleN', -2, -6], bend: 90 }, aF: [0, 0] },
    'parivrtta-trikonasana': { front: true, t: 112, h: 120, lN: [152, 152, 90], lF: [208, 208, 270], aN: { to: ['toeN', 3, 0], bend: 90 }, aF: [10, 10] },
    'utthita-parsvakonasana': { front: true, t: 125, h: 95, lN: [92, 180, 90], lF: [218, 218, 270], aN: { to: ['ankleN', -3, 0], bend: 90 }, aF: [38, 38] },
    'parivrtta-parsvakonasana': { front: true, t: 118, h: 140, lN: [92, 180, 90], lF: [222, 222, 270], aN: { to: ['ankleN', 4, 0], bend: 90 }, aF: [28, 28] },
    'prasarita-padottanasana': { front: true, t: 180, h: 180, lN: [150, 150, 90], lF: [210, 210, 270], aN: { to: ['floor', 6, 0], bend: 90 }, aF: { to: ['floor', -6, 0], bend: 270 } },
    parsvottanasana: { t: 122, h: 140, arch: -3, lN: [165, 165, 90], lF: [200, 200, 100], aN: { to: ['mid', 4, -4], bend: 0 }, aF: { to: ['mid', 3, -4], bend: 0 } },
    'utthita-hasta-padangusthasana': { t: 0, lN: [90, 90, 20], lF: STAND, aN: { to: ['toeN', 0, 0], bend: 180 }, aF: onHips },
    'ardha-baddha-padmottanasana': { t: 132, h: 150, arch: -3, lN: [160, 330, 30], lF: STAND, aN: { to: ['mid', 3, -4], bend: 0 }, aF: { to: ['floor', 14, 0], bend: 90 } },
    utkatasana: CHAIR,
    virabhadrasana: WAR1,

    // ---- primary seated ----
    dandasana: { t: 0, lN: SIT, lF: SIT, aN: floorBeside(3), aF: floorBeside(2) },
    paschimottanasana: { t: 58, h: 88, arch: -4, lN: SIT, lF: SIT, aN: { to: ['toeN', 1, 0], bend: 0 }, aF: { to: ['toeF', 1, 0], bend: 0 } },
    purvottanasana: { t: 296, h: 230, lN: [116, 116, 160], lF: [116, 116, 160], aN: [180, 180], aF: [182, 180] },
    'ardha-baddha-padma-paschimottanasana': { t: 58, h: 88, arch: -4, lN: LOTUS_N, lF: SIT, aN: { to: ['mid', 0, -5], bend: 0 }, aF: { to: ['toeF', 1, 0], bend: 0 } },
    'tiryang-mukha-eka-pada-paschimottanasana': { t: 58, h: 88, arch: -4, lN: FOLDED_BACK, lF: SIT, aN: { to: ['toeF', 2, 0], bend: 0 }, aF: { to: ['toeF', 1, 0], bend: 0 } },
    'janu-sirsasana': { t: 58, h: 88, arch: -4, lN: [82, 262, 0], lF: SIT, aN: { to: ['toeF', 2, 0], bend: 0 }, aF: { to: ['toeF', 1, 0], bend: 0 } },
    'marichyasana-a': { t: 55, h: 88, arch: -4, lN: KNEE_UP, lF: SIT, aN: { to: ['mid', -2, -5], bend: 180 }, aF: { to: ['mid', -3, -5], bend: 0 } },
    'marichyasana-b': { t: 50, h: 85, arch: -4, lN: KNEE_UP, lF: LOTUS_F, aN: { to: ['mid', -2, -5], bend: 180 }, aF: { to: ['mid', -3, -5], bend: 0 } },
    'marichyasana-c': { t: 0, h: 300, lN: KNEE_UP, lF: SIT, aN: { to: ['kneeN', -2, 4], bend: 90 }, aF: { to: ['hip', -8, 0], bend: 270 } },
    'marichyasana-d': { t: 0, h: 300, lN: KNEE_UP, lF: LOTUS_F, aN: { to: ['kneeN', -2, 4], bend: 90 }, aF: { to: ['hip', -8, 0], bend: 270 } },
    navasana: { t: 330, h: 345, lN: [55, 55, 55], lF: [53, 53, 53], aN: [80, 80], aF: [78, 78] },
    bhujapidasana: { t: 125, h: 115, arch: -3, lN: [65, 140, 120], lF: [62, 140, 120], aN: [178, 180], aF: [176, 180] },
    kurmasana: { t: 91, h: 92, lN: [72, 88, 0], lF: [70, 88, 0], aN: [268, 268], aF: [266, 266] },
    'garbha-pindasana': { t: 340, h: 40, arch: -4, lN: [30, 262, 30], lF: [22, 258, 30], aN: { to: ['head', 4, 3], bend: 90 }, aF: { to: ['head', 3, 3], bend: 90 } },
    kukkutasana: { t: 5, h: 10, lN: [65, 282, 20], lF: [58, 278, 20], aN: [178, 180], aF: [182, 180] },
    'baddha-konasana': { front: true, t: 0, lN: [108, 238, 270], lF: [252, 122, 90], aN: { to: ['ankleN', 1, -1], bend: 90 }, aF: { to: ['ankleF', -1, -1], bend: 270 } },
    'upavistha-konasana': { front: true, t: 0, lN: [95, 95, 0], lF: [265, 265, 0], aN: { to: ['toeN', 0, -2], bend: 0 }, aF: { to: ['toeF', 0, -2], bend: 0 } },
    'supta-konasana': { t: 185, h: 265, lN: [238, 238, 200], lF: [230, 230, 200], aN: { to: ['toeN', 0, 0], bend: 180 }, aF: { to: ['toeF', 0, 0], bend: 180 } },
    'supta-padangusthasana': { t: 270, h: 270, lN: [2, 2, 270], lF: [90, 90, 0], aN: { to: ['toeN', 0, 1], bend: 180 }, aF: { to: ['kneeF', 0, -2], bend: 0 } },
    'ubhaya-padangusthasana': { t: 330, h: 340, lN: [35, 35, 30], lF: [33, 33, 30], aN: { to: ['toeN', 0, 1], bend: 180 }, aF: { to: ['toeF', 0, 1], bend: 180 } },
    'urdhva-mukha-paschimottanasana': { t: 350, h: 25, arch: -2, lN: [12, 12, 300], lF: [10, 10, 300], aN: { to: ['ankleN', 1, 0], bend: 90 }, aF: { to: ['ankleF', 1, 0], bend: 90 } },
    'setu-bandhasana': { t: 248, h: 225, arch: 4, lN: [125, 160, 70], lF: [122, 160, 70], aN: { to: ['mid', 2, -4], bend: 0 }, aF: { to: ['mid', 1, -4], bend: 0 } },

    // ---- intermediate ----
    pasasana: { t: 30, h: 300, lN: [78, 205, 90], lF: [75, 205, 90], aN: { to: ['kneeN', 0, 10], bend: 180 }, aF: { to: ['hip', -6, 0], bend: 270 } },
    krounchasana: { t: 25, h: 40, lN: FOLDED_BACK, lF: [25, 25, 300], aN: { to: ['ankleF', 0, 1], bend: 90 }, aF: { to: ['ankleF', 1, 2], bend: 90 } },
    shalabhasana: { t: 70, h: 62, arch: 2, lN: [284, 284, 280], lF: [282, 282, 280], aN: [262, 264], aF: [260, 262] },
    bhekasana: { t: 76, h: 65, arch: 2, lN: [266, 30, 120], lF: [264, 32, 120], aN: { to: ['ankleN', 2, 0], bend: 0 }, aF: { to: ['ankleF', 2, 0], bend: 0 } },
    dhanurasana: { t: 60, h: 45, arch: 4, lN: [256, 22, 330], lF: [254, 24, 330], aN: { to: ['ankleN', 0, 0], bend: 200 }, aF: { to: ['ankleF', 0, 0], bend: 200 } },
    'parsva-dhanurasana': { t: 75, h: 60, arch: 4, lN: [262, 30, 330], lF: [258, 32, 330], aN: { to: ['ankleN', 0, 0], bend: 200 }, aF: { to: ['ankleF', 0, 0], bend: 200 } },
    ustrasana: { t: 335, h: 255, arch: 5, lN: [178, 270, 270], lF: [176, 270, 270], aN: { to: ['ankleN', 0, -1], bend: 90 }, aF: { to: ['ankleF', 0, -1], bend: 90 } },
    'laghu-vajrasana': { t: 290, h: 205, arch: 7, lN: [200, 272, 270], lF: [198, 272, 270], aN: { to: ['ankleN', 2, 0], bend: 90 }, aF: { to: ['ankleF', 2, 0], bend: 90 } },
    kapotasana: { t: 280, h: 190, arch: 9, lN: [198, 272, 270], lF: [196, 272, 270], aN: { to: ['ankleN', 3, 0], bend: 0 }, aF: { to: ['ankleF', 3, 0], bend: 0 } },
    'supta-vajrasana': { t: 280, h: 205, arch: 6, lN: [108, 282, 20], lF: [100, 278, 20], aN: { to: ['mid', -1, 4], bend: 270 }, aF: { to: ['mid', -2, 4], bend: 270 } },
    bakasana: { t: 112, h: 100, arch: -4, lN: [100, 248, 270], lF: [98, 246, 270], aN: [180, 180], aF: [178, 180] },
    bharadvajasana: { t: 0, h: 300, lN: FOLDED_BACK, lF: LOTUS_F, aN: { to: ['kneeN', 2, -1], bend: 90 }, aF: { to: ['hip', -8, -2], bend: 270 } },
    'ardha-matsyendrasana': { t: 0, h: 300, lN: KNEE_UP, lF: FOLDED_BACK, aN: { to: ['kneeN', 2, 3], bend: 90 }, aF: { to: ['hip', -8, 0], bend: 270 } },
    'eka-pada-sirsasana': { t: 15, h: 20, lN: [12, 262, 270], lF: SIT, aN: { to: ['mid', 8, -3], bend: 180 }, aF: { to: ['mid', 8, -2], bend: 180 } },
    'dwi-pada-sirsasana': { t: 15, h: 30, lN: [18, 258, 270], lF: [14, 255, 270], aN: [175, 180], aF: [178, 180] },
    yoganidrasana: { t: 270, h: 270, lN: [330, 230, 270], lF: [325, 228, 270], aN: { to: ['hip', 0, 3], bend: 180 }, aF: { to: ['hip', -2, 3], bend: 180 } },
    tittibhasana: { t: 60, h: 85, lN: [62, 62, 60], lF: [58, 58, 60], aN: [175, 180], aF: [178, 180] },
    'pincha-mayurasana': { t: 178, h: 150, arch: 3, lN: [2, 2, 20], lF: [0, 0, 20], aN: [178, 90], aF: [176, 90] },
    karandavasana: { t: 150, h: 140, arch: -4, lN: [150, 20, 0], lF: [145, 18, 0], aN: [178, 90], aF: [176, 90] },
    mayurasana: { t: 88, h: 90, lN: [270, 270, 270], lF: [270, 270, 270], aN: [215, 180], aF: [213, 180] },
    nakrasana: CHAT,
    vatayanasana: { t: 0, lN: [160, 182, 90], lF: [178, 272, 270], aN: [60, 330], aF: [55, 330] },
    parighasana: { front: true, t: 62, h: 50, lN: [95, 95, 0], lF: [230, 85, 270], aN: { to: ['kneeN', 3, -2], bend: 90 }, aF: { to: ['toeN', -2, -4], bend: 0 } },
    gomukhasana: { t: 0, lN: [92, 266, 270], lF: [88, 264, 270], aN: [0, 180], aF: [180, 0] },
    'supta-urdhva-pada-vajrasana': { t: 270, h: 280, lN: [30, 280, 20], lF: [100, 90, 0], aN: { to: ['toeN', 0, 0], bend: 0 }, aF: [100, 100] },
    'mukta-hasta-sirsasana': { t: 180, h: 180, lN: [0, 0, 20], lF: [2, 2, 20], aN: [140, 100], aF: [220, 260] },
    'baddha-hasta-sirsasana': { t: 180, h: 180, lN: [0, 0, 20], lF: [2, 2, 20], aN: [160, 270], aF: [200, 90] },

    // ---- advanced A ----
    vasisthasana: { front: true, t: 60, h: 60, lN: [10, 10, 0], lF: [245, 245, 270], aN: { to: ['toeN', 0, 0], bend: 90 }, aF: [180, 180] },
    vishvamitrasana: { front: true, t: 50, h: 40, lN: [78, 78, 60], lF: [238, 238, 270], aN: [15, 15], aF: [180, 180] },
    kasyapasana: { front: true, t: 60, h: 70, lN: [12, 262, 270], lF: [245, 245, 270], aN: [5, 5], aF: [180, 180] },
    chakorasana: { t: 12, h: 20, lN: [14, 262, 270], lF: [72, 72, 50], aN: [178, 180], aF: [182, 180] },
    bhairavasana: { t: 270, h: 270, lN: [320, 230, 270], lF: [90, 90, 0], aN: { to: ['mid', 0, -6], bend: 90 }, aF: { to: ['mid', 1, -6], bend: 90 } },
    skandasana: { t: 150, h: 165, arch: -3, lN: [140, 60, 0], lF: STAND, aN: { to: ['floor', 14, 0], bend: 90 }, aF: { to: ['floor', 11, 0], bend: 90 } },
    durvasasana: { t: 5, h: 15, lN: [18, 262, 270], lF: STAND, aN: { to: ['mid', 9, -3], bend: 180 }, aF: { to: ['mid', 9, -2], bend: 180 } },
    'urdhva-kukkutasana': { t: 45, h: 70, arch: -3, lN: [118, 288, 20], lF: [112, 284, 20], aN: [178, 180], aF: [182, 180] },
    galavasana: { t: 102, h: 95, lN: [112, 262, 0], lF: [282, 282, 270], aN: [180, 180], aF: [178, 180] },
    'eka-pada-bakasana': { t: 110, h: 100, arch: -3, lN: [100, 248, 270], lF: [288, 288, 270], aN: [180, 180], aF: [178, 180] },
    koundinyasana: { t: 92, h: 92, lN: [72, 72, 60], lF: [276, 276, 270], aN: [245, 180], aF: [243, 180] },
    astavakrasana: { t: 96, h: 95, lN: [72, 74, 90], lF: [76, 78, 90], aN: [238, 180], aF: [236, 180] },
    'purna-matsyendrasana': { t: 0, h: 300, lN: KNEE_UP, lF: LOTUS_F, aN: { to: ['kneeN', -2, 4], bend: 90 }, aF: { to: ['hip', -8, 0], bend: 270 } },
    viranchyasana: { t: 8, h: 15, lN: [14, 262, 270], lF: LOTUS_F, aN: { to: ['mid', 9, -3], bend: 180 }, aF: { to: ['mid', 9, -2], bend: 180 } },
    'viparita-dandasana': { t: 228, h: 195, arch: 7, lN: [128, 128, 90], lF: [126, 126, 90], aN: { to: ['floor', -22, 0], bend: 180 }, aF: { to: ['floor', -20, 0], bend: 180 } },
    'eka-pada-viparita-dandasana': { t: 228, h: 195, arch: 7, lN: [8, 8, 20], lF: [128, 128, 90], aN: { to: ['floor', -22, 0], bend: 180 }, aF: { to: ['floor', -20, 0], bend: 180 } },
    'viparita-salabhasana': { t: 182, h: 262, arch: 4, lN: [20, 110, 160], lF: [17, 108, 160], aN: [95, 95], aF: [97, 97] },
    'ganda-bherundasana': { t: 182, h: 262, arch: 4, lN: { to: ['head', 3, 0], bend: 90, ft: 270 }, lF: { to: ['head', 5, 0], bend: 90, ft: 270 }, aN: [140, 180], aF: [142, 180] },
    hanumanasana: { t: 0, lN: [90, 90, 0], lF: [270, 270, 270], aN: [2, 0], aF: [358, 0] },
    'supta-trivikramasana': { t: 270, h: 270, lN: [318, 318, 270], lF: [90, 90, 0], aN: { to: ['ankleN', 0, 1], bend: 180 }, aF: { to: ['ankleN', 1, 2], bend: 180 } },
    dighasana: { t: 90, h: 92, lN: [270, 270, 270], lF: STAND, aN: [90, 90], aF: [92, 92] },
    trivikramasana: { t: 2, h: 10, lN: [358, 358, 0], lF: STAND, aN: { to: ['ankleN', 2, 2], bend: 90 }, aF: onHips },
    natarajasana: { t: 355, h: 330, arch: 4, lN: [290, 10, 320], lF: STAND, aN: { to: ['ankleN', 0, 0], bend: 0 }, aF: { to: ['ankleN', 1, 1], bend: 0 } },
    'raja-kapotasana': { t: 20, h: 300, arch: 5, lN: [266, 15, 330], lF: [264, 17, 330], aN: { to: ['ankleN', 0, 0], bend: 0 }, aF: { to: ['ankleF', 0, 0], bend: 0 } },
    'eka-pada-raja-kapotasana': { t: 345, h: 300, arch: 5, lN: [92, 266, 270], lF: [270, 12, 330], aN: { to: ['ankleF', 0, 0], bend: 0 }, aF: { to: ['ankleF', 1, 1], bend: 0 } },

    // ---- advanced B ----
    'mula-bandhasana': { front: true, t: 0, lN: [120, 245, 200], lF: [240, 115, 160], aN: { to: ['hip', 9, 0], bend: 90 }, aF: { to: ['hip', -9, 0], bend: 270 } },
    nahusasana: { t: 15, h: 10, lN: [98, 180, 90], lF: [240, 240, 120], aN: [40, 40], aF: [38, 38] },
    vrschikasana: { t: 178, h: 150, arch: 6, lN: [320, 230, 200], lF: [316, 228, 200], aN: [178, 90], aF: [176, 90] },
    shayanasana: { t: 178, h: 150, arch: 3, lN: [330, 270, 270], lF: [326, 268, 270], aN: [178, 90], aF: [176, 90] },
    buddhasana: { t: 10, h: 15, lN: [25, 250, 270], lF: SIT, aN: { to: ['mid', -4, -2], bend: 180 }, aF: { to: ['mid', -5, -2], bend: 180 } },
    kapilasana: { t: 60, h: 85, arch: -4, lN: [30, 245, 270], lF: SIT, aN: { to: ['toeF', 1, 0], bend: 0 }, aF: { to: ['toeF', 2, 0], bend: 0 } },
    'akarna-dhanurasana': { t: 5, h: 10, lN: [30, 310, 300], lF: SIT, aN: { to: ['toeN', 0, 0], bend: 270 }, aF: { to: ['toeF', 0, 0], bend: 180 } },
    'padangushtha-dhanurasana': { t: 50, h: 20, arch: 6, lN: [258, 12, 340], lF: [256, 14, 340], aN: { to: ['toeN', 0, 0], bend: 90 }, aF: { to: ['toeF', 0, 0], bend: 90 } },
    'marichyasana-e-h': { t: 0, h: 300, lN: KNEE_UP, lF: LOTUS_F, aN: { to: ['kneeN', -2, 4], bend: 90 }, aF: { to: ['hip', -8, 0], bend: 270 } },
    'tadasana-b': { t: 0, lN: [170, 190, 60], lF: [178, 270, 270], aN: { to: ['mid', 8, -2], bend: 180 }, aF: { to: ['mid', 8, -1], bend: 180 } },
    samanasana: { t: 345, h: 355, lN: [60, 280, 20], lF: [55, 276, 20], aN: [100, 100], aF: [98, 98] },
    'parshva-bakasana': { t: 108, h: 95, arch: -3, lN: [82, 200, 270], lF: [78, 198, 270], aN: [180, 180], aF: [178, 180] },
    'punga-kukkutasana': { t: 100, h: 92, lN: [85, 282, 20], lF: [80, 278, 20], aN: [180, 180], aF: [178, 180] },
    'eka-pada-dhanurasana': { t: 60, h: 45, arch: 4, lN: [256, 22, 330], lF: [272, 272, 270], aN: { to: ['ankleN', 0, 0], bend: 200 }, aF: [80, 80] },
    'eka-pada-kapotasana': { t: 345, h: 300, arch: 5, lN: [92, 266, 270], lF: [270, 12, 330], aN: { to: ['ankleF', 0, 0], bend: 0 }, aF: { to: ['ankleF', 1, 1], bend: 0 } },
    paryangasana: { t: 272, h: 205, arch: 4, lN: [92, 270, 270], lF: [90, 270, 270], aN: [300, 300], aF: [298, 298] },
    parivrttasana: { t: 0, h: 300, lN: FOLDED_BACK, lF: SIT, aN: { to: ['toeF', 0, 0], bend: 0 }, aF: { to: ['hip', -8, 0], bend: 270 } },
    'yoni-dandasana': { t: 0, lN: [100, 245, 200], lF: [96, 245, 200], aN: [182, 180], aF: [180, 180] },
    'yoga-dandasana': { t: 0, lN: [80, 330, 20], lF: SIT, aN: { to: ['ankleN', 1, 0], bend: 90 }, aF: { to: ['hip', -6, 0], bend: 270 } },
    'bhuja-dandasana': { t: 70, h: 90, lN: [75, 75, 70], lF: [72, 72, 70], aN: [178, 180], aF: [180, 180] },
    'parshva-dandasana': { front: true, t: 65, h: 65, lN: [245, 245, 270], lF: [242, 242, 270], aN: [10, 10], aF: [180, 180] },
    'urdhva-dandasana': { t: 180, h: 180, lN: [90, 90, 20], lF: [92, 92, 20], aN: [150, 250], aF: [210, 110] },
    'adho-dandasana': { t: 180, h: 180, lN: [125, 125, 20], lF: [127, 127, 20], aN: [150, 250], aF: [210, 110] },
    'sama-konasana': { front: true, t: 0, lN: [90, 90, 0], lF: [270, 270, 0], aN: [80, 80], aF: [280, 280] },
    omkarasana: { t: 5, h: 15, lN: [18, 262, 270], lF: [100, 180, 90], aN: { to: ['mid', 9, -3], bend: 180 }, aF: { to: ['mid', 9, -2], bend: 180 } },

    // ---- optional extras ----
    'adho-mukha-vrksasana': { t: 172, h: 150, arch: 3, lN: [14, 14, 40], lF: [348, 348, 330], aN: [190, 182], aF: [192, 182] },
    'tic-tacs': [
      { t: 238, h: 200, arch: 7, lN: [140, 180, 90], lF: [138, 180, 90], aN: { to: ['floor', -36, 0], bend: 270 }, aF: { to: ['floor', -34, 0], bend: 270 } },
      { t: 180, h: 185, arch: 3, lN: [20, 20, 30], lF: [340, 340, 330], aN: [180, 180], aF: [182, 180] },
      { t: 0, aN: [4, 0], aF: [356, 0], lN: STAND, lF: STAND },
    ],

    // ---- press prep (Handstand Factory) ----
    'hf-scap-pike': { t: 150, h: 165, arch: -2, lN: STAND, lF: STAND, aN: { to: ['floor', 16, 0], bend: 90 }, aF: { to: ['floor', 14, 0], bend: 90 } },
    'hf-wall-rom-press': [
      { t: 176, h: 160, lN: [4, 4, 20], lF: [2, 2, 20], aN: [182, 180], aF: [184, 180] },
      { t: 160, h: 150, lN: [75, 75, 70], lF: [72, 72, 70], aN: [186, 182], aF: [188, 182] },
    ],
    'hf-wall-tuck-slides': { t: 176, h: 160, lN: [150, 20, 0], lF: [148, 18, 0], aN: [182, 180], aF: [184, 180] },
    'hf-press-lean': { t: 160, h: 145, lN: [200, 200, 90], lF: [198, 198, 90], aN: { to: ['floor', 4, 0], bend: 90 }, aF: { to: ['floor', 2, 0], bend: 90 } },
    'hf-side-leg-lifts': { front: true, t: 0, lN: STAND, lF: [245, 245, 270], aN: [150, 150], aF: [210, 210] },
    'hf-straddle-jefferson': { front: true, t: 180, h: 180, lN: [150, 150, 90], lF: [210, 210, 270], aN: [180, 180], aF: [180, 180] },

    // ---- Vinyasa Krama (Ramaswami) ----
    'vk-samasthiti': { t: 0, lN: STAND, lF: STAND, aN: [178, 178], aF: [182, 182] },
    'vk-hasta-vinyasa': [{ t: 0, lN: STAND, lF: STAND, aN: [90, 90], aF: [88, 88] }, UP],
    'vk-parsva-bhangi': { front: true, t: 342, h: 336, lN: STAND, lF: STAND, aN: [330, 322], aF: [338, 330] },
    'vk-ardha-uttanasana': { t: 90, h: 95, lN: STAND, lF: STAND, aN: { to: ['kneeN', 3, -2], bend: 90 }, aF: { to: ['kneeF', 3, -2], bend: 90 } },
    'vk-uttanasana': FOLD,
    'vk-ardha-utkatasana': { t: 25, h: 15, lN: [140, 205, 90], lF: [138, 205, 90], aN: [85, 85], aF: [83, 83] },
    'vk-malasana': { t: 25, h: 10, arch: -2, lN: [70, 200, 90], lF: [68, 200, 90], aN: { to: ['kneeN', -2, -4], bend: 180 }, aF: { to: ['kneeF', -2, -4], bend: 180 } },
    'vk-tadasana': { t: 0, aN: [4, 0], aF: [356, 0], lN: [180, 180, 140], lF: [180, 180, 140] },
    'vk-mahamudra': { t: 35, h: 75, lN: [82, 262, 0], lF: SIT, aN: { to: ['toeF', 1, 0], bend: 0 }, aF: { to: ['toeF', 0, 0], bend: 0 } },
    'vk-chatushpada-pitham': { t: 270, h: 240, lN: [90, 180, 90], lF: [92, 180, 90], aN: [180, 180], aF: [182, 180] },
    'vk-siddhasana': { t: 0, lN: [95, 262, 20], lF: [85, 258, 20], aN: { to: ['kneeN', -4, -3], bend: 180 }, aF: { to: ['kneeF', -4, -3], bend: 180 } },
    'vk-vrksasana': { t: 0, aN: [4, 0], aF: [356, 0], lN: STAND, lF: [125, 250, 270] },
    'vk-tatakamudra': { t: 270, h: 270, lN: [90, 90, 20], lF: [90, 90, 30], aN: [275, 272], aF: [277, 272] },
    'vk-jathara-parivritti': { t: 270, h: 270, lN: [55, 150, 90], lF: [52, 150, 90], aN: [262, 262], aF: [264, 264] },
    'vk-apanasana': { t: 270, h: 270, lN: [325, 80, 20], lF: [322, 80, 20], aN: { to: ['kneeN', 1, 1], bend: 0 }, aF: { to: ['kneeF', 1, 1], bend: 0 } },
    'vk-dvipada-pitham': { t: 250, h: 222, arch: 3, lN: [120, 180, 90], lF: [118, 180, 90], aN: [268, 270], aF: [270, 270] },
    'vk-urdhva-prasarita-padasana': { t: 270, h: 270, lN: [2, 2, 270], lF: [0, 0, 270], aN: [275, 272], aF: [277, 272] },
    'vk-makarasana': { t: 90, h: 92, lN: [272, 272, 0], lF: [270, 270, 0], aN: [150, 250], aF: [152, 252] },
    'vk-bhujangasana': { t: 60, h: 45, arch: 4, lN: [272, 272, 0], lF: [270, 270, 0], aN: { to: ['floor', 22, 0], bend: 270 }, aF: { to: ['floor', 20, 0], bend: 270 } },
    'vk-vajrasana': [{ t: 0, lN: [90, 268, 270], lF: [88, 268, 270], aN: [4, 0], aF: [356, 0] }, { t: 100, h: 135, arch: -3, lN: [95, 268, 270], lF: [93, 268, 270], aN: [262, 270], aF: [260, 270] }],
    'vk-virasana': { t: 0, lN: [90, 268, 270], lF: [88, 268, 270], aN: { to: ['kneeN', -6, -2], bend: 180 }, aF: { to: ['kneeF', -6, -2], bend: 180 } },

    // ---- Pranayama: seated ----
    'pr-kapalabhati': { t: 0, lN: LOTUS_N, lF: LOTUS_F, aN: { to: ['kneeN', -4, -3], bend: 180 }, aF: { to: ['kneeF', -4, -3], bend: 180 } },
    'pr-ujjayi': { t: 0, lN: LOTUS_N, lF: LOTUS_F, aN: { to: ['kneeN', -4, -3], bend: 180 }, aF: { to: ['kneeF', -4, -3], bend: 180 } },
    'pr-nadi-shodhana': { t: 0, lN: LOTUS_N, lF: LOTUS_F, aN: { to: ['head', 2, 1], bend: 120 }, aF: { to: ['kneeF', -4, -3], bend: 180 } },
    'pr-viloma-ujjayi': { t: 0, lN: LOTUS_N, lF: LOTUS_F, aN: { to: ['head', 2, 1], bend: 120 }, aF: { to: ['kneeF', -4, -3], bend: 180 } },
    'pr-sitali': { t: 0, h: 10, lN: [95, 262, 20], lF: [85, 258, 20], aN: { to: ['kneeN', -4, -3], bend: 180 }, aF: { to: ['kneeF', -4, -3], bend: 180 } },
    'pr-bandhas': { t: 2, h: 40, lN: LOTUS_N, lF: LOTUS_F, aN: { to: ['kneeN', -2, -2], bend: 180 }, aF: { to: ['kneeF', -2, -2], bend: 180 } },

    // ---- finishing ----
    'urdhva-dhanurasana': { t: 238, h: 200, arch: 7, lN: [140, 180, 90], lF: [138, 180, 90], aN: { to: ['floor', -36, 0], bend: 270 }, aF: { to: ['floor', -34, 0], bend: 270 } },
    'salamba-sarvangasana': { t: 180, h: 270, lN: [0, 0, 20], lF: [2, 2, 20], aN: [265, 30], aF: [263, 30] },
    halasana: { t: 185, h: 265, lN: [235, 235, 200], lF: [233, 233, 200], aN: [92, 92], aF: [94, 94] },
    karnapidasana: { t: 188, h: 265, arch: -3, lN: [205, 262, 270], lF: [203, 262, 270], aN: [92, 92], aF: [94, 94] },
    'urdhva-padmasana': { t: 180, h: 270, lN: [12, 275, 20], lF: [5, 270, 20], aN: { to: ['kneeN', 0, 0], bend: 90 }, aF: { to: ['kneeF', 0, 0], bend: 90 } },
    pindasana: { t: 185, h: 270, arch: -3, lN: [235, 110, 20], lF: [230, 108, 20], aN: { to: ['kneeN', 1, 2], bend: 90 }, aF: { to: ['kneeF', 1, 2], bend: 90 } },
    matsyasana: { t: 275, h: 205, arch: 5, lN: [92, 282, 20], lF: [86, 278, 20], aN: { to: ['ankleN', 0, 0], bend: 180 }, aF: { to: ['ankleF', 0, 0], bend: 180 } },
    'uttana-padasana': { t: 275, h: 205, arch: 5, lN: [62, 62, 62], lF: [60, 60, 60], aN: [62, 62], aF: [60, 60] },
    sirsasana: { t: 180, h: 180, lN: [0, 0, 20], lF: [2, 2, 20], aN: [150, 250], aF: [210, 110] },
    balasana: { t: 100, h: 135, arch: -3, lN: [95, 268, 270], lF: [93, 268, 270], aN: [262, 270], aF: [260, 270] },
    'yoga-mudra': { t: 98, h: 125, arch: -4, lN: LOTUS_N, lF: LOTUS_F, aN: { to: ['mid', -1, -5], bend: 0 }, aF: { to: ['mid', -2, -5], bend: 0 } },
    padmasana: { t: 0, lN: LOTUS_N, lF: LOTUS_F, aN: { to: ['kneeN', -4, -3], bend: 180 }, aF: { to: ['kneeF', -4, -3], bend: 180 } },
    utplutih: { t: 0, lN: [80, 282, 20], lF: [72, 276, 20], aN: [172, 180], aF: [175, 180] },
    savasana: { t: 270, h: 270, lN: [90, 90, 20], lF: [90, 90, 30], aN: [93, 93], aF: [95, 95] },
    sukhasana: { t: 0, lN: [95, 262, 20], lF: [85, 258, 20], aN: { to: ['kneeN', -4, -3], bend: 180 }, aF: { to: ['kneeF', -4, -3], bend: 180 } },
    'viparita-karani': { t: 270, h: 270, lN: [0, 0, 90], lF: [2, 2, 90], aN: [265, 265], aF: [263, 263] },
  };
})();
