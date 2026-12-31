// MOTION KIT: acting, kinetic text, data, weather and transitions. All pure functions of time.
// ---------- keyframes and acting ----------
// key(T, [[1.0, 0], [1.5, 200], [2, 80]]) -> eased value. Values may be numbers or arrays of numbers.
const key = (T, k, ease = es) => {
  if (T <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++)
    if (T < k[i][0]) {
      const p = ease(seg(T, k[i - 1][0], k[i][0])),
        a = k[i - 1][1],
        b = k[i][1];
      return Array.isArray(a) ? a.map((v, j) => mix(v, b[j], p)) : mix(a, b, p);
    }
  return k.at(-1)[1];
};
// Arm poses: [left arm, right arm], each [handX, handY, bendX, bendY] from the head centre.
const POSES = {
  rest: [[-122, 262, -22, 6], [122, 262, 22, 6]],
  point: [[-122, 262, -22, 6], [262, 70, 10, 30]],
  pointUp: [[-122, 262, -22, 6], [150, -110, 60, 40]],
  hips: [[-92, 236, -96, 20], [92, 236, 96, 20]],
  shrug: [[-208, 96, -10, 80], [208, 96, 10, 80]],
  cheer: [[-178, -90, -60, 60], [178, -90, 60, 60]],
  think: [[40, 236, -90, 60], [34, 104, 110, 60]],
  offer: [[-122, 262, -22, 6], [240, 170, 20, 50]],
  hold: [[-62, 214, -90, 40], [62, 214, 90, 40]],
  lift: [[-120, -150, -90, 40], [120, -150, 90, 40]],
  belly: [[-40, 250, -110, 10], [40, 250, 110, 10]],
  head: [[-96, -86, -120, 40], [96, -86, 120, 40]],
  mouth: [[-122, 262, -22, 6], [26, 62, 110, 80]],
  fists: [[-150, 96, -60, 80], [150, 96, 60, 80]],
};
// act(T, [[1.0,'rest'],[1.6,'point']]) -> {aL,aR}: snaps into each pose with a small overshoot, like hand animation.
const act = (T, k) => {
  const arr = (n) => (typeof n === "string" ? POSES[n] : n);
  let i = 0;
  while (i + 1 < k.length && T >= k[i + 1][0]) i++;
  const b = arr(k[i][1]),
    a = i ? arr(k[i - 1][1]) : b,
    p = i ? pop(T, k[i][0] - 0.001, 0.28) : 1;
  const L = [0, 1].map((s) => a[s].map((v, j) => mix(v, b[s][j], p)));
  return { aL: L[0], aR: L[1] };
};
// walk(T, t0, t1, x0, x1) -> {x, y offset, legs, flip, rot}. Spread into ch(): {...VIC, ...walk(...), y: 560 + w.dy}
const walk = (T, t0, t1, x0, x1, rate = 11) => {
  const p = seg(T, t0, t1),
    on = p > 0 && p < 1;
  return { x: mix(x0, x1, p), legs: on ? (T - t0) * rate : true, flip: x1 < x0 ? 1 : 0, rot: on ? 3 : 0, dy: on ? -Math.abs(Math.sin((T - t0) * rate)) * 12 : 0 };
};
const shake = (T, t0, amp, c, d = 0.5) => {
  const k = T < t0 ? 0 : Math.max(0, 1 - (T - t0) / d) * amp;
  return `<g transform="translate(${Math.sin(T * 91) * k} ${Math.cos(T * 77) * k})">${c}</g>`;
};
// parallax(p, 200, [[0.2, sky], [0.6, houses], [1.4, bushes]]): layers slide at different speeds, p = 0..1
const parallax = (p, dist, layers) => layers.map(([k, c]) => `<g transform="translate(${-p * dist * k} 0)">${c}</g>`).join("");

// ---------- kinetic text ----------
// says(T, x, y, size, [['FIX', t1], ['THEM', t2]]): words punch in one by one on their spoken time
const says = (T, x, y, sz, list, o = {}) => {
  const w = list.map(([s]) => s.length * sz * 0.72 + sz * 0.32),
    all = w.reduce((a, b) => a + b, 0);
  let cx = x - all / 2;
  return list
    .map(([s, t, c], i) => {
      cx += w[i];
      const p = pop(T, t, 0.26);
      return p <= 0 ? "" : g(cx - w[i] / 2, y, mix(1.9, 1, cl(p)) * (p > 1 ? p : 1), (i % 2 ? 1 : -1) * (o.tilt ?? 2), ink(0, sz * 0.36, sz, s, c || o.c || "#fffaf0"));
    })
    .join("");
};
const ink = (x, y, s, t, f = "#fffaf0", font = "ArchivoB") =>
  txt(x, y, s, t, f, font, `stroke="${K}" stroke-width="${s * 0.16}" stroke-linejoin="round" paint-order="stroke"`);
// tally: number that races from a to b. fmt example: v => '$' + v.toLocaleString('en-US')
const tally = (T, t0, t1, a, b, x, y, s, fmt = (v) => v, c = "#ffd84d") =>
  T < t0 ? "" : g(x, y, T < t1 ? 1 : 1 + 0.18 * Math.max(0, 1 - (T - t1) / 0.25), 0, ink(0, s * 0.36, s, fmt(Math.round(mix(a, b, eo(seg(T, t0, t1))))), c));
// nameCard: ribbon that slides in with a name and a line under it
const nameCard = (T, t0, x, y, name, sub, c = "#d3222b", dir = 1) => {
  const p = pop(T, t0, 0.4),
    q = pop(T, t0 + 0.14, 0.35),
    w = name.length * 58 + 90;
  return p <= 0
    ? ""
    : g(x - dir * (1 - p) * 900, y, 1, -2 * dir, P(`M${-w / 2} -62 H${w / 2} L${w / 2 + 34 * dir} 0 L${w / 2} 62 H${-w / 2} L${-w / 2 + 34 * dir} 0Z`, c, 8) + txt(0, 30, 84, name, "#fffaf0", "ArchivoB")) +
        (q <= 0 ? "" : g(x + dir * (1 - q) * 700, y + 100, 1, -2 * dir, R(-sub.length * 13 - 30, -36, sub.length * 26 + 60, 72, "#fffaf0", 6, 6) + txt(0, 15, 46, sub)));
};
// headline: newspaper spins in and lands
const headline = (T, t0, x, y, s, name, title, pic = "") => {
  const p = seg(T, t0, t0 + 0.45);
  return p <= 0 ? "" : g(x, y, s * mix(0.1, 1, eo(p)), mix(-560, -6, eo(p)), R(-330, -400, 660, 800, "#f7efdb", 4, 8) + txt(0, -318, 62, name, K, "ArchivoB") + P("M-300 -290 H300 M-300 -276 H300", "none", 4) +
    title.map((l, i) => txt(0, -190 + i * 92, 88, l, K, "ArchivoB")).join("") + g(-150, 60 + title.length * 40, 1, 0, R(-140, -110, 280, 220, "#d8cdb0", 0, 5) + pic) + lines(20, -40 + title.length * 46, 280, 8, 26) + lines(-290, 220 + title.length * 40, 590, 3, 26));
};
const typeOn = (T, t0, s, cps = 26) => s.slice(0, Math.max(0, Math.floor((T - t0) * cps)));
// draw: a line that draws itself, p = 0..1. Good for routes, graphs, underlines, circles round a detail
const draw = (d, p, w = 10, c = "#d3222b") => (p <= 0 ? "" : `<path d="${d}" pathLength="100" stroke-dasharray="${cl(p) * 100} 200" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`);
const ring = (T, t0, x, y, rx, ry, c) => draw(`M${x + rx} ${y - 10} C${x + rx} ${y + ry * 1.3} ${x - rx} ${y + ry * 1.3} ${x - rx} ${y} C${x - rx} ${y - ry * 1.35} ${x + rx} ${y - ry * 1.3} ${x + rx + 16} ${y + 24}`, seg(T, t0, t0 + 0.3), 12, c);
// bars(T, t0, x, y, w, h, [['DC', .3, '#..'], ['AC', 1, '#..']]) growing bar chart
const bars = (T, t0, x, y, w, h, data) => P(`M${x} ${y - h - 30} V${y} H${x + w}`, "none", 9) + data.map(([l, v, c], i) => { const bw = (w / data.length) * 0.6, bx = x + (w / data.length) * (i + 0.5), p = Math.min(1.08, pop(T, t0 + i * 0.18, 0.5)) * v; return R(bx - bw / 2, y - h * p, bw, Math.max(1, h * p), c, 4, 7) + txt(bx, y + 62, 54, l, K, "ArchivoB"); }).join("");

// ---------- energy and weather ----------
const zap = (x1, y1, x2, y2, T, n = 7, c = "#bff1ff") => {
  const f = Math.floor(T * 16), q = Math.hypot(x2 - x1, y2 - y1) * 0.11;
  let d = `M${x1} ${y1}`;
  for (let i = 1; i < n; i++) d += ` L${mix(x1, x2, i / n) + (rnd(f * 7 + i) - 0.5) * q * 2} ${mix(y1, y2, i / n) + (rnd(f * 5 + i * 3) - 0.5) * q * 2}`;
  d += ` L${x2} ${y2}`;
  return P(d, "none", 22, "#4ab8ff", 'opacity=".45"') + P(d, "none", 8, c);
};
const sparks = (T, t0, x, y, n = 16, r = 420, c = ["#ffd84d", "#ff8a3a", "#fff6c0"]) => { const p = (T - t0) / 0.8; return p <= 0 || p >= 1 ? "" : Array.from({ length: n }, (_, i) => { const a = rnd(i) * 6.28, q = r * eo(p) * (0.4 + rnd(i + 40)); return C(x + Math.cos(a) * q, y + Math.sin(a) * q + 380 * p * p, 13 * (1 - p) + 2, c[i % c.length], 3); }).join(""); };
// fling: any objects thrown outward from a point with gravity and spin. item = i => svg drawn at 0,0
const fling = (T, t0, x, y, n, item, pow = 900) => { const p = T - t0; return p <= 0 || p > 2 ? "" : Array.from({ length: n }, (_, i) => { const a = -Math.PI * (0.1 + 0.8 * rnd(i + 3)), v = pow * (0.6 + rnd(i + 11) * 0.7); return g(x + Math.cos(a) * v * p, y + Math.sin(a) * v * p + 900 * p * p, 1, p * (rnd(i) - 0.5) * 900, item(i)); }).join(""); };
const smoke = (T, x, y, n = 7, c = "#4a4550", s = 1) => Array.from({ length: n }, (_, i) => { const p = (T * 0.55 + i / n) % 1; return `<circle cx="${x + Math.sin(i * 2 + p * 4) * 40 * s}" cy="${y - p * 330 * s}" r="${(22 + p * 80) * s}" fill="${c}" opacity="${0.75 * (1 - p)}"/>`; }).join("");
const rain = (T, n = 60) => Array.from({ length: n }, (_, i) => { const p = (T * 1.7 + rnd(i)) % 1, x = rnd(i + 50) * 2200 - 100 - p * 120; return `<path d="M${x} ${p * 1250 - 100} l-9 58" stroke="#cfe6ff" stroke-width="5" opacity=".6" stroke-linecap="round"/>`; }).join("");

// source: small label naming where a number comes from. Keep it up 3 s or more; it may run across several shots, so call it in each of them.
const source = (T, t0, t1, text) => { const p = Math.min(es(seg(T, t0, t0 + 0.25)), 1 - es(seg(T, t1 - 0.25, t1))), w = text.length * 15.5 + 60; return p <= 0 ? "" : `<g opacity="${p}">${R(40, 1006, w, 48, "#17110fdd", 8, 0)}${txt(40 + w / 2, 1040, 28, text, "#fffaf0", "ArchivoB")}</g>`; };
