# Shot design

Read `no-templates.md` first: the shot types below are for choosing from, never for looping over.

## Shot types to rotate
1. **Wide**: whole set, character full body, extras. Establishes place. Character scale `s` 1.0-1.3.
2. **Close-up**: head fills about half the height. Reactions, secrets, punchlines. `s` 2.0-2.4.
3. **Two-shot**: two characters over a table with a warm light between them. `s` 1.6-1.8.
4. **Split screen**: `split(left, right, seg(t,0,.3))`. Cause/effect, two places at once, phone calls. The first half starts zoomed in, then makes room for the second.
5. **Triptych**: three people react to the same thing, panels landing 0.2 s apart.
6. **Insert**: hands and object only: letter being signed, stamp, suitcase, newspaper.
7. **Chase**: background scrolls, characters run almost in place, speed lines, foreground bushes flash by.
8. **Graphic**: sunburst, floating money, ID cards. Use once or twice for introductions.
9. **Scale gag**: something huge next to something tiny.

Do not place two shots of the same type and set next to each other. If one sentence lasts 5 s, give it 2-3 shots: wide, close-up, reaction.

## Density: build every set in layers
1. Sky or wall with gradient or pattern (`wallp`, `wallR`)
2. Far layer, paler: hazy houses, hills, night window
3. Main layer: buildings, bookshelf, picture frames, lamps
4. Life: walking extras, blurred diners, birds, cat, waiter, steam
5. Main character and what they touch
6. Table, desk or fence in front of them
7. Blurred foreground (`bush`, plants) in one or two corners
8. Light: `glow` on every lamp, candle, window and sun; `warm:1` on faces near fire

At least three things should move besides the camera. A frame needs roughly 70+ shapes; good ones have 200-600.
Leave space where the sign will land. Dense does not mean covering faces.

## Acting
Characters sell the story with brows, eyes and hands. Change the mood on a word: `m: T > cue('bribe') ? 'shock' : 'sus'`. Point `look` at whatever matters. Hands should do something in every shot: hold, point, hide the mouth, wave, sweat over a phone. Listeners react; they never just stand there.

## Colour and light
One mood per scene, and make neighbours contrast.
- Day exterior: pale teal sky, green, cream houses
- Romance, conspiracy: dark brown and burgundy with candle glow
- Night: navy with yellow windows
- Danger, police: navy with flashing red and blue
- Ending: orange and purple sunset
Red `#d3222b` belongs to signs and one costume accent, so the eye always finds it.

## Motion timing
| Move | How |
|---|---|
| Cut | 0.1 s before the word; the engine adds a small zoom kick |
| Sign | `popg` + `pop`, on the word, 0.35 s with overshoot |
| Stamp | `slam`, on the word, 0.16 s; add `fx('thud', time + 0.1)` |
| Camera | `push` 1.0 to 1.10 for normal, 1.0 to 1.3 for suspicion, 1.2 to 1.0 for a reveal |
| Items in a row | stagger 0.12-0.2 s |
| Walk / run | leg phase `T*7` / `T*14`, body bounce with `Math.abs(Math.sin())` |
| Idle | built in: bob, blink, head sway. Never fully still |

## Comedy
Let the picture disagree with or exaggerate the words. "He didn't own it": split screen, he winks while an angry officer holds the deed. "The enemy": hard cut to one silly bird in extreme close-up. "Embarrassed": sweating man beside a receipt for "1 EIFFEL TOWER". Plan one visual joke per sentence.
