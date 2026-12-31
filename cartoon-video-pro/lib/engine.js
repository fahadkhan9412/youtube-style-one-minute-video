const W = 1920,
  H = 1080,
  K = "#17110f";
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
  mix = (a, b, p) => a + (b - a) * p;
const es = (p) => {
  p = cl(p);
  return p * p * (3 - 2 * p);
};
const eo = (p) => 1 - Math.pow(1 - cl(p), 3);
const seg = (t, a, b) => cl((t - a) / (b - a));
const pop = (t, t0, d = 0.35) => {
  let p = (t - t0) / d;
  if (p <= 0) return 0;
  if (p >= 1) return 1;
  const c = 2.2;
  return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2);
};
const rnd = (n) => {
  const x = Math.sin(n * 127.1 + 3.3) * 43758.5453;
  return x - Math.floor(x);
};
const g = (x, y, s, r, c) => `<g transform="translate(${x} ${y}) rotate(${r || 0}) scale(${s})">${c}</g>`;
const P = (d, f = "none", w = 5, s = K, e = "") =>
  `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${e}/>`;
const R = (x, y, w, h, f, r = 0, sw = 5, s = K, e = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}" ${e}/>`;
const C = (x, y, r, f, sw = 5, s = K, e = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="${sw}" ${e}/>`;
const E = (x, y, a, b, f, sw = 5, s = K, e = "") =>
  `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${s}" stroke-width="${sw}" ${e}/>`;
const txt = (x, y, s, txt, f = K, font = "Kalam", e = "") =>
  `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" font-family="${font}" text-anchor="middle" ${e}>${txt}</text>`;
const glow = (x, y, r, o = 1, id = "gw") => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})" opacity="${o}"/>`;
const shadow = (x, y, a, b = 14) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#000" opacity=".22"/>`;
const flick = (t) => 0.88 + 0.07 * Math.sin(t * 11) + 0.05 * Math.sin(t * 23.7);
const cam = (z, cx, cy, c) => `<g transform="translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})">${c}</g>`;
const DEFS = `<defs>
<radialGradient id="skin" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#ffe3bd"/><stop offset=".6" stop-color="#f0c496"/><stop offset="1" stop-color="#c98f62"/></radialGradient>
<radialGradient id="skin2" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#ffd9c0"/><stop offset=".6" stop-color="#eeb193"/><stop offset="1" stop-color="#c17e62"/></radialGradient>
<radialGradient id="skin3" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#d9a477"/><stop offset=".6" stop-color="#bd855a"/><stop offset="1" stop-color="#8d5c3a"/></radialGradient>
<radialGradient id="gw"><stop offset="0" stop-color="#ffe88a" stop-opacity=".95"/><stop offset=".3" stop-color="#ffc64d" stop-opacity=".5"/><stop offset="1" stop-color="#ff9a1f" stop-opacity="0"/></radialGradient>
<radialGradient id="gwh"><stop offset="0" stop-color="#fffbe0" stop-opacity=".95"/><stop offset=".35" stop-color="#fff3a8" stop-opacity=".45"/><stop offset="1" stop-color="#fff3a8" stop-opacity="0"/></radialGradient>
<radialGradient id="gr"><stop offset="0" stop-color="#ff4a3a" stop-opacity=".8"/><stop offset="1" stop-color="#ff2a1a" stop-opacity="0"/></radialGradient>
<radialGradient id="gb"><stop offset="0" stop-color="#4a8bff" stop-opacity=".8"/><stop offset="1" stop-color="#2a5aff" stop-opacity="0"/></radialGradient>
<radialGradient id="vg" cx=".5" cy=".5" r=".72"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
<linearGradient id="sky" x2="0" y2="1"><stop offset="0" stop-color="#7cc7d8"/><stop offset="1" stop-color="#e3f6ee"/></linearGradient>
<linearGradient id="sunset" x2="0" y2="1"><stop offset="0" stop-color="#4b2a5e"/><stop offset=".45" stop-color="#d9583f"/><stop offset="1" stop-color="#ffd27a"/></linearGradient>
<linearGradient id="night" x2="0" y2="1"><stop offset="0" stop-color="#0c1230"/><stop offset="1" stop-color="#34427a"/></linearGradient>
<linearGradient id="grass" x2="0" y2="1"><stop offset="0" stop-color="#8ccf62"/><stop offset="1" stop-color="#5a9a45"/></linearGradient>
<linearGradient id="iron" x2="1" y2="0"><stop offset="0" stop-color="#b9744a"/><stop offset=".5" stop-color="#9a5a38"/><stop offset="1" stop-color="#6e3d27"/></linearGradient>
<linearGradient id="wood" x2="0" y2="1"><stop offset="0" stop-color="#4a281a"/><stop offset="1" stop-color="#24120d"/></linearGradient>
<linearGradient id="cloth" x2="0" y2="1"><stop offset="0" stop-color="#fff3c8"/><stop offset="1" stop-color="#bfa777"/></linearGradient>
<filter id="whip" x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation="38 0"/></filter>
<filter id="b6" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="b14" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="14"/></filter>
<clipPath id="cl"><rect width="960" height="1080"/></clipPath><clipPath id="cr"><rect x="963" width="957" height="1080"/></clipPath>
<clipPath id="head"><circle r="120"/></clipPath></defs>`;

// ---------- character ----------
const HAIR = {
  victor: () =>
    P(
      "M-121 -8 C-138 -98 -70 -142 0 -138 C70 -142 138 -98 121 -8 C112 -40 100 -62 78 -70 C30 -52 -40 -58 -82 -72 C-102 -56 -112 -36 -121 -8Z",
      "#1d1a20",
    ) + P("M-60 -108 C-20 -122 30 -122 60 -108", "none", 4, "#5b5566"),
  fedora: () =>
    P(
      "M-120 -20 C-126 -60 -110 -70 -96 -76 L96 -76 C110 -70 126 -60 120 -20 C112 -46 100 -58 84 -62 L-84 -62 C-100 -58 -112 -46 -120 -20Z",
      "#1d1a20",
    ) +
    P("M-92 -82 C-98 -150 -80 -196 -44 -190 C-20 -184 20 -184 44 -190 C80 -196 98 -150 92 -82Z", "#3a3542") +
    P("M-95 -84 C-96 -100 -95 -108 -94 -114 L94 -114 C95 -108 96 -100 95 -84Z", "#d3222b") +
    P("M-172 -66 C-130 -100 130 -100 172 -66 C120 -52 -120 -52 -172 -66Z", "#3a3542"),
  bald: () =>
    P("M-122 14 C-140 -10 -134 -52 -112 -62 C-104 -40 -104 -10 -108 16Z", "#8a5a33") +
    P("M122 14 C140 -10 134 -52 112 -62 C104 -40 104 -10 108 16Z", "#8a5a33") +
    P("M-20 -118 C-14 -146 6 -146 10 -132 M4 -119 C10 -140 28 -140 30 -126", "none", 4, "#8a5a33") +
    `<path d="M-62 -78 C-40 -98 -20 -102 0 -102" stroke="#fff" stroke-width="8" opacity=".55" fill="none" stroke-linecap="round"/>`,
  cap: (c) =>
    P("M-122 -46 C-130 -128 -50 -152 10 -146 C90 -142 130 -100 122 -46 C60 -66 -60 -66 -122 -46Z", c || "#6b6f52") +
    P("M40 -60 C90 -66 150 -50 166 -28 C130 -30 90 -36 44 -38Z", c || "#6b6f52"),
  grey: () =>
    P("M-122 0 C-146 -90 -80 -146 0 -140 C80 -146 146 -90 122 0 C116 -40 90 -80 40 -84 C-20 -76 -90 -70 -122 0Z", "#9a968f") +
    P("M-70 -112 C-50 -120 -20 -122 0 -118", "none", 4, "#6b6660"),
  ginger: () => P("M-122 -6 C-140 -110 -60 -150 10 -140 C90 -146 140 -80 122 -6 C104 -50 70 -76 20 -70 C-40 -50 -100 -60 -122 -6Z", "#c4622d"),
  bob: (c) => // woman, chin-length hair
    P("M-122 70 C-160 10 -150 -100 -80 -136 C-30 -160 60 -156 100 -122 C150 -90 158 10 122 74 C96 66 98 20 100 -26 C60 -34 10 -58 -14 -88 C-30 -50 -70 -30 -100 -22 C-98 20 -96 60 -122 70Z", c || "#d9a441") +
    P("M-60 -118 C-20 -138 40 -136 76 -110", "none", 5, "#f3d08a"),
  bun: (c) => // woman, hair up
    C(10, -160, 46, c || "#5b3420", 6) + P("M-122 -4 C-140 -100 -70 -146 0 -140 C76 -146 140 -96 122 -4 C108 -44 70 -76 6 -84 C-60 -76 -104 -46 -122 -4Z", c || "#5b3420"),
  kepi: () =>
    P("M-108 -56 L-96 -150 C-40 -170 40 -170 96 -150 L108 -56Z", "#1f3a78") +
    P("M-108 -62 L-105 -86 L105 -86 L108 -62Z", "#c9a13b") +
    P("M-112 -56 C-60 -76 60 -76 118 -56 C140 -44 130 -30 110 -36 C50 -52 -50 -52 -112 -40Z", "#141d38") +
    C(0, -118, 16, "#ffd84d", 4),
  conv: () =>
    P("M-120 -30 C-126 -120 -60 -146 0 -146 C60 -146 126 -120 120 -30 C60 -58 -60 -58 -120 -30Z", "#e8e4d8") +
    [-90, -50, -8, 34, 74].map((x) => P(`M${x} -${128 - Math.abs(x) * 0.25} L${x + 4} -54`, "none", 13, "#3b3b46")).join("") +
    P("M-120 -30 C-126 -120 -60 -146 0 -146 C60 -146 126 -120 120 -30 C60 -58 -60 -58 -120 -30Z"),
};
function face(m, t, o) {
  const lx = (o.look || [0, 0])[0],
    ly = (o.look || [0, 0])[1],
    sd = o.seed || 1;
  const bl = (t + sd * 1.37) % 3.1 < 0.12;
  let h = "";
  const ex = [-38 + lx, 46 + lx],
    ey = -2 + ly;
  const eye = (x) =>
    bl ? P(`M${x - 12} ${ey} Q${x} ${ey + 7} ${x + 12} ${ey}`, "none", 6) : E(x, ey, 9, 14, K, 0) + C(x + 3, ey - 5, 3.5, "#fff", 0);
  if (m == "happy") h += ex.map((x) => P(`M${x - 17} ${ey + 8} Q${x} ${ey - 18} ${x + 17} ${ey + 8}`, "none", 7)).join("");
  else if (m == "shock") h += ex.map((x) => C(x, ey, 24, "#fff", 5) + C(x + lx * 0.2, ey, 7, K, 0)).join("");
  else if (m == "sus") h += ex.map((x) => E(x, ey + 4, 9, 8, K, 0) + P(`M${x - 20} ${ey - 4} L${x + 20} ${ey - 4}`, "none", 6)).join("");
  else if (m == "wink") h += eye(ex[0]) + P(`M${ex[1] - 17} ${ey - 2} Q${ex[1]} ${ey + 12} ${ex[1] + 17} ${ey - 2}`, "none", 7);
  else h += ex.map(eye).join("");
  if (o.lash) h += ex.map((x, i) => { const k = i ? 1 : -1; return P(`M${x + k * 9} ${ey - 12} l${k * 13} -9 M${x + k * 11} ${ey - 5} l${k * 14} -3`, "none", 5); }).join("");
  const br = {
    smile: [-42, -44, -46, -42],
    grin: [-52, -40, -36, -54],
    wink: [-58, -54, -32, -32],
    sus: [-46, -28, -30, -50],
    worried: [-34, -54, -54, -34],
    sad: [-32, -50, -50, -32],
    shock: [-58, -66, -66, -58],
    happy: [-46, -52, -52, -46],
    angry: [-50, -28, -28, -50],
  }[m] || [-44, -46, -46, -44];
  h +=
    P(`M${ex[0] - 24} ${br[0] + ly} Q${ex[0]} ${(br[0] + br[1]) / 2 - 8 + ly} ${ex[0] + 22} ${br[1] + ly}`, "none", 7) +
    P(`M${ex[1] - 22} ${br[2] + ly} Q${ex[1]} ${(br[2] + br[3]) / 2 - 8 + ly} ${ex[1] + 24} ${br[3] + ly}`, "none", 7);
  const mx = 4 + lx,
    my = 48 + ly,
    open = o.talk ? Math.abs(Math.sin(t * 13 + sd) * Math.sin(t * 5.3 + sd)) * 0.9 + 0.12 : 0;
  if (o.talk)
    h += P(
      `M${mx - 26} ${my} Q${mx} ${my - 6} ${mx + 28} ${my - 2} Q${mx + 22} ${my + 10 + 34 * open} ${mx} ${my + 10 + 36 * open} Q${mx - 22} ${my + 8 + 30 * open} ${mx - 26} ${my}Z`,
      "#7d1420",
      5,
    );
  else if (m == "grin" || m == "happy")
    h +=
      P(
        `M${mx - 42} ${my - 6} Q${mx} ${my + 4} ${mx + 46} ${my - 12} Q${mx + 36} ${my + 44} ${mx} ${my + 44} Q${mx - 32} ${my + 42} ${mx - 42} ${my - 6}Z`,
        "#7d1420",
        5,
      ) + P(`M${mx - 39} ${my - 5} Q${mx} ${my + 5} ${mx + 43} ${my - 11} L${mx + 37} ${my + 7} Q${mx} ${my + 20} ${mx - 33} ${my + 11}Z`, "#fff", 3);
  else if (m == "shock") h += E(mx, my + 14, 17, 24, "#7d1420", 5);
  else if (m == "worried") h += P(`M${mx - 34} ${my + 12} q11 -14 22 0 t22 0 t22 0`, "none", 6);
  else if (m == "sad" || m == "angry") h += P(`M${mx - 28} ${my + 18} Q${mx} ${my - 8} ${mx + 28} ${my + 18}`, "none", 6);
  else if (m == "sus") h += P(`M${mx - 22} ${my + 10} L${mx + 24} ${my + 4}`, "none", 6);
  else h += P(`M${mx - 30} ${my} Q${mx + 4} ${my + 26} ${mx + 34} ${my - 8}`, "none", 6);
  const mu = o.mus;
  if (mu == "thin")
    h += P(
      `M${mx - 2} ${my - 15} C${mx - 16} ${my - 22} ${mx - 32} ${my - 12} ${mx - 44} ${my - 20} M${mx + 4} ${my - 15} C${mx + 18} ${my - 22} ${mx + 34} ${my - 12} ${mx + 48} ${my - 22}`,
      "none",
      7,
      "#1d1a20",
    );
  if (mu == "big")
    h += P(
      `M${mx} ${my - 20} C${mx - 26} ${my - 38} ${mx - 52} ${my - 10} ${mx - 68} ${my - 16} C${mx - 58} ${my + 12} ${mx - 18} ${my + 8} ${mx} ${my - 6} C${mx + 18} ${my + 8} ${mx + 58} ${my + 12} ${mx + 68} ${my - 16} C${mx + 52} ${my - 10} ${mx + 26} ${my - 38} ${mx} ${my - 20}Z`,
      "#8a5a33",
      4,
    );
  if (mu == "beard")
    h +=
      `<g clip-path="url(#head)">${P("M-122 10 C-90 40 -50 24 -30 26 L36 26 C60 24 94 40 122 10 L122 130 L-122 130Z", o.mc || "#9a968f")}</g>` +
      P(`M${mx - 24} ${my + 8} Q${mx} ${my + 22} ${mx + 26} ${my + 6}`, "none", 6);
  if (o.glasses) h += ex.map((x) => C(x, ey, 30, "#ffffff44", 5)).join("") + P(`M${ex[0] + 30} ${ey} L${ex[1] - 30} ${ey}`, "none", 5);
  if (o.sweat)
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.8 + i * 0.37) % 1;
      h += P(`M${-92 + i * 88} ${-60 + p * 100} q-10 16 0 20 q10 -4 0 -20Z`, "#8fd4ff", 3, "#2a6da0", `opacity="${1 - p * 0.6}"`);
    }
  return h;
}
const SUIT = (c, o) => {
  const v = o.stripes
    ? [-70, -35, 0, 35, 70].map((x) => `<path d="M${x * 0.7} 110 L${x * 1.1} 310" stroke="#ffffff" opacity=".13" stroke-width="3"/>`).join("")
    : "";
  let b = P("M-58 98 C-96 120 -104 200 -108 312 L108 312 C104 200 96 120 58 98Z", c) + v;
  if (o.conv)
    return (
      P("M-58 98 C-96 120 -104 200 -108 312 L108 312 C104 200 96 120 58 98Z", "#e8e4d8") +
      [130, 180, 230, 280]
        .map((y, i) => `<path d="M${-88 - i * 5} ${y + 4} Q0 ${y + 22} ${88 + i * 5} ${y + 4}" stroke="#3b3b46" stroke-width="20" fill="none"/>`)
        .join("") +
      P("M-58 98 C-96 120 -104 200 -108 312 L108 312 C104 200 96 120 58 98Z")
    );
  b +=
    P("M-34 104 L0 210 L34 104Z", "#fbf6ea", 4) +
    (o.bow
      ? P("M0 126 L-26 112 L-26 142Z M0 126 L26 112 L26 142Z", o.tie || "#d3222b", 4)
      : P("M-9 118 L9 118 L13 180 L0 200 L-13 180Z", o.tie || "#d3222b", 4));
  b +=
    P("M-40 100 L-58 160 L-8 226", "none", 5) +
    P("M40 100 L58 160 L8 226", "none", 5) +
    (o.hank ? P("M48 176 l10 -16 l8 12 l12 -10 l2 18Z", "#d3222b", 3) : "") +
    C(0, 250, 5, K, 0) +
    C(0, 280, 5, K, 0);
  return b;
};
function ch(o, t) {
  const sd = o.seed || 1,
    bob = Math.sin(t * 2.6 + sd * 2) * 4 * (o.bob ?? 1),
    tilt = (o.tilt || 0) + Math.sin(t * 1.7 + sd) * 1.6;
  let s = "";
  const arm = (a, side) => {
    if (!a) return "";
    const sx = side * 80,
      sy = 158,
      [hx, hy, bx = 0, by = 40] = a;
    const mx = (sx + hx) / 2 + bx,
      my = (sy + hy) / 2 + by;
    const an = (Math.atan2(hy - my, hx - mx) * 180) / Math.PI;
    return (
      P(`M${sx} ${sy} Q${mx} ${my} ${hx} ${hy}`, "none", 13) + (a[4] ? "" : g(hx, hy, 1, an, P("M0 0 L20 -13 M0 0 L25 0 M0 0 L19 13", "none", 8)))
    );
  };
  if (o.legs !== undefined && o.legs !== false) {
    const r = o.legs;
    const L = (x, ph) => {
      if (r === true) return P(`M${x} 308 L${x} 430 l${x < 0 ? -26 : 26} 0`, "none", 13);
      const a = Math.sin(ph),
        b = Math.cos(ph);
      return P(`M${x} 306 Q${x + a * 50 + 22} ${360 - 10 * b} ${x + a * 92} ${428 - Math.max(0, b) * 62} l26 ${-6 * b}`, "none", 13);
    };
    s += L(-36, r) + L(36, r + Math.PI);
  }
  const front = (o.aL && !o.aLb ? arm(o.aL, -1) : "") + (o.aR && !o.aRb ? arm(o.aR, 1) : "");
  s += (o.aLb ? arm(o.aLb, -1) : "") + (o.aRb ? arm(o.aRb, 1) : "") + SUIT(o.suit || "#2b2833", o);
  const hd =
    C(0, 0, 120, `url(#${o.skin || "skin"})`, 6) +
    `<path d="M-88 72 A114 114 0 0 0 112 -22 A132 132 0 0 1 -88 72Z" fill="#ffe08a" opacity="${o.warm ? 0.75 : 0.4}"/><path d="M-104 -36 A110 110 0 0 0 -70 84 A150 150 0 0 1 -104 -36Z" fill="#8a4a2a" opacity=".22"/>` +
    face(o.m || "smile", t, o) +
    HAIR[o.hair || "victor"](o.hc);
  s += `<g transform="translate(${o.hx || 0} ${bob + (o.hy || 0)}) rotate(${tilt})">${hd}</g>` + front + (o.over || "");
  // data-* attributes are read by the variety audit in render.js, they do not change the picture
  const q = (a) => (a ? a.slice(0, 2).map((v) => Math.round(v / 50)).join("_") : "-");
  const tag = `data-pose="${q(o.aL)}|${q(o.aR)}|${o.legs === true ? "stand" : o.legs ? "walk" : "none"}" data-look="${o.hair || "victor"}/${o.suit || ""}/${o.skin || "skin"}"`;
  return `<g ${tag} transform="translate(${o.x} ${o.y}) scale(${(o.flip ? -1 : 1) * o.s} ${o.s}) rotate(${o.rot || 0})">${s}</g>`;
}
const VIC = { hair: "victor", mus: "thin", suit: "#2b2a3a", stripes: 1, hank: 1, tie: "#d3222b", seed: 1 };
const POI = { hair: "bald", mus: "big", suit: "#7a5230", bow: 1, tie: "#2f6b4f", skin: "skin2", seed: 2.3 };

// ---------- timeline ----------
// push: slow camera move inside a shot. z0->z1 zoom, (cx,cy) the point that stays centred.
const push = (t, d, z0, z1, cx, cy, c) => cam(mix(z0, z1, es(t / d) * 0.7 + 0.3 * cl(t / d)), cx, cy, c);
const SH = [],
  FX = [];
// sh(startSecond, (t,d,T)=>svg)  t = seconds into the shot, d = shot length, T = absolute second
const sh = (t0, f, o = {}) => SH.push([t0, f, o]);
// fx('pop'|'thud'|'whoosh'|'ching'|'ding'|'clang'|'scribble'|'train'|'phone'|'whistle'|'run'|'press', second)
const fx = (type, t, gain = 1) => FX.push({ type, t: +t.toFixed(3), gain });
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
// short words must match exactly ('the' is not 'they'); 4+ letters may match by prefix ('soldier' finds 'soldiers')
const hit = (w, x) => (x.length < 4 ? w === x : w.startsWith(x));
// cue('bribe') = second at which that word is spoken. cue('the tower',2) = 2nd time the phrase occurs. off shifts it.
const cue = (phrase, nth = 1, off = 0) => {
  const p = phrase.split(/\s+/).map(norm);
  let n = 0;
  for (let i = 0; i < WORDS.length; i++)
    if (p.every((x, k) => WORDS[i + k] && hit(norm(WORDS[i + k][0]), x)) && ++n === nth) return WORDS[i][1] + off;
  throw new Error(`cue: "${phrase}" #${nth} is not in words.json. Heard: ${WORDS.map((w) => w[0]).join(" ")}`);
};
// Transitions: sh(start, fn, { cut: 'whip'|'up'|'iris'|'wipe'|'zoom'|'flash'|'none' }). Default 'punch' = tiny zoom kick.
// Use a special one about every 5th-8th cut, when place or time changes. Same transition every time looks cheap.
function frame(T) {
  let i = 0;
  for (let k = 0; k < SH.length; k++) if (T >= SH[k][0] - 1e-6) i = k;
  const body = (j) => {
    const e = SH[j + 1] ? SH[j + 1][0] : DUR;
    return SH[j][1](T - SH[j][0], e - SH[j][0], T);
  };
  const t = T - SH[i][0],
    cut = i ? SH[i][2].cut || "punch" : "none",
    D = 0.3,
    p = es(t / D),
    clip = (id, shape, c) => `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})">${c}</g>`,
    full = '<rect width="1920" height="1080"/>',
    at = (x, y, id, c) => `<g transform="translate(${x} ${y})">${clip(id, full, c)}</g>`;
  let art;
  if (cut === "punch" && t < 0.2) {
    const z = mix(1.09, 1, eo(t / 0.2)),
      r = (i % 2 ? 1 : -1) * mix(1.1, 0, eo(t / 0.2));
    art = `<g transform="translate(960 540) scale(${z * (1 + Math.abs(r) * 0.02)}) rotate(${r}) translate(-960 -540)">${body(i)}</g>`;
  } else if (t >= D || cut === "none" || cut === "punch") art = body(i);
  else if (cut === "whip") art = `<g filter="url(#whip)">${at(-1920 * p, 0, "ta", body(i - 1)) + at(1920 * (1 - p), 0, "tb", body(i))}</g>`;
  else if (cut === "up") art = at(0, -1080 * p, "ta", body(i - 1)) + at(0, 1080 * (1 - p), "tb", body(i));
  else if (cut === "iris") art = body(i - 1) + clip("tb", `<circle cx="960" cy="540" r="${1120 * p}"/>`, body(i)) + C(960, 540, 1120 * p, "none", 16);
  else if (cut === "wipe") {
    const x = mix(-500, 2200, p);
    art = body(i - 1) + clip("tb", `<path d="M-900 0 H${x + 300} L${x} 1080 H-900Z"/>`, body(i)) + P(`M${x + 300} -20 L${x} 1100`, "none", 34, "#d3222b") + P(`M${x + 345} -20 L${x + 45} 1100`, "none", 16, "#fffaf0");
  } else if (cut === "zoom") art = p < 0.5 ? cam(1 + p * 5, 960, 540, body(i - 1)) : cam(mix(1.5, 1, (p - 0.5) * 2), 960, 540, body(i));
  else if (cut === "flash") art = body(i) + `<rect width="1920" height="1080" fill="#fffdf0" opacity="${0.8 * (1 - p)}"/>`;
  else throw new Error("unknown cut: " + cut);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">${DEFS}<rect width="1920" height="1080" fill="#0b0807"/>${art}<rect width="1920" height="1080" fill="url(#vg)"/></svg>`;
}
