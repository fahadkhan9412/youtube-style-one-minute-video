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
  return { chars, signs, tight, bg };
};

const top = (list) => {
  const n = {};
  list.forEach((k) => (n[k] = (n[k] || 0) + 1));
  return Object.entries(n).sort((a, b) => b[1] - a[1])[0] || ["", 0];
};
const size = (c) => (!c ? "no big character" : c.s < 0.95 ? "wide" : c.s < 1.35 ? "medium" : c.s < 1.85 ? "medium close" : "close-up");

const judge = (shots, source) => {
  const fail = [],
    note = [],
    n = shots.length,
    pc = (k) => Math.round((100 * k) / n) + "%";
  const code = source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/.*$/gm, "");
  const written = (code.match(/(?<![\w.$])sh\s*\(/g) || []).length;
  if (n >= 6 && n > written * 1.2) fail.push(`${n} shots come from only ${written} sh(...) calls: they are stamped out by a loop or helper. Write each shot by hand from its own line of the script`);
  if (n < 8) return { fail, note };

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
module.exports = { measure, judge };
