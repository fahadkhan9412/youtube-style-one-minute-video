// THE GREAT EMU WAR: a commented 21 s example on a topic the library knows nothing about.
// Shows the three things every new project needs: (1) new props, (2) a dense set, (3) shots tied to words.

// ---------- 1. CAST ----------
const SOLDIER = { hair: 'cap', hc: '#8a7a4a', suit: '#7d7040', tie: '#5b5030', mus: 'thin', seed: 2 };
const MAJOR = { ...SOLDIER, mus: 'big', hank: 1, seed: 5 };
const FARMER = { hair: 'fedora', suit: '#a4543a', mus: 'beard', mc: '#b9a88a', seed: 3 };

// ---------- 2. NEW PROP ----------
// Build props from P/R/C/E with the same dark outline as the characters. Origin = the feet, so placing on ground is easy.
// `run` is a leg phase (pass T*14 to run); `mad` tilts the brow. Emu height is about 430 units at scale 1.
const emu = (x, y, s, t, { run = 0, dir = 1, mad = 0, hat = 0 } = {}) => {
  const bob = run ? Math.abs(Math.sin(run)) * -16 : Math.sin(t * 3 + x) * 3;
  const leg = (o, c) => {
    const a = run ? Math.sin(run + o) * 60 : o ? 34 : -40, lift = run ? Math.max(0, Math.cos(run + o)) * 50 : 0;
    return P(`M${o ? 26 : -26} -150 L${a * 0.5 + 14} ${-80 - lift * 0.5} L${a} ${-lift} l34 0 M${a} ${-lift} l22 -12`, 'none', 12, c);
  };
  const neck = Math.sin(t * 4 + x) * 8;
  return shadow(x, y + 6, 110 * s) + g(x, y, 1, 0, `<g transform="scale(${dir * s} ${s})">` +
    leg(Math.PI, '#3a3029') + `<g transform="translate(0 ${bob})">` +
    P('M-150 -170 C-190 -300 -20 -350 80 -270 C130 -220 90 -130 0 -130 C-60 -120 -120 -130 -150 -170Z', '#6b5646', 7) +
    [0, 1, 2, 3, 4, 5, 6].map((i) => P(`M${-140 + i * 32} ${-160 - (i % 2) * 40} q-24 34 -44 34`, 'none', 5, '#4a3a2e')).join('') +
    P(`M52 -250 C100 -320 60 -380 ${84 + neck} -430 L${116 + neck} -424 C112 -370 140 -310 92 -236Z`, '#8fa3b0', 7) +
    g(108 + neck, -446, 1, 0,
      P('M34 -8 L92 6 L34 20Z', '#3a3a42', 5) + C(0, 0, 42, '#6b5646', 7) + P('M-20 -36 l-14 -26 M-4 -42 l-2 -30 M12 -40 l12 -26', 'none', 6, '#3a3029') +
      C(12, -6, 15, '#fff', 4) + C(17, -5, 6, K, 0) + (mad ? P('M-6 -30 L32 -16', 'none', 8) : '') +
      (hat ? P('M-46 -30 C-46 -90 46 -90 46 -30Z', '#6b6f52', 6) + P('M-58 -28 H58', 'none', 10) : '')) +
    '</g>' + leg(0, K) + '</g>');
};

// ---------- 3. DENSE SET ----------
// Count the layers: sky, sun, clouds, far hills, near hills, farm, windmill, trees, wheat rows, fence, foreground bush.
const windmill = (x, y, s, T) => g(x, y, s, 0, P('M-60 0 L-14 -420 H14 L60 0 M-48 -110 L36 -220 M48 -110 L-36 -220 M-28 -290 L20 -360 M28 -290 L-20 -360', 'none', 9) +
  g(0, -430, 1, T * 60, [0, 1, 2, 3, 4, 5, 6, 7].map((i) => g(0, 0, 1, i * 45, P('M0 0 L-16 -120 H22Z', '#d9d3c8', 4))).join('')) + C(0, -430, 16, '#d3222b', 5));
const gum = (x, y, s) => g(x, y, s, 0, P('M-14 0 C-6 -120 -30 -170 -60 -230 M2 -130 C20 -190 40 -210 70 -250', 'none', 22, '#d9c7a8') +
  [[-80, -260, 74], [0, -300, 84], [84, -270, 70]].map(([a, b, r]) => C(a, b, r, '#7f9a56', 6)).join(''));
const wheat = (y, n, T, h = 90) => Array.from({ length: n }, (_, i) => { const x = -80 + (i * 2100) / n, w = Math.sin(T * 2 + i * 0.6) * 9;
  return P(`M${x} ${y} Q${x + w} ${y - h * 0.6} ${x + w * 2} ${y - h}`, 'none', 5, '#c9952e') + E(x + w * 2, y - h - 14, 8, 20, '#f2c14e', 3.5); }).join('');
const fence = (y) => P(`M-300 ${y - 70} H2300 M-300 ${y - 34} H2300`, 'none', 8, '#8a6a4a') + Array.from({ length: 13 }, (_, i) => R(-60 + i * 170, y - 100, 24, 110, '#a4835c', 4, 5)).join('');
const outback = (T, o = {}) =>
  R(-300, -300, 2600, 1500, o.dusk ? 'url(#sunset)' : 'url(#sky)', 0, 0) + sun(1660, 180) + cloud(260 + T * 10, 170, 1.3) + cloud(900 + T * 8, 110, 1) + cloud(1350 + T * 9, 280, 0.9) +
  P('M-300 700 C0 560 300 600 520 660 C800 540 1100 560 1300 650 C1600 560 1900 580 2300 690 V1200 H-300Z', '#d08a54', 6) +
  P('M-300 770 C200 690 600 730 1000 760 C1400 700 1800 720 2300 760 V1200 H-300Z', '#e0a860', 6) +
  (o.farm === false ? '' : R(1360, 600, 330, 190, '#c4622d', 0, 6) + P('M1330 610 L1525 480 L1720 610Z', '#7a3a24', 6) + R(1480, 680, 90, 110, '#5b2f1c', 0, 5) + R(1390, 650, 60, 54, '#a9d5e6', 0, 5) + R(1600, 650, 60, 54, '#a9d5e6', 0, 5) + windmill(1830, 800, 0.8, T)) +
  gum(130, 800, 0.95) + gum(1130, 780, 0.6) + R(-300, 800, 2600, 500, '#e8bd62', 0, 6) + wheat(850, 60, T, 60) +
  Array.from({ length: 24 }, (_, i) => E(rnd(i) * 2000, 890 + rnd(i + 30) * 200, 16, 6, '#c9952e', 3)).join('');
const near = (T) => wheat(1130, 34, T, 150) + bush(1880, 1140, 0.8, '#7a7a34'); // foreground layer, closest to the lens

// ---------- 4. SHOTS ----------
// Cut ~0.1 s BEFORE the word (so the eye arrives first); pop the sign exactly ON the word, with an fx at the same time.
const C1 = (w, n = 1) => cue(w, n) - 0.1;
let q;

sh(0, (t, d, T) => push(t, d, 1.0, 1.12, 940, 540, outback(T) + fence(900) +
  ch({ ...MAJOR, x: 960, y: 520, s: 1.5, legs: true, m: 'angry', look: [Math.sin(T * 4) * 12, 0], aR: [120, -20, 60, 30], aL: [-150, 240, -20, 20] }, T) +
  ch({ ...SOLDIER, x: 520, y: 620, s: 1.05, legs: true, m: 'angry' }, T) + ch({ ...SOLDIER, x: 1400, y: 620, s: 1.05, flip: 1, legs: true, m: 'angry', seed: 8 }, T) +
  popg(420, 250, pop(T, cue('nineteen')), -6, sign(360, 180, ['1932'], '#d3222b', 124)) + popg(1500, 270, pop(T, cue('war')), 5, sign(420, 180, ['WAR!'], '#d3222b', 124)) + near(T)));
fx('pop', cue('nineteen')); fx('thud', cue('war'));

sh(C1('the enemy'), (t, d, T) => push(t, d, 1.1, 1.3, 960, 520, outback(T) + // reveal joke: the "enemy" is one silly bird in close-up
  emu(800, 1180, 1.85, T, { mad: 1 }) + emu(330, 960, 0.8, T) + emu(1560, 960, 0.8, T, { dir: -1 }) +
  popg(1430, 330, pop(T, cue('birds')), 7, sign(420, 180, ['BIRDS?!'], '#d3222b', 104)) + near(T)));
fx('ding', cue('birds'));

sh(C1('twenty'), (t, d, T) => push(t, d, 1.0, 1.1, 960, 580, outback(T) +
  Array.from({ length: 14 }, (_, i) => emu(((i * 190 + T * 260) % 2500) - 280, 850 + (i % 3) * 70, 0.62 + (i % 3) * 0.14, T, { run: T * 13 + i })).join('') +
  popg(960, 210, pop(T, cue('thousand')), -3, sign(820, 190, ['20,000 EMUS'], '#d3222b', 124)) + near(T)));
fx('run', cue('twenty')); fx('pop', cue('thousand'));

sh(C1('destroying'), (t, d, T) => split( // two views at once: the damage and the victim
  `<g transform="translate(-480 0)">${outback(T, { farm: false })}</g>` + emu(330, 980, 1.35, T, { mad: 1 }) + g(560, 560 + Math.sin(T * 14) * 10, 1.6, 30, P('M0 60 V-20', 'none', 7, '#c9952e') + E(0, -44, 14, 34, '#f2c14e', 5)) + wheat(1120, 26, T, 120),
  `<g transform="translate(960 0)"><g transform="translate(-900 0)">${outback(T)}</g>` + ch({ ...FARMER, x: 470, y: 480, s: 1.7, m: 'shock', sweat: 1, aL: [-150, -20, -70, 40], aR: [150, -20, 70, 40] }, T) + wheat(1130, 26, T, 90) +
  popg(480, 940, pop(T, cue('farms')), -4, sign(560, 160, ['MY WHEAT!'], '#d3222b', 104)) + '</g>', seg(t, 0, 0.3)));
fx('whoosh', C1('destroying')); fx('pop', cue('farms'));

sh(C1('so'), (t, d, T) => push(t, d, 1.0, 1.1, 980, 560, outback(T) + fence(880) + // marching in: legs use a phase, bodies share a rhythm
  [0, 1, 2, 3].map((i) => { const x = 220 + i * 340 + t * 170; return shadow(x, 1070, 110) + ch({ ...(i === 3 ? MAJOR : SOLDIER), x, y: 590, s: 1.1, legs: T * 9 + i * 3.1, m: i === 3 ? 'grin' : 'smile', seed: i + 2, aL: [-120, 240 + Math.sin(T * 9 + i) * 40, -10, 10], aR: [90, 40, 60, 50] }, T); }).join('') +
  popg(960, 190, pop(T, cue('soldiers')), 2, sign(760, 170, ['THE ARMY ARRIVES'], '#2f7d4a', 84)) + near(T)));
fx('run', cue('so')); fx('pop', cue('soldiers'));

sh(C1('ten'), (t, d, T) => push(t, d, 1.0, 1.14, 960, 560, outback(T) + ch({ ...MAJOR, x: 960, y: 420, s: 1.6, m: 'happy', aL: [-210, 60, -30, 50], aR: [210, 60, 30, 50] }, T) +
  [[420, 0], [960, 60], [1500, 0]].map(([x, y], i) => popg(x, 900 + y, pop(T, cue('ten') - 0.05 + i * 0.12), i * 3 - 3, R(-240, -130, 480, 270, '#8a5230', 8, 8) + P('M-240 -50 H240', 'none', 6) + txt(0, 60, 74, 'BULLETS', '#fffaf0', 'ArchivoB') +
    [-180, -120, -60, 0, 60, 120, 180].map((b) => P(`M${b - 18} -130 V-180 Q${b} -232 ${b + 18} -180 V-130Z`, '#e8b83a', 5)).join(''))).join('') +
  popg(960, 175, pop(T, cue('thousand', 2)), -3, sign(520, 170, ['10,000!'], '#d3222b', 124))));
fx('thud', cue('ten')); fx('pop', cue('thousand', 2));

q = cue('fast');
sh(C1('but'), (t, d, T) => push(t, d, 1.05, 1.12, 960, 580, `<g transform="translate(${-((T * 500) % 170)} 0)">${outback(T, { farm: false })}${fence(880)}</g>` + // background scrolls = chase
  emu(1330 + t * 90, 1010, 1.5, T, { run: T * 17, mad: 1 }) + ch({ ...SOLDIER, x: 520 - t * 60, y: 590, s: 1.15, legs: T * 13, rot: 8, m: 'shock', sweat: 1, look: [14, 0], aL: [-150, 180, -10, 40], aR: [200, 60, 20, 50] }, T) +
  [0, 1, 2, 3, 4].map((i) => P(`M${1000 - i * 26} ${560 + i * 90} h${-150 - 60 * Math.sin(T * 20 + i)}`, 'none', 10, '#fffffff0')).join('') + popg(700, 230, pop(T, q), -4, sign(560, 180, ['TOO FAST!'], '#d3222b', 108)) + near(T)));
fx('run', cue('but')); fx('pop', q);

sh(C1('they'), (t, d, T) => push(t, d, 1.2, 1.0, 960, 560, outback(T) + // pull OUT to reveal chaos; a change of camera direction keeps rhythm fresh
  Array.from({ length: 10 }, (_, i) => { const dir = i % 2 ? 1 : -1; return emu(960 + dir * (120 + t * (320 + i * 40)), 830 + (i % 5) * 55, 0.7 + (i % 5) * 0.12, T, { run: T * 15 + i, dir }); }).join('') +
  ch({ ...MAJOR, x: 960, y: 560, s: 1.35, legs: true, m: 'worried', sweat: 1, look: [Math.sin(T * 12) * 16, 0], aL: [-120, -40, -70, 30], aR: [120, -40, 70, 30] }, T) +
  [-1, 1].map((k) => popg(960 + k * 560, 280, pop(T, cue('every') + (k > 0 ? 0.12 : 0)), k * 8, txt(0, 70, 220, '?', '#d3222b'))).join('') + near(T)));
fx('run', cue('they')); fx('pop', cue('every'));

sh(C1('weeks'), (t, d, T) => push(t, d, 1.0, 1.1, 960, 560, outback(T, { dusk: 1 }) + fence(880) +
  [0, 1, 2].map((i) => { const x = 1300 - i * 380 - t * 110; return shadow(x, 1070, 110) + ch({ ...(i === 1 ? MAJOR : SOLDIER), x, y: 600, s: 1.1, flip: 1, legs: T * 6 + i * 2, m: 'sad', look: [0, 10], seed: i + 2, aL: [-100, 290, -10, 10], aR: i === 1 ? [130, 20, 40, 60] : [100, 290, 10, 10], over: i === 1 ? P('M130 60 V-190', 'none', 10, '#8a6a4a') + P('M130 -190 q50 -26 100 0 t90 0 V-90 q-50 20 -95 0 t-95 0Z', '#fff', 6) : '' }, T); }).join('') +
  emu(1700, 1010, 1.15, T, { dir: -1 }) + popg(960, 190, pop(T, cue('gave')), -3, sign(640, 170, ['WE GIVE UP'], '#d3222b', 104)) + near(T)));
fx('pop', cue('gave'));

sh(C1('the emus had'), (t, d, T) => push(t, d, 1.14, 1.0, 960, 560, outback(T, { dusk: 1 }) + // final image: winner's podium, then hold
  emu(480, 1010, 1.05, T) + emu(1440, 1010, 1.05, T, { dir: -1 }) + R(660, 880, 600, 300, '#c9a13b', 8, 8) + emu(930, 890, 1.45, T, { hat: 1, mad: 1 }) +
  Array.from({ length: 26 }, (_, i) => { const p = (T * 0.5 + rnd(i)) % 1; return g(rnd(i + 9) * 1920, p * 1150 - 40, 1, p * 700 + i * 30, R(-12, -8, 24, 16, ['#d3222b', '#ffd84d', '#2f7d4a', '#3a5a9a'][i % 4], 2, 3)); }).join('') +
  near(T) + slam(T, cue('won'), 960, 970, -4, stamp('WINNERS!', 128)))); // stamps go last so nothing covers the text
fx('thud', cue('won') + 0.1); fx('ching', cue('won') + 0.2);
