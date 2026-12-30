// node render.js check  <project>            lint + contact sheets (run after every edit)
// node render.js frames <project> 1.2,3.4     full-size stills
// node render.js video  <project>            render silent.mp4 (parallel)
const { chromium } = require("playwright"),
  fs = require("fs"),
  path = require("path"),
  crypto = require("crypto"),
  os = require("os");
const { spawn, execFileSync } = require("child_process");
const { measure, judge } = require("./audit.js");
const [, , mode, projArg, a, b, out] = process.argv.filter((x) => x !== "--force"),
  force = process.argv.includes("--force");
if (!mode || !projArg) {
  console.error("usage: node render.js check|frames|video <project>");
  process.exit(1);
}
const ROOT = path.join(__dirname, ".."),
  P = path.resolve(projArg),
  FPS = 24,
  read = (f) => fs.readFileSync(f, "utf8");
// shots.js, or for long films a folder shots/ with one file per chapter: 01-arrival.js, 02-lab.js ... joined in name order
const shotSource = () => (fs.existsSync(P + "/shots") ? fs.readdirSync(P + "/shots").filter((f) => f.endsWith(".js")).sort().map((f) => read(P + "/shots/" + f)).join("\n") : read(P + "/shots.js"));
const words = JSON.parse(read(P + "/words.json"));
const meta = fs.existsSync(P + "/meta.json") ? JSON.parse(read(P + "/meta.json")) : { dur: Math.ceil(words.at(-1)[1] + 1.5) };
async function open() {
  const br = await chromium.launch(),
    p = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on("pageerror", (e) => {
    console.error("ERROR in shots.js:", e.message);
    process.exit(1);
  });
  const font = (n, f) =>
    `@font-face{font-family:${n};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(ROOT, "assets/fonts", f)).toString("base64")})}`;
  await p.setContent(
    `<style>${font("Kalam", "kalam-latin-700-normal.woff2")}${font("ArchivoB", "archivo-black-latin-400-normal.woff2")}${font("Marker", "permanent-marker-latin-400-normal.woff2")}body{margin:0;overflow:hidden;background:#000}</style><div id=r></div>`,
  );
  await p.addScriptTag({
    content:
      `const WORDS=${JSON.stringify(words)},DUR=${meta.dur};` +
      read(ROOT + "/lib/engine.js") +
      read(ROOT + "/lib/props.js") +
      read(ROOT + "/lib/motion.js") +
      shotSource() +
      `;window.go=t=>{document.getElementById('r').innerHTML=frame(t)};window.SHOTS=SH.map(s=>s[0]);window.SFX=FX;`,
  });
  await p.evaluate(() => Promise.all(["Kalam", "ArchivoB", "Marker"].map((x) => document.fonts.load("40px " + x, "AÉ$"))));
  return { br, p };
}
const stamp = () => crypto.createHash("sha1").update(shotSource() + read(P + "/words.json")).digest("hex");
const shot = (p, t, file) => p.evaluate((t) => go(t), t).then(() => p.screenshot({ path: file, type: "jpeg", quality: 86 }));
(async () => {
  if (mode === "segment") {
    const { br, p } = await open();
    // soft bloom + slight contrast: this is what gives the warm, finished look
    const look =
      "[0]format=gbrp,split[a][b];[b]scale=480:270,gblur=sigma=7,scale=1920:1080:flags=bilinear[c];[a][c]blend=all_mode=screen:all_opacity=0.2,eq=contrast=1.05:saturation=1.08,format=yuv420p";
    const ff = spawn(
      "ffmpeg",
      [
        "-v",
        "error",
        "-y",
        "-f",
        "image2pipe",
        "-framerate",
        FPS,
        "-c:v",
        "mjpeg",
        "-i",
        "-",
        "-filter_complex",
        look,
        "-c:v",
        "libx264",
        "-threads",
        "1",
        "-preset",
        "veryfast",
        "-crf",
        "17",
        out,
      ].map(String),
      { stdio: ["pipe", "inherit", "inherit"] },
    );
    for (let i = +a; i < +b; i++) {
      await p.evaluate((t) => go(t), i / FPS);
      const s = await p.screenshot({ type: "jpeg", quality: 94 });
      if (!ff.stdin.write(s)) await new Promise((r) => ff.stdin.once("drain", r));
    }
    ff.stdin.end();
    const code = await new Promise((r) => ff.on("close", r));
    await br.close();
    process.exit(code);
  }
  if (mode === "frames") {
    const { br, p } = await open();
    fs.mkdirSync(P + "/frames", { recursive: true });
    for (const t of a.split(",")) await shot(p, +t, `${P}/frames/${(+t).toFixed(2).padStart(6, "0")}.jpg`);
    await br.close();
    console.log("stills in", P + "/frames");
    return;
  }
  if (mode === "check") {
    const { br, p } = await open(),
      S = await p.evaluate(() => SHOTS),
      warn = [],
      seen = [];
    fs.writeFileSync(P + "/sfx.json", JSON.stringify({ fx: await p.evaluate(() => SFX), cuts: S.slice(1) }));
    const dir = P + "/check";
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    if (S[0] !== 0) warn.push("first shot must start at 0");
    const one = async (i, p) => {
      const en = S[i + 1] ?? meta.dur,
        d = en - S[i];
      if (d <= 0) {
        warn.push(`shot ${i + 1}: starts at ${S[i]} but the next one starts at ${en} (order is wrong)`);
        return;
      }
      if (d > (i === S.length - 1 ? 5 : 4)) warn.push(`shot ${i + 1} @${S[i].toFixed(2)}s lasts ${d.toFixed(1)}s: too slow, split it`);
      if (d < 0.6) warn.push(`shot ${i + 1} @${S[i].toFixed(2)}s lasts ${d.toFixed(1)}s: too short to read`);
      const hits = new Set();
      await p.evaluate((t) => go(t), S[i] + Math.max(d * 0.15, Math.min(0.32, d * 0.4)));
      const start = await p.evaluate(measure);
      for (const [k, q] of [0.55, 0.88].entries()) {
        const t = S[i] + d * q,
          last = i === S.length - 1 && k === 1;
        await shot(p, last ? Math.min(t, meta.dur - 1) : t, `${dir}/${String(i + 1).padStart(3, "0")}_${k}.jpg`);
        const r = await p.evaluate(() => {
          const o = [];
          for (const e of document.querySelectorAll("text")) {
            if (e.closest("[data-bg]")) continue;
            const b = e.getBoundingClientRect();
            if (b.width < 3) continue;
            const w = Math.min(b.right, 1920) - Math.max(b.left, 0),
              h = Math.min(b.bottom, 1080) - Math.max(b.top, 0);
            if (w <= 0 || h <= 0) continue;
            if (b.left < -2 || b.top < -b.height * 0.18 || b.right > 1922 || b.bottom > 1080 + b.height * 0.18) o.push(e.textContent);
          }
          return { o, n: document.querySelectorAll("path,rect,circle,ellipse").length };
        });
        r.o.forEach((x) => hits.add(x));
        if (k === 1) {
          const m = await p.evaluate(measure);
          seen[i] = Object.assign(m, { start, t: S[i] });
          if (m.covered) warn.push(`shot ${i + 1} @${S[i].toFixed(2)}s big text covers a face: move the text`);
          if (m.tight.length) warn.push(`shot ${i + 1} @${S[i].toFixed(2)}s text does not fit its sign: ${m.tight.join(" | ")}`);
        }
        if (k === 0 && r.n < 40)
          warn.push(`shot ${i + 1} @${S[i].toFixed(2)}s has only ${r.n} shapes: it will look empty, add background layers and props`);
      }
      if (hits.size) warn.push(`shot ${i + 1} @${S[i].toFixed(2)}s text cut off by the frame: ${[...hits].join(" | ")}`);
    };
    // several browser windows share the work, so a 10 minute film can still be checked in a few minutes
    let next = 0;
    await Promise.all(
      Array.from({ length: Math.max(1, Math.min(4, os.cpus().length, Math.ceil(S.length / 6))) }, async (_, w) => {
        const o = w ? await open() : { br, p };
        while (next < S.length) await one(next++, o.p);
        await o.br.close();
      }),
    );
    const num = (x) => +(x.match(/^shot (\d+)/) || [0, 0])[1];
    warn.sort((x, y) => num(x) - num(y));
    const files = fs.readdirSync(dir).filter((f) => f.endsWith("_1.jpg")),
      n = Math.ceil(files.length / 12);
    for (let k = 0; k < n; k++) {
      const L = files.slice(k * 12, k * 12 + 12);
      fs.writeFileSync(dir + "/l.txt", L.map((f) => `file '${f}'\nduration 1`).join("\n"));
      execFileSync("ffmpeg", [
        "-v",
        "error",
        "-y",
        "-f",
        "concat",
        "-safe",
        "0",
        "-i",
        dir + "/l.txt",
        "-vf",
        `scale=640:-1,tile=3x${Math.ceil(L.length / 3)}:padding=6`,
        "-frames:v",
        "1",
        "-q:v",
        "3",
        `${P}/sheet_${k + 1}.jpg`,
      ]);
    }
    console.log(`${S.length} shots, average ${(meta.dur / S.length).toFixed(2)}s`);
    const { fail, note } = judge(seen.filter(Boolean), shotSource(), words);
    note.forEach((x) => warn.push(x));
    fail.forEach((x) => console.log("FAIL " + x));
    if (fail.length) console.log("This is a repeated template, not an edited video. Rewrite the shots (references/no-templates.md); `video` stays locked until this passes.");
    fs.writeFileSync(P + "/audit.json", JSON.stringify({ pass: !fail.length, shots: stamp() }));
    process.exitCode = fail.length ? 1 : 0;
    console.log(warn.length ? warn.map((w) => "WARN " + w).join("\n") : "No warnings.");
    console.log(`LOOK at ${P}/sheet_1..${n}.jpg before rendering.`);
    return;
  }
  if (mode === "video") {
    const au = fs.existsSync(P + "/audit.json") ? JSON.parse(read(P + "/audit.json")) : {};
    if (!force && !(au.pass && au.shots === stamp())) {
      console.error(au.shots === stamp() ? "LOCKED: the last check found FAILs. Fix the shots, then run check again." : "LOCKED: run `check` on this version of shots.js first.");
      process.exit(1);
    }
    const N = Math.round(meta.dur * FPS),
      w = Math.max(1, Math.min(4, os.cpus().length)),
      parts = [];
    const codes = await Promise.all(
      Array.from(
        { length: w },
        (_, i) =>
          new Promise((r) => {
            const f = `${P}/part${i}.mp4`;
            parts.push(f);
            spawn(process.execPath, [__filename, "segment", P, Math.round((N * i) / w), Math.round((N * (i + 1)) / w), f], { stdio: "inherit" }).on(
              "close",
              r,
            );
          }),
      ),
    );
    if (codes.some((c) => c)) {
      console.error("render failed");
      process.exit(1);
    }
    fs.writeFileSync(P + "/parts.txt", parts.map((f) => `file '${f}'`).join("\n"));
    execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", P + "/parts.txt", "-c", "copy", P + "/silent.mp4"]);
    parts.forEach((f) => fs.unlinkSync(f));
    fs.unlinkSync(P + "/parts.txt");
    console.log("wrote", P + "/silent.mp4", N, "frames");
    return;
  }
  console.error("unknown mode", mode);
  process.exit(1);
})();
