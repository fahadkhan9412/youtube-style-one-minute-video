---
name: cartoon-video-pro
description: Makes finished, high-quality 1080p cartoon explainer videos (thick-outline characters, dense sets, fast cuts, voice-synced signs, music, sound effects) from a topic, script or voiceover file, using code instead of paid video generators. Also writes and repairs video scripts so they hold viewers, with hooks, story, simple explanations, no textbook language. Use this whenever the user asks for an animated video, faceless YouTube video, cartoon story, explainer, documentary-style short, or "a video like this one", asks for a video script or says a script is boring, or complains that generated videos look basic, empty, slow or amateur, even if they do not mention animation or this skill by name.
---

# Cartoon Video Pro

You will direct, draw, animate, score and deliver a real MP4. Everything is SVG drawn by JavaScript, photographed frame by frame in Chromium and joined with ffmpeg, so you control every pixel and every frame.

You need a machine where you can run commands (Python 3.10+, Node 18+, ffmpeg). If you cannot run commands, say so; never claim a video was made when only a script was written.

## Why AI videos look basic, and what to do instead

| Basic | Professional |
|---|---|
| One scene per sentence, held 5-8 s | New shot about every 2 s (never over 4 s) |
| One character on a flat background | 5+ depth layers, extras walking, props, blurred foreground |
| Every shot is the same mid shot | Wide, close-up, split screen, insert, chase in rotation |
| Things fade in "around" the narration | Sign pops on the exact word, with a sound on the same frame |
| Still camera | Slow push in every shot, small kick on every cut |
| Picture repeats the sentence | Picture adds a joke, a reaction or a consequence |
| Music only | Ducked music, a swish on cuts, pops, thuds and a sound for each action |
| Sent without looking | Contact sheets inspected, faults fixed, then rendered |

**The worst failure is the template video**: one layout looped with a new background and a new sign each time. It passes for fast and dense, and users call it garbage. Read `references/no-templates.md` before planning shots. Each shot is written by hand and shows its own action.

Hold your work to the right-hand column. When a shot feels finished, ask what the viewer's eye finds in the four corners and what is moving besides the main character.

## Workflow

Set `S` to this skill's folder. Make one project folder per video.

**0. Set up (once).** `bash $S/scripts/setup.sh`. It downloads about 500 MB (voice and speech-timing models). Read any error and fix it before continuing.

**1. Understand the request.** Note topic, length, language, and any reference video. If a reference is given, look at real frames of it and write down its outline weight, head/limb shapes, palette, lighting, sign style, shot length and layouts. If you can only see part of it, say so. Match the style; do not copy its characters, logo or script.

**2. Script.** Read `references/engaging-scripts.md` first (how to explain without sounding like a textbook, five passes, voice/picture table), then `references/viewer-secrets.md` (why viewers stay, how to plant and pay off secrets, bank of true finance facts; every script comes with a secret map), and `references/script-patterns.md` (the fixed pattern for Shorts and for long videos, with one complete script each: copy the pattern, never the words), then `references/script-and-story.md`. For companies, frauds, earnings, startups or any money topic also read `references/finance-scripts.md`. Write voice directions into the script, then run `python3 $S/scripts/script_check.py project/script.txt` and rewrite until it passes; a boring script cannot be rescued by animation. Write `project/script.txt`, one sentence group per line. Budget about 2.6 words per second (150-160 words for 60 s). Check facts for true stories, or tell the user they are unchecked.

**3. Voice and word timing.**
```bash
$S/.venv/bin/python $S/scripts/voice.py project --target 60                    # built-in narrator
$S/.venv/bin/python $S/scripts/voice.py project --input user.mp3 --target 60   # the user's voiceover
```
Then run `scripts/voice_check.py project`: it FAILs a voice without feeling. Read `references/voice-reference.md` for the measured target and the feelings you can write in brackets (`[whispers]`, `[panicked]`...). A recording that is already acted needs `--keep-pauses` and no `--target`.

`voice.py` tightens dead air, fits the length and writes `words.json` with the second each word is spoken. Do this before drawing: animation follows the voice, never the reverse. Compare the printed words to the script. If the user supplied a voice, always use it, and tell them if you sped it up.

**4. Shot list.** Read `references/shot-design.md`. Before coding, write a table in `project/shotlist.md`: word cue, **verb** (who does what to what), shot type, set, new drawing needed, joke, sign text, sound. "He stands and waves" is not a verb that tells a story. Aim for `seconds / 2` shots, no two neighbours with the same type and set, and signs in no more than about two thirds of shots.

**For anything over 90 seconds, stop and read `references/long-videos.md` now.** Long films fail differently: the AI runs out of ideas after a minute and fills the rest with one room and random poses.

**5. Build `project/shots.js`.** Read `references/library-api.md` (including the motion kit: `act`, `walk`, `says`, `tally`, `fling`, transitions), then study `examples/enron-chapter/shots.js` (36 shots in 58 s, the quality target) and `examples/tesla-chapter/shots.js`. Also see `examples/emu-war/shots.js` (short, commented, makes its own props and set). `examples/eiffel-tower/shots.js` is a full 32-shot video to borrow layouts from. Minimal shot:
```js
sh(cue('bribe') - 0.1, (t, d, T) => push(t, d, 1.0, 1.1, 960, 540,        // camera
  resto(T) +                                                              // dense set
  ch({ ...VIC, warm: 1, x: 620, y: 480, s: 1.7, m: 'wink', aR: [200, 40, 30, 60] }, T) +  // acting
  popg(1300, 260, pop(T, cue('bribe')), 5, sign(420, 170, ['BRIBE?'], '#d3222b', 104)))); // sign on the word
fx('pop', cue('bribe'));                                                  // sound on the word
```
A new topic needs its own set and at least 2-4 custom props. Reusing Paris houses for a desert story is the quickest way to look cheap.

**6. Check, look, fix. Repeat until clean.**
```bash
node $S/scripts/render.js check project
```
It reports slow shots, thin sets and cropped text (WARN). Text on a face, text wider than its board, a head cut off by the frame and repeated templates are FAILs, which lock `video` until fixed. It also builds `sheet_*.jpg`. Then open the sheets and look at every frame against `references/quality-checklist.md`. The linter cannot see a covered face or a floating object; you can. Expect two or three rounds; the first is never good enough to send. For detail use `render.js frames project 12.4,31.0`.

**7. Render and mix.**
```bash
node $S/scripts/render.js video project
$S/.venv/bin/python $S/scripts/mix.py project --mood noir     # noir | bright | tense, or --music-file song.mp3
```
A 60 s video takes a few minutes. The result is `project/final.mp4`. If you edited shots after the last check, run `check` again first, because it also exports the sound cues.

**8. Verify and deliver.** Confirm length and size with ffprobe, pull 9-12 stills from the finished MP4 and look at them once more, then send the file. State plainly what you did not verify; for example, if you cannot hear audio, ask the user to listen once.

## Rules that save you

- Layer order in a shot: set, back characters, main character, table/desk, props, foreground blur, then signs and stamps last.
- Everything must be a pure function of time. No `Math.random()`; use `rnd(i)`. Frames are rendered in parallel, so random values would flicker.
- `T` is absolute time (use it for loops and word cues); `t` is time inside the shot (use it for entrances).
- In every shot somebody **does** something with a beginning and an end: use `act()` or `walk()`, not one fixed pair of arms.
- The Eiffel Tower is off by default. Only a story set in Paris starts `shots.js` with `PARIS = 1;`.
- Women: `hair: 'bob'` or `'bun'` with `lash: 1` (`hc` = hair colour).
- Text never touches a face. Put text outside `push(...)` when the camera zoom would push it off the screen.
- Never create shots with a loop or a shared shot function. Write each `sh(...)` yourself.
- The lead keeps one outfit unless the story is about a disguise.
- Overlay text is 1-3 words. The narrator says the sentence; the sign gives the punch.
- Keep the user's earlier requests (length, language, topic, no captions and so on) through every revision.
- Users who say "basic", "empty" or "slow" want denser sets, more shots and more motion, not a longer explanation. Change those three first.
- Library layouts are designed for 1920x1080. For vertical video, redesign each shot for 1080x1920 (stack instead of side by side) and change the size in engine.js and render.js; do not simply crop.
