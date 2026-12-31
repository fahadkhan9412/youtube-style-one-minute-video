// Variety audit. Catches "template" videos: one layout repeated with a new background and a new sign.
// render.js calls measure() inside the page at the middle and end of every shot, then judge() on the whole video.
const measure = () => {
  const box = (e) => e.getBoundingClientRect(),
    seen = (b) => b.right > 40 && b.left < 1880 && b.bottom > 40 && b.top < 1040;
  const chars = [...document.querySelectorAll("[data-pose]")]
    .filter((e) => !e.closest("[filter]")) // blurred extras do not count
    .map((e) => {
      const m = e.getScreenCTM();
      return { x: m.e, y: m.f, s: Math.hypot(m.a, m.b), pose: e.dataset.pose, look: e.dataset.look };
    })
    .filter((c) => c.x > -100 && c.x < 2020 && c.y < 1150 && c.s > 0.2)
    .sort((a, b) => b.s - a.s);
  const signs = [...document.querySelectorAll("[data-sign]")].map(box).filter((b) => b.width > 40 && seen(b)).map((b) => [b.x + b.width / 2, b.y + b.height / 2]);
  const tight = [...document.querySelectorAll("[data-sign]")].filter((e) => {
    const r = e.querySelector("rect").getBBox();
    return [...e.querySelectorAll("text")].some((t) => t.getBBox().width > r.width - 16);
  }).map((e) => e.textContent);
  // background = the first big shapes painted
  const bg = [...document.querySelectorAll("#r path, #r rect")].filter((e) => !e.closest("defs") && box(e).width > 1300).slice(0, 5).map((e) => e.tagName + e.getAttribute("fill")).join();
  // scenery = every sharp shape that is not a character. Key ignores colour and position, so a re-tinted wall is the same wall.
  const scene = [...document.querySelectorAll("#r path, #r rect, #r circle, #r ellipse")]
    .filter((e) => !e.closest("defs, clipPath, [data-pose], [data-sign], [filter]"))
    .map((e) => {
      const b = box(e), a = (n) => Math.round(+e.getAttribute(n) || 0);
      const k = e.tagName === "path" ? e.getAttribute("d") : [e.tagName, a("width"), a("height"), a("r"), a("rx"), a("ry")].join();
      let h = 7;
      for (let i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) | 0;
      return [h, Math.round(b.x + b.width / 2), Math.round(b.y + b.height / 2), seen(b) ? 1 : 0];
    });
  const words = [...document.querySelectorAll("[data-sign]")].filter((e) => seen(box(e))).map((e) => e.textContent.trim());
  // big text lying on a face
  const covered = chars.slice(0, 3).filter((c) => [...document.querySelectorAll("#r text")].some((t) => {
    if (t.closest("[data-pose], [data-bg]")) return false;
    const b = box(t), r = 70 * c.s,
      w = Math.min(b.right, c.x + r) - Math.max(b.left, c.x - r), h = Math.min(b.bottom - b.height * 0.2, c.y + r) - Math.max(b.top + b.height * 0.2, c.y - r);
    return b.height > 60 && w > 0 && h > 0 && w * h > 0.22 * 4 * r * r;
  })).length;
  // text wider than the board, screen, calendar or button it is printed on
  const spill = [...document.querySelectorAll("#r text")].filter((t) => {
    if (t.closest("[data-pose], [data-bg]") || !seen(box(t)) || box(t).width < 30) return false;
    const b = t.getBBox(), cx = b.x + b.width / 2, cy = b.y + b.height / 2;
    let own = null;
    for (let e = t.previousElementSibling; e; e = e.previousElementSibling) {
      if (e.tagName !== "rect" || e.getAttribute("fill") === "none") continue;
      const r = e.getBBox();
      if (cx > r.x && cx < r.x + r.width && cy > r.y && cy < r.y + r.height && box(e).width < 1500 && (!own || r.width < own.width)) own = r;
    }
    return own && b.width > own.width - 6;
  }).map((t) => t.textContent);
  const beheaded = chars.filter((c) => c.s > 0.55 && c.x > 0 && c.x < 1920 && c.y < 50 * c.s).length,
    peeking = chars.filter((c) => c.s > 0.3 && c.y > 985).length;
  return { chars, signs, tight, bg, scene, words, covered, spill, beheaded, peeking };
};

const top = (list) => {
  const n = {};
  list.forEach((k) => (n[k] = (n[k] || 0) + 1));
  return Object.entries(n).sort((a, b) => b[1] - a[1])[0] || ["", 0];
};
const size = (c) => (!c ? "no big character" : c.s < 0.95 ? "wide" : c.s < 1.35 ? "medium" : c.s < 1.85 ? "medium close" : "close-up");

// alive = between the start and the end of the shot somebody acts, walks or something in the scenery really moves
const alive = (a, b) => {
  const x = a.chars[0], y = b.chars[0];
  if (x && y && (x.pose !== y.pose || /walk/.test(y.pose) || Math.hypot(x.x - y.x, x.y - y.y) > 110)) return true;
  if (!!x !== !!y || a.chars.length !== b.chars.length) return true;
  const n = Math.min(a.scene.length, b.scene.length);
  let moved = Math.abs(a.scene.length - b.scene.length); // things that appeared, e.g. an explosion
  for (let i = 0; i < n; i++) if ((a.scene[i][3] || b.scene[i][3]) && (a.scene[i][0] !== b.scene[i][0] || Math.hypot(a.scene[i][1] - b.scene[i][1], a.scene[i][2] - b.scene[i][2]) > 90)) moved++;
  return moved >= 8;
};
// shots: end-of-shot measurements, each with .start = measurement near the beginning and .t = start second
const judge = (shots, source, words = []) => {
  const fail = [],
    note = [],
    n = shots.length,
    pc = (k) => Math.round((100 * k) / n) + "%";
  const code = source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/.*$/gm, "");
  const written = (code.match(/(?<![\w.$])sh\s*\(/g) || []).length;
  if (n >= 6 && n > written * 1.2) fail.push(`${n} shots come from only ${written} sh(...) calls: they are stamped out by a loop or helper. Write each shot by hand from its own line of the script`);
  if (n < 8) return { fail, note };

  // plain drawing mistakes: a viewer sees these at once
  shots.forEach((s, i) => {
    const at = `shot ${i + 1} @${s.t.toFixed(2)}s `;
    if (s.covered) fail.push(at + "big text covers a face: move the text");
    if (s.beheaded) fail.push(at + "a head is cut off by the top of the frame: lower the character or make it smaller");
    [...new Set([...(s.spill || []), ...(s.tight || [])])].forEach((x) => fail.push(at + `"${x}" is wider than the board it is printed on: smaller text or bigger board`));
    if (s.peeking) note.push(at + "a character shows only a head at the bottom edge: remove it unless it is an audience");
  });

  const hero = shots.map((s) => s.chars[0]);
  const [sz, szN] = top(hero.map(size));
  if (szN > n * 0.6) fail.push(`${pc(szN)} of shots are the same size (${sz}): mix wide, medium, close-up, split screen and object-only inserts`);
  const kinds = new Set(hero.map(size)).size;
  if (kinds < 3) fail.push(`only ${kinds} shot size(s) in the whole video: use at least 3`);

  const withHero = hero.filter(Boolean),
    [pose, poseN] = top(withHero.map((c) => c.pose));
  if (poseN > Math.max(3, n * 0.25)) fail.push(`the main character has the same arms and legs in ${poseN} of ${n} shots (${pose}): give every shot its own action`);

  const layout = shots.map((s) => s.chars.slice(0, 3).map((c) => `${Math.round(c.x / 240)}:${size(c)}`).sort().join(" + ")),
    [lay, layN] = top(layout.filter(Boolean));
  if (layN > Math.max(3, n * 0.2)) fail.push(`${layN} of ${n} shots place the characters in the same layout (${lay})`);

  const sg = shots.filter((s) => s.signs.length).map((s) => s.signs[0].map((v) => Math.round(v / 260)).join("/")),
    [, sgN] = top(sg);
  if (sgN > Math.max(3, n * 0.3)) fail.push(`${sgN} signs pop up in the same spot of the screen: place each one where the action is, and use stamps, tags, newspapers or bubbles instead`);
  if (sg.length > n * 0.8) note.push(`${pc(sg.length)} of shots have a sign: let some pictures speak alone`);

  const still = shots.filter((s) => s.start && !alive(s.start, s));
  if (still.length > n * 0.35) fail.push(`${still.length} of ${n} shots are frozen: nobody acts and nothing moves except idle wobble. Use act(), walk(), fling(), draw(), tally() from lib/motion.js`);
  const heard = new Set(words.map((w) => w[0].toLowerCase().replace(/[^a-z0-9]/g, ""))),
    all = shots.flatMap((s) => s.words || []),
    lazy = all.filter((x) => /^[\w'.,!?-]+$/.test(x) && heard.has(x.toLowerCase().replace(/[^a-z0-9]/g, "")));
  if (all.length >= 6 && lazy.length > all.length * 0.5) fail.push(`${lazy.length} of ${all.length} signs only repeat one spoken word (${[...new Set(lazy)].slice(0, 6).join(", ")}): a sign must add a number, a joke, a name or a reaction`);

  // how much is really drawn for this film
  const sets = shots.map((s) => { const first = new Set(((s.start || s).scene || []).filter((x) => x[3]).map((x) => x[0])); return new Set((s.scene || []).filter((x) => x[3]).map((x) => x[0]).filter((k) => first.has(k))); });
  if (n >= 20) {
    const alike = (a, b) => { let c = 0; a.forEach((k) => b.has(k) && c++); return c / Math.max(1, a.size + b.size - c) > 0.5 && a.size > 5 && b.size > 5; };
    const near = sets.map((a) => sets.filter((b) => alike(a, b)).length), m = Math.max(...near), limit = n >= 60 ? 0.12 : 0.25;
    if (m > n * limit) fail.push(`one place fills ${m} of ${n} shots (first at ${shots[near.indexOf(m)].t.toFixed(0)}s; another wall colour does not make it a new place). Limit is ${Math.round(limit * 100)}%: move the story to other places or show objects, maps, close-ups`);
    const known = new Set(), fresh = sets.map((a) => { let c = 0; a.forEach((k) => { if (!known.has(k)) { c++; known.add(k); } }); return c >= 6; });
    const f = fresh.filter(Boolean).length;
    if (f < n * 0.5) fail.push(`only ${f} of ${n} shots contain anything newly drawn: the rest re-use old scenery. At least half need a new prop or place`);
    for (let i = 0; i + 15 <= n; i += 15) {
      const c = fresh.slice(i, i + 15).filter(Boolean).length;
      if (c < 5) fail.push(`${shots[i].t.toFixed(0)}s-${(shots[i + 15] ? shots[i + 15].t : shots[n - 1].t).toFixed(0)}s runs out of ideas: ${c} of 15 shots show something new, need 5`);
    }
  }

  for (let k = 2; k <= 10; k++) {
    const pairs = shots.slice(k).filter((s, i) => s.bg === shots[i].bg).length;
    if (n >= k * 2.5 && pairs > (n - k) * 0.8 && new Set(shots.map((s) => s.bg)).size >= Math.min(3, k)) {
      fail.push(`backgrounds repeat in a fixed cycle of ${k}: choose each place from the story, not from a list`);
      break;
    }
  }
  // the lead must stay recognisable: same hair and hat, but a new suit or skin colour all the time
  const [hair, hairN] = top(withHero.map((c) => c.look.split("/")[0])),
    looks = new Set(withHero.map((c) => c.look).filter((l) => l.startsWith(hair + "/")));
  if (hairN > n * 0.3 && looks.size > 4) fail.push(`the main character appears in ${looks.size} different suit/skin colours: keep one look so viewers recognise them`);
  return { fail, note };
};
module.exports = { measure, judge, alive };
