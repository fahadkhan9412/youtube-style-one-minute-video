// ---------- props ----------
function tower(o = {}) {
  const f = o.f || "url(#iron)",
    lw = o.lw || 5,
    c = o.c || K;
  let s = "";
  const body = "M-14 -900 L14 -900 C24 -640 50 -470 96 -330 L104 -290 L-104 -290 L-96 -330 C-50 -470 -24 -640 -14 -900Z";
  const low = "M-112 -290 L112 -290 L150 -160 L290 0 L172 0 C160 -92 90 -130 0 -130 C-90 -130 -160 -92 -172 0 L-290 0 L-150 -160Z";
  let x = "";
  for (let i = 0; i < 11; i++) {
    const y0 = -870 + i * 52,
      y1 = y0 + 52,
      w = (y) => 14 + Math.pow((y + 900) / 610, 2.1) * 84;
    x += `M${-w(y0)} ${y0} L${w(y1)} ${y1} M${w(y0)} ${y0} L${-w(y1)} ${y1} `;
  }
  for (let i = 0; i < 4; i++) {
    const a = -112 - i * 42,
      b = -60 - i * 30;
    x += `M${a} ${-280 + i * 68} L${b - 20} ${-212 + i * 68} M${b} ${-280 + i * 68} L${a - 36} ${-212 + i * 68} M${-a} ${-280 + i * 68} L${-b + 20} ${-212 + i * 68} M${-b} ${-280 + i * 68} L${-a + 36} ${-212 + i * 68} `;
  }
  s +=
    P("M0 -900 L0 -990", "none", 8, c) +
    P(body, f, lw, c) +
    P(low, f, lw, c) +
    `<path d="${x}" stroke="${c}" stroke-width="3.5" opacity=".55" fill="none"/>` +
    R(-24, -918, 48, 26, f, 4, lw, c) +
    R(-68, -566, 136, 24, f, 4, lw, c) +
    R(-130, -306, 260, 30, f, 4, lw, c) +
    R(-176, -168, 352, 24, f, 4, lw, c) +
    P("M-300 0 L-160 0 M160 0 L300 0", "none", 14, c);
  if (o.rust)
    s += [
      [-20, -420, 26],
      [30, -520, 16],
      [-90, -230, 30],
      [110, -220, 24],
      [-190, -70, 28],
      [210, -60, 34],
      [10, -690, 12],
      [60, -350, 20],
    ]
      .map(
        ([a, b, r]) =>
          `<circle cx="${a}" cy="${b}" r="${r}" fill="#e8772e" opacity=".8"/><circle cx="${a + 6}" cy="${b + 4}" r="${r * 0.5}" fill="#a33d12" opacity=".8"/>`,
      )
      .join("");
  return s;
}
const cloud = (x, y, s) =>
  g(x, y, s, 0, P("M-90 30 C-130 26 -118 -22 -76 -16 C-70 -56 -14 -64 4 -34 C32 -58 82 -34 74 -4 C112 -4 112 30 84 30Z", "#fff", 4));
const house = (x, y, w, h, c, r) =>
  R(x, y - h, w, h, c, 0, 4) +
  P(`M${x - 12} ${y - h} L${x + 20} ${y - h - 60} L${x + w - 20} ${y - h - 60} L${x + w + 12} ${y - h}Z`, r, 4) +
  [0, 1, 2].map((i) => [0, 1].map((j) => R(x + w * (0.14 + 0.28 * i), y - h + 26 + j * 78, w * 0.17, 46, "#a9d5e6", 0, 3)).join("")).join("") +
  R(x + w * 0.7, y - h - 92, 24, 34, "#a4543a", 0, 4);
const paris = (y, o = 1) =>
  `<g opacity="${o}">` +
  [
    [0, 230, 210, "#ecd9b2", "#5d7186"],
    [250, 200, 250, "#e4c9a4", "#6b7f92"],
    [480, 260, 190, "#f2e4c6", "#54687c"],
    [1290, 220, 230, "#ecd9b2", "#5d7186"],
    [1530, 210, 270, "#e4c9a4", "#6b7f92"],
    [1760, 230, 200, "#f2e4c6", "#54687c"],
  ]
    .map((a) => house(a[0], y, a[1], a[2], a[3], a[4]))
    .join("") +
  "</g>";
const tree = (x, y, s) =>
  g(
    x,
    y,
    s,
    0,
    R(-10, -60, 20, 70, "#6b4426", 0, 5) +
      P("M-70 -60 C-120 -90 -90 -150 -60 -150 C-60 -210 50 -220 60 -156 C110 -150 110 -80 66 -60 C30 -44 -40 -44 -70 -60Z", "#3f8a4e", 5) +
      `<path d="M-40 -140 Q-20 -170 10 -170" stroke="#7fc37e" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  );
const sign = (w, h, l, c = "#d3222b", size = 70) => {
  const sz = Math.min(size, (w - 36) / (Math.max(...l.map((x) => x.length)) * 0.6)); // long text shrinks to fit the board
  return `<g data-sign="1">` + R(-w / 2, -h / 2, w, h, "#fffaf0", 10, 7) +
  C(-w / 2 + 18, -h / 2 + 18, 5, "#888", 2) +
  C(w / 2 - 18, -h / 2 + 18, 5, "#888", 2) +
  l.map((x, i) => txt(0, (i - (l.length - 1) / 2) * sz * 1.02 + sz * 0.33, sz, x, c)).join("") + "</g>";
};
const stamp = (l, sz = 110, c = "#d3222b") => {
  const w = l.length * sz * 0.8 + 60;
  return `<g>${R(-w / 2, -sz * 0.72, w, sz * 1.44, "#fffaf0ee", 12, 10, c)}${txt(0, sz * 0.36, sz, l, c, "ArchivoB")}</g>`;
};
const bill = (r = 0) =>
  g(0, 0, 1, r, R(-46, -24, 92, 48, "#9fd49a", 5, 4) + C(0, 0, 14, "#6fb06c", 3) + R(-38, -17, 76, 34, "none", 3, 2, "#3c7a45"));
const cash = (x, y, n, s = 1) =>
  g(
    x,
    y,
    s,
    0,
    Array.from({ length: n }, (_, i) =>
      g(
        rnd(i) * 8 - 4,
        -i * 13,
        1,
        0,
        P("M-60 0 L-40 -16 L60 -16 L44 0Z M-60 0 L44 0 L44 11 L-60 11Z M44 0 L60 -16 L60 -5 L44 11Z", "#9fd49a", 3.5) +
          P("M-14 -15 L4 -15 L-4 1 L-4 11 L-20 11 L-20 0Z", "#fff6d0", 2),
      ),
    ).join(""),
  );
const suitcase = (open, s = 1) =>
  open
    ? P("M-130 -10 L-112 -120 L112 -120 L130 -10Z", "#6a3d20", 6) +
      P("M-108 -20 L-96 -106 L96 -106 L108 -20Z", "#caa06a", 4) +
      [-66, 0, 66].map((x) => cash(x, -4, 4, 0.5)).join("") +
      R(-134, -8, 268, 70, "#8a5230", 10, 6) +
      R(-20, -2, 40, 22, "#ffd84d", 4, 4)
    : P("M-34 -62 Q-34 -92 0 -92 Q34 -92 34 -62", "none", 10) +
      R(-110, -62, 220, 130, "#8a5230", 14, 6) +
      P("M-110 -14 L110 -14", "none", 5) +
      R(-70, -26, 26, 26, "#ffd84d", 4, 4) +
      R(44, -26, 26, 26, "#ffd84d", 4, 4);
const candle = (x, y, t, s = 1) =>
  g(
    x,
    y,
    s,
    0,
    glow(0, -70, 330, flick(t)) +
      R(-46, -70, 92, 80, "#ffe88a66", 12, 5) +
      R(-20, -46, 40, 56, "#fff7dd", 5, 4) +
      P(`M0 -46 C-15 -62 -4 -76 ${Math.sin(t * 9) * 4} -92 C10 -76 14 -60 0 -46Z`, "#ffb52e", 3, "#e8772e"),
  );
const roses = (x, y, s) =>
  g(
    x,
    y,
    s,
    0,
    [
      [-40, 0],
      [0, -10],
      [40, 0],
      [-60, -34],
      [-20, -46],
      [22, -46],
      [62, -34],
      [0, -80],
    ]
      .map(
        ([a, b]) =>
          P(`M${a} ${b} L${a * 0.2} 70`, "none", 4, "#3f8a4e") +
          C(a, b, 24, "#e33b3b", 4) +
          P(`M${a - 9} ${b + 2} q8 -14 16 -2 q-4 12 -12 6`, "none", 3, "#8d1420"),
      )
      .join(""),
  );
const glass = (x, y, s, r = 0) =>
  g(
    x,
    y,
    s,
    r,
    P("M0 0 L0 -70", "none", 7, "#f5efe0") +
      E(0, 2, 32, 7, "#f5efe0", 4) +
      P("M-34 -170 L34 -170 C40 -110 22 -72 0 -70 C-22 -72 -40 -110 -34 -170Z", "#ffffff2a", 4) +
      P("M-35 -128 L35 -128 C32 -92 18 -74 0 -73 C-18 -74 -32 -92 -35 -128Z", "#a51631", 0) +
      P("M-22 -156 Q-28 -120 -18 -100", "none", 5, "#ffffffaa"),
  );
const steak = (x, y) =>
  g(
    x,
    y,
    1,
    0,
    E(0, 0, 120, 24, "#fffaf0", 5) +
      E(0, -3, 86, 15, "none", 2.5, "#b8a888") +
      P("M-48 -8 C-50 -38 50 -38 50 -6 C30 6 -30 6 -48 -8Z", "#7a3018", 5) +
      C(66, -6, 9, "#e33b3b", 3) +
      C(76, 2, 8, "#ffc23d", 3),
  );
const bubble = (w, h, c, dir = 1) =>
  P(
    `M${-w / 2} ${-h / 2 + 30} Q${-w / 2} ${-h / 2} ${-w / 2 + 30} ${-h / 2} L${w / 2 - 30} ${-h / 2} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 30} L${w / 2} ${h / 2 - 30} Q${w / 2} ${h / 2} ${w / 2 - 30} ${h / 2} L${dir * 40 + 26} ${h / 2} L${dir * 90} ${h / 2 + 58} L${dir * 40 - 34} ${h / 2} L${-w / 2 + 30} ${h / 2} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 30}Z`,
    "#fffdf6",
    6,
  ) + c;
const burst = (x, y, p, r = 150, c = "#ffd84d") =>
  p <= 0 || p >= 1
    ? ""
    : Array.from({ length: 10 }, (_, i) => {
        const a = (i * Math.PI) / 5 + 0.2,
          r0 = r * (0.7 + p * 0.7),
          r1 = r0 + r * 0.35 * (1 - p);
        return P(`M${x + Math.cos(a) * r0} ${y + Math.sin(a) * r0} L${x + Math.cos(a) * r1} ${y + Math.sin(a) * r1}`, "none", 9, c);
      }).join("");
const split = (a, b, p) => {
  const e = es(p),
    z = mix(2, 1, e),
    cx = mix(960, 480, e);
  return (
    `<g transform="translate(${cx} 540) scale(${z}) translate(-480 -540)"><g clip-path="url(#cl)">${a}</g></g>` +
    (e <= 0
      ? ""
      : `<g transform="translate(${(1 - e) * 960} 0)"><g clip-path="url(#cr)">${b}</g><path d="M960 -60 V1140" stroke="${K}" stroke-width="7"/></g>`)
  );
};
const popg = (x, y, p, r, c) => (p <= 0 ? "" : g(x, y, p, r, c));
const slam = (t, t0, x, y, r, c) => (t < t0 ? "" : g(x, y, mix(2.6, 1, eo((t - t0) / 0.16)), r, `<g opacity="${cl((t - t0) / 0.08)}">${c}</g>`));
const sun = (x, y) => glow(x, y, 330, 0.95, "gwh") + C(x, y, 62, "#ffee7a", 5);
const wallR = (c = "url(#wood)") =>
  R(-100, -100, 2200, 1300, c, 0, 0) +
  [0, 1, 2, 3, 4, 5, 6, 7].map((i) => R(40 + i * 250, 120, 190, 560, "#00000022", 4, 4, "#120806")).join("") +
  R(-100, 700, 2200, 26, "#5b3322", 0, 4);
// last argument 0 = no Eiffel Tower outside (use it for every story that is not in Paris)
// The Eiffel Tower appears in windows, newspapers, cafes and parks only if shots.js starts with: PARIS = 1;
let PARIS = 0;
const nightwin = (x, y, w, h, t, paris = PARIS) =>
  R(x, y, w, h, "url(#night)", 0, 8, "#7a5a2a") +
  [0, 1, 2, 3, 4, 5, 6, 7, 8]
    .map((i) =>
      C(
        x + 20 + rnd(i) * (w - 40),
        y + 20 + rnd(i + 20) * (h * 0.6),
        2.5 + rnd(i + 9) * 2,
        "#fff",
        0,
        K,
        `opacity="${0.5 + 0.5 * Math.sin(t * 3 + i)}"`,
      ),
    )
    .join("") +
  (paris ? g(x + w * 0.5, y + h - 4, (0.26 * h) / 300, 0, tower({ f: "#1a2148", c: "#0c1230", lw: 6 })) : "") +
  P(`M${x + w / 2} ${y} V${y + h}`, "none", 7, "#7a5a2a") +
  P(
    `M${x - 60} ${y - 30} C${x - 20} ${y + h * 0.4} ${x - 10} ${y + h} ${x - 50} ${y + h + 60} L${x - 110} ${y + h + 60} L${x - 110} ${y - 30}Z M${x + w + 60} ${y - 30} C${x + w + 20} ${y + h * 0.4} ${x + w + 10} ${y + h} ${x + w + 50} ${y + h + 60} L${x + w + 110} ${y + h + 60} L${x + w + 110} ${y - 30}Z`,
    "#a3121f",
    5,
  );
const paper = (w, h, c) => R(-w / 2, -h / 2, w, h, "#f7efdb", 6, 6) + c;
const lines = (x, y, w, n, gp = 20) =>
  Array.from({ length: n }, (_, i) => `<path d="M${x} ${y + i * gp} h${w * (i == n - 1 ? 0.6 : 1)}" stroke="#8d8372" stroke-width="5"/>`).join("");
const chair = (x, y, s = 1) =>
  g(
    x,
    y,
    s,
    0,
    P("M-150 420 L-150 -40 C-150 -130 150 -130 150 -40 L150 420Z", "#8d1420", 7) +
      [-90, -45, 0, 45, 90].map((a) => C(a, -84 + Math.abs(a) * 0.22, 6, "#ffd84d", 2)).join(""),
  );

const bush = (x, y, s, c = "#1f5a33") =>
  `<g filter="url(#b14)">${g(x, y, s, 0, P("M-260 160 C-330 20 -220 -90 -120 -60 C-90 -170 70 -170 100 -70 C200 -110 310 10 260 160Z", c, 8, "#0f2a18"))}</g>`;
const lamp = (x, y, s, on) =>
  g(
    x,
    y,
    s,
    0,
    (on ? glow(0, -420, 230, 0.9) : "") +
      P("M0 0 V-360", "none", 14, "#24242c") +
      P("M-30 0 H30 L16 -30 H-16Z", "#33333d", 5) +
      P("M-30 -430 H30 L20 -360 H-20Z", on ? "#ffe88a" : "#e8f4f4", 6) +
      P("M-38 -430 L0 -470 L38 -430Z", "#33333d", 6),
  );
const bird = (x, y, s, t) =>
  P(
    `M${x - 22 * s} ${y - 10 * s * Math.sin(t * 9)} Q${x - 8 * s} ${y - 8 * s} ${x} ${y} Q${x + 8 * s} ${y - 8 * s} ${x + 22 * s} ${y - 10 * s * Math.sin(t * 9)}`,
    "none",
    5,
  );
const pigeon = (x, y, s, t) =>
  g(
    x,
    y + (Math.sin(t * 7 + x) > 0.6 ? 5 : 0),
    s,
    0,
    P("M-34 0 C-30 -30 6 -34 16 -30 C16 -52 42 -52 42 -34 L52 -30 L41 -26 C36 0 -4 10 -34 0Z", "#8f9bb0", 4) +
      C(33, -38, 3, K, 0) +
      P("M-4 4 V14 M8 4 V14", "none", 4, "#c4622d"),
  );
const cat = (x, y, s, t) =>
  g(
    x,
    y,
    s,
    0,
    P(`M-52 -10 C-90 -10 -80 -60 ${-92 + Math.sin(t * 4) * 8} -66`, "none", 9, "#e8822e") +
      P("M-56 0 C-60 -40 30 -40 40 -20 L44 14 M-44 0 V18 M-20 0 V18 M24 0 V18", "#e8822e", 5) +
      C(50, -32, 22, "#e8822e", 5) +
      P("M34 -48 L36 -66 L48 -53 M54 -53 L66 -64 L67 -44", "#e8822e", 4) +
      C(44, -34, 3, K, 0) +
      C(58, -34, 3, K, 0),
  );
const PAL = [
  ["#ecd9b2", "#5d7186"],
  ["#e4c9a4", "#6b7f92"],
  ["#f2e4c6", "#54687c"],
  ["#e9c4a8", "#7a5a5a"],
  ["#d9d3b8", "#5d7186"],
];
const bld = (x, y, w, h, i, lit) => {
  const [c, r] = PAL[i % 5];
  let s =
    R(x, y - h, w, h, lit ? ["#4a4f78", "#5a4f6a", "#3f5272"][i % 3] : c, 0, 5) +
    P(`M${x - 8} ${y - h} L${x + 16} ${y - h - 64} H${x + w - 16} L${x + w + 8} ${y - h}Z`, lit ? "#242b4a" : r, 5) +
    R(x + w * 0.68, y - h - 100, 26, 40, "#a4543a", 0, 4) +
    R(x + w * 0.38, y - h - 52, w * 0.22, 44, lit ? "#ffdf80" : "#a9d5e6", 3, 4);
  const n = Math.floor((h - 110) / 82);
  for (let j = 0; j < n; j++)
    for (let k = 0; k < 3; k++) {
      const q = lit && rnd(i * 9 + j * 3 + k) > 0.45;
      s +=
        R(x + w * (0.1 + 0.3 * k), y - h + 18 + j * 82, w * 0.19, 52, lit ? (q ? "#ffdf80" : "#28304f") : "#a9d5e6", 0, 3.5) +
        P(`M${x + w * (0.08 + 0.3 * k)} ${y - h + 76 + j * 82} h${w * 0.23}`, "none", 5);
    }
  return (
    s +
    R(x + 8, y - 84, w - 16, 84, lit ? "#2b2433" : "#8a5230", 0, 4) +
    R(x + w * 0.12, y - 62, w * 0.34, 62, lit ? "#ffc64d" : "#cfe9ee", 0, 4) +
    R(x + w * 0.62, y - 66, w * 0.22, 66, "#5b2f1c", 0, 4) +
    P(`M${x} ${y - 84} H${x + w} L${x + w + 6} ${y - 56} H${x - 6}Z`, ["#d3222b", "#2f7d4a", "#c9a13b", "#3a5a9a"][i % 4], 4)
  );
};
const row = (y, lit, off = 0, sc = 1) => {
  let s = "",
    x = -260 + off;
  for (let i = 0; i < 11; i++) {
    const w = (200 + rnd(i + 3) * 60) * sc;
    s += bld(x, y, w, (330 + rnd(i + 11) * 130) * sc, i, lit);
    x += w;
  }
  return s;
};
const folk = [
  { hair: "cap", mus: "big", suit: "#4a5a3a", skin: "skin2" },
  { hair: "ginger", mus: "thin", suit: "#6a3d5a" },
  { hair: "grey", mus: "beard", glasses: 1, suit: "#3a4a6a" },
  { hair: "fedora", suit: "#8a6a3a", mus: "big", skin: "skin3" },
  { hair: "cap", hc: "#8a3d3d", suit: "#2f6b6b", skin: "skin3" },
  { hair: "victor", suit: "#8a4a2a", glasses: 1 },
];
const walker = (i, x, y, s, t, dir = 1, m = "smile") =>
  shadow(x, y + 440 * s, 90 * s, 9) +
  ch(
    {
      ...folk[i % 6],
      x,
      y,
      s,
      flip: dir < 0,
      legs: t * 7 + i * 2,
      m,
      seed: i + 2,
      aL: [-120, 250 + Math.sin(t * 7 + i) * 26, -10, 10],
      aR: [120, 250 - Math.sin(t * 7 + i) * 26, 10, 10],
    },
    t,
  );
const plaza = (T, o = {}) =>
  R(-300, -300, 2600, 1500, "url(#sky)", 0, 0) +
  sun(1700, 170) +
  [
    [200, 150, 1.3],
    [640, 240, 0.9],
    [980, 110, 1],
    [1420, 250, 1.2],
    [1900, 330, 1.1],
  ]
    .map(([x, y, s], i) => cloud(x + T * 8 + i, y, s))
    .join("") +
  `<g opacity=".45">${row(770, 0, -120, 0.8)}</g>` +
  row(850, 0) +
  R(-300, 846, 2600, 34, "#3f8a4e", 14, 5) +
  R(-300, 872, 2600, 60, "#b9b4a4", 0, 5) +
  Array.from({ length: 14 }, (_, i) => P(`M${-60 + i * 150} 874 l-24 56`, "none", 3, "#85806f")).join("") +
  R(-300, 930, 2600, 500, "url(#grass)", 0, 5) +
  lamp(90, 935, 0.95) +
  lamp(1840, 935, 0.95) +
  walker(0, ((T * 95) % 2300) - 150, 640, 0.52, T) +
  walker(1, 2000 - ((T * 80) % 2300), 645, 0.5, T, -1) +
  walker(4, 700 + ((T * 60) % 900), 642, 0.5, T) +
  [0, 1, 2].map((i) => bird(400 + i * 70 + T * 50, 200 + i * 34, 1, T + i)).join("") +
  ((o.tower ?? PARIS) ? shadow(o.tx || 1220, 960, 320, 22) + g(o.tx || 1220, 962, 0.93, 0, tower()) : "") +
  Array.from({ length: 22 }, (_, i) => g(rnd(i) * 2000, 975 + rnd(i + 40) * 120, 1, 0, C(0, 0, 7, ["#fff", "#ffd84d", "#e33b3b"][i % 3], 3))).join(
    "",
  );
const sconce = (x, y, T) =>
  glow(x, y, 260, 0.7 * flick(T + x)) +
  R(x - 34, y - 34, 26, 44, "#ffe88a", 5, 4) +
  R(x + 8, y - 34, 26, 44, "#ffe88a", 5, 4) +
  P(`M${x - 21} ${y + 10} V${y + 32} H${x + 21} V${y + 10} M${x} ${y + 32} V${y + 56}`, "none", 6, "#c9a13b");
const frameP = (x, y, w, h, c) =>
  R(x, y, w, h, "#c9a13b", 4, 6) +
  R(x + 14, y + 14, w - 28, h - 28, "#7fa7a0", 0, 4) +
  (c ||
    P(
      `M${x + 14} ${y + h - 14} L${x + w * 0.4} ${y + h * 0.4} L${x + w * 0.6} ${y + h * 0.65} L${x + w * 0.75} ${y + h * 0.45} L${x + w - 14} ${y + h - 14}Z`,
      "#3f6b4e",
      4,
    ));
const diners = (T) =>
  `<g filter="url(#b6)" opacity=".8">` +
  [
    [700, 2],
    [1240, 1],
  ]
    .map(
      ([x, i]) =>
        ch({ ...folk[i], x: x, y: 520, s: 0.62, m: "smile", seed: i + 4 }, T) +
        ch({ ...folk[i + 3], x: x + 190, y: 525, s: 0.6, flip: 1, m: "happy", seed: i + 7 }, T) +
        R(x - 60, 680, 310, 90, "#d8c08a", 10, 5) +
        glow(x + 95, 650, 150, 0.8),
    )
    .join("") +
  "</g>";
const plant = (x, y, s) =>
  g(
    x,
    y,
    s,
    0,
    [-60, -35, -12, 12, 35, 60].map((a) => P(`M0 0 Q${a * 1.2} -150 ${a * 3} -190 Q${a * 2} -70 0 0Z`, "#2f7d4a", 4)).join("") +
      P("M-50 0 H50 L36 90 H-36Z", "#a4543a", 6),
  );
const resto = (T) =>
  wallR() +
  R(-100, -100, 2200, 90, "#5b3322", 0, 6) +
  nightwin(1560, 130, 300, 440, T) +
  sconce(560, 250, T) +
  sconce(1090, 250, T) +
  frameP(740, 120, 220, 170) +
  frameP(200, 130, 190, 150) +
  diners(T) +
  glow(960, 600, 950, 0.4 * flick(T));
const dine2 = (T, v, p, extra = "", gl = 0) =>
  resto(T) +
  chair(350, 480, 1.6) +
  chair(1580, 480, 1.6) +
  ch(
    { ...VIC, warm: 1, x: 420, y: 440, s: 1.72, look: [14, 2], aL: [-20, 300, -60, 20], aR: gl ? [215, -40, 60, 60, 1] : [170, 195, 0, 60], ...v },
    T,
  ) +
  ch(
    {
      ...POI,
      warm: 1,
      x: 1500,
      y: 450,
      s: 1.72,
      flip: 1,
      look: [14, 2],
      aL: [-20, 300, -60, 20],
      aR: gl ? [215, -34, 60, 60, 1] : [150, 225, 0, 40],
      ...p,
    },
    T,
  ) +
  (gl
    ? glass(825, 385 + Math.sin(T * 3) * 5, 1.35, 8) + glass(1105, 395 + Math.sin(T * 3) * 5, 1.35, -8) + burst(965, 200, (T * 1.3) % 1, 50, "#fff")
    : "") +
  E(960, 960, 880, 120, "url(#cloth)", 8) +
  P("M80 960 L20 1300 H1900 L1840 960 A880 120 0 0 1 80 960Z", "#d8c08a", 8) +
  [260, 640, 1280, 1660].map((x) => P(`M${x} 1060 L${x - 8} 1200`, "none", 5, "#a08a5e")).join("") +
  glow(960, 930, 620, 0.75 * flick(T)) +
  steak(560, 965) +
  steak(1360, 965) +
  roses(960, 745, 1.25) +
  candle(960, 945, T, 1.45) +
  (gl ? "" : glass(745, 960, 1.2) + glass(1185, 960, 1.2)) +
  R(420, 985, 8, 80, "#ddd", 3, 3) +
  R(1500, 985, 8, 80, "#ddd", 3, 3) +
  extra;
const officer = { hair: "kepi", mus: "big", suit: "#24407f", tie: "#141d38" };
const wallp = (c1, c2) =>
  R(-300, -300, 2600, 1500, c1, 0, 0) + Array.from({ length: 20 }, (_, i) => R(-200 + i * 120, -300, 52, 1500, c2, 0, 0)).join("");
const letterP = (s, r, x, y) =>
  g(x, y, s, r, paper(220, 260, txt(0, -86, 24, "OFFICIAL", K, "ArchivoB") + lines(-80, -50, 160, 5, 22) + C(56, 84, 24, "#d3222b", 4)));
const salon = (T) =>
  wallp("#5a2630", "#6a2f3a") +
  R(-100, 640, 2200, 24, "#c9a13b", 0, 5) +
  R(-100, 664, 2200, 300, "#3a161c", 0, 5) +
  sconce(140, 250, T) +
  sconce(1790, 250, T) +
  frameP(270, 90, 230, 180) +
  frameP(1500, 90, 210, 170) +
  glow(960, 60, 900, 0.8 * flick(T)) +
  P("M960 -40 V60 M780 90 Q960 200 1140 90", "none", 10, "#c9a13b") +
  [780, 870, 960, 1050, 1140]
    .map((x, i) => glow(x, [84, 122, 142, 122, 84][i], 70, 0.9, "gwh") + C(x, [84, 122, 142, 122, 84][i], 16, "#fff6cf", 4))
    .join("") +
  plant(90, 820, 1.4) +
  plant(1840, 820, 1.4);
const heads = (T, m, f) =>
  [
    [190, folk[0]],
    [520, folk[1]],
    [1400, folk[2]],
    [1730, POI],
  ]
    .map(([x, o], i) =>
      ch(
        {
          ...o,
          x,
          y: 760,
          s: 1.2,
          flip: x > 960,
          m: i == 3 ? m[1] || m[0] : m[0],
          look: [14, -10],
          seed: i + 2,
          aR: f && i != 3 ? [110, -70 + Math.sin(T * 10 + i) * 16, 60, 30] : 0,
          over:
            f && i != 3
              ? g(
                  112,
                  -120 + Math.sin(T * 10 + i) * 16,
                  1,
                  8,
                  C(0, 0, 46, "#fffaf0", 5) + T1(0, 16, 44, ["$", "$$", "$$$"][i]) + P("M0 46 V80", "none", 9),
                )
              : "",
        },
        T,
      ),
    )
    .join("");
const T1 = (x, y, s, c) => txt(x, y, s, c, "#d3222b");
const desk = (y, c = "#7a4526") =>
  R(-300, y, 2600, 700, c, 0, 8) + [60, 140, 220].map((d) => P(`M-300 ${y + d} H2300`, "none", 3, "#4a281a")).join("");
const pile = (x, y) =>
  [0, 1, 2, 3, 4, 5]
    .map((i) =>
      g(
        x + (rnd(i) - 0.5) * 180,
        y - i * 26,
        1,
        (rnd(i + 5) - 0.5) * 24,
        R(-170, -13, 340, 26, "url(#iron)", 2, 5) + P("M-150 -13 l30 26 l30 -26 l30 26 l30 -26 l30 26 l30 -26 l30 26 l30 -26 l30 26", "none", 3),
      ),
    )
    .join("");

const sunb = (T) =>
  R(-300, -300, 2600, 1500, "#5c0f18", 0, 0) +
  Array.from({ length: 14 }, (_, i) => {
    const a = (i * Math.PI) / 7 + T * 0.12;
    return `<path d="M960 560 L${960 + 1500 * Math.cos(a)} ${560 + 1500 * Math.sin(a)} L${960 + 1500 * Math.cos(a + 0.22)} ${560 + 1500 * Math.sin(a + 0.22)}Z" fill="#8a1a24"/>`;
  }).join("") +
  glow(960, 520, 800, 0.6);
const cafe = (T) =>
  R(-300, -300, 2600, 1500, "#f1d9a8", 0, 0) +
  Array.from({ length: 12 }, (_, i) => P(`M-300 ${230 + i * 60} H2300`, "none", 2.5, "#d9bd86")).join("") +
  R(-300, -60, 2600, 190, "#a3121f", 0, 6) +
  `<g data-bg="1">${txt(960, 112, 100, PARIS ? "CAFÉ DE PARIS" : "CORNER CAFE", "#fffaf0", "Marker")}</g>` +
  Array.from({ length: 14 }, (_, i) => P(`M${-60 + i * 150} 128 h150 q0 60 -75 60 q-75 0 -75 -60Z`, i % 2 ? "#fffaf0" : "#d3222b", 5)).join("") +
  [80, 1240]
    .map(
      (x) =>
        R(x, 260, 600, 400, "#8fc3d4", 6, 9) +
        (PARIS ? `<g opacity=".9">${g(x + 300, 655, 0.4, 0, tower({ lw: 8 }))}</g>` : "") +
        P(`M${x + 150} 260 V660 M${x + 450} 260 V660`, "none", 6),
    )
    .join("") +
  R(780, 240, 360, 680, "#5b2f1c", 8, 8) +
  R(815, 280, 290, 400, "#ffdf80", 6, 6) +
  txt(960, 740, 40, PARIS ? "OUVERT" : "OPEN", "#ffd84d", "ArchivoB") +
  R(-300, 910, 2600, 500, "#b9b4a4", 0, 6) +
  Array.from({ length: 14 }, (_, i) => P(`M${-60 + i * 160} 912 l-50 200`, "none", 3, "#85806f")).join("") +
  plant(740, 840, 1) +
  plant(1180, 840, 1);
const tbl = (x, y, s, T, c) =>
  g(
    x,
    y,
    s,
    0,
    P("M0 0 V230 M-70 240 H70", "none", 14) +
      E(0, 0, 190, 34, "#fffaf0", 7) +
      g(
        50,
        -14,
        0.7,
        0,
        P("M-50 -70 h100 q-4 70 -50 72 q-46 -2 -50 -72Z", "#fffaf0", 6) +
          P("M50 -58 q40 4 0 44", "none", 7) +
          [0, 1]
            .map((i) =>
              P(`M${-15 + i * 30} -90 q${12 * Math.sin(T * 3 + i)} -22 0 -44 q${-12 * Math.sin(T * 3 + i)} -20 0 -40`, "none", 5, "#ffffffcc"),
            )
            .join(""),
      ),
  );
// pic = your own svg (drawn around 0,0 within +-60) as the photo
const news = (x, y, s, T, h, o = "", pic = null) =>
  g(
    x,
    y,
    s,
    Math.sin(T * 2) * 1.2,
    P("M-270 -110 L0 -84 L270 -110 L270 160 L0 186 L-270 160Z", "#f7efdb", 7) +
      P("M0 -84 V186", "none", 5) +
      T1x(-135, -34, 31, h) +
      lines(-240, 10, 210, 7) +
      R(40, -60, 190, 110, "#cfe3e6", 0, 4) +
      (pic !== null ? g(135, 0, 1, 0, pic) : PARIS ? g(135, 48, 0.1, 0, tower({ lw: 16 })) : P("M60 30 L100 -10 L130 12 L205 -44", "none", 8, "#d3222b")) +
      lines(40, 80, 190, 4) +
      P("M-282 40 l30 -10 m-30 24 l32 0 M282 40 l-30 -10 m30 24 l-32 0", "none", 10) +
      o,
  );
const T1x = (x, y, s, c) => txt(x, y, s, c, K, "ArchivoB");
const cloudB =
  "M-300 60 C-380 40 -370 -90 -270 -90 C-250 -190 -80 -200 -20 -150 C60 -210 230 -190 250 -90 C350 -80 350 60 260 80 C200 150 60 140 10 110 C-60 160 -250 150 -300 60Z";
const room = (T) =>
  wallp("#e9cf9c", "#e2c58c") +
  R(560, 90, 360, 430, "#bfe3ea", 6, 9) +
  cloud(740, 190, 0.8) +
  P("M560 460 L660 330 L740 420 L810 310 L920 430 V515 H560Z", "#8fb5a0", 5) +
  P("M740 90 V520", "none", 6) +
  P("M530 70 C580 250 570 400 520 560 H470 V70Z M950 70 C900 250 910 400 960 560 H1010 V70Z", "#c4622d", 6) +
  frameP(60, 110, 200, 160) +
  R(1150, 120, 300, 430, "#8a5230", 4, 6) +
  [0, 1, 2]
    .map((i) =>
      [0, 1, 2, 3, 4].map((j) => R(1168 + j * 54, 136 + i * 138, 44, 120, ["#a3121f", "#2f7d4a", "#3a5a9a", "#c9a13b"][(i + j) % 4], 2, 4)).join(""),
    )
    .join("") +
  lampT(1640, 560) +
  plant(1840, 760, 1.2);
const ny = (T) =>
  R(-300, -300, 2600, 1500, "url(#sunset)", 0, 0) +
  Array.from({ length: 15 }, (_, i) => {
    const w = 120 + rnd(i) * 70,
      h = 360 + rnd(i + 7) * 420,
      x = -120 + i * 145;
    return (
      R(x, 900 - h, w, h, ["#4b3a5e", "#5e4468", "#3f3556"][i % 3], 0, 6) +
      (i % 4 == 1 ? P(`M${x + w / 2 - 24} ${900 - h} L${x + w / 2} ${760 - h} L${x + w / 2 + 24} ${900 - h}Z`, "#5e4468", 6) : "") +
      Array.from({ length: Math.floor(h / 60) }, (_, j) =>
        [0, 1, 2]
          .map((k) => (rnd(i * 31 + j * 7 + k) > 0.4 ? R(x + 14 + k * w * 0.3, 920 - h + j * 56, w * 0.17, 28, "#ffdf80", 0, 2.5) : ""))
          .join(""),
      ).join("")
    );
  }).join("");
function suitcaseRack() {
  return g(260, 40, 0.8, 0, suitcase(0)) + g(1700, 40, 0.8, 0, suitcase(0));
}
function lampT(x, y) {
  return (
    glow(x, y - 60, 260, 0.8) +
    P(`M${x} ${y} V${y + 400}`, "none", 12, "#5b3322") +
    P(`M${x - 60} ${y - 130} H${x + 60} L${x + 95} ${y} H${x - 95}Z`, "#ffdf80", 6)
  );
}
