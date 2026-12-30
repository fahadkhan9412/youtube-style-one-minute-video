# No templates: the most common way this goes wrong

An AI once used this library to make a 2 minute video about the Eiffel Tower swindle. It wrote one shot and looped it about 50 times. The user called it garbage, correctly:

- every shot: lead standing with the same raised hand, a small person next to him, one sign in the top right corner
- seven backgrounds rotating in the same order, so a hotel in Paris showed New York skyscrapers
- the lead's suit and skin colour changed at random, so nobody knew who he was
- "forged letters", "bribe", "suitcase of cash" and "police" were only words on a sign; no letter, bribe, suitcase or policeman was ever drawn
- every cut landed on the same picture, so it felt like one endless transition

It had correct code, many cuts, dense backgrounds and a sound on each sign. It was still worthless, because **the pictures told no story**.

## Never do this
```js
const SETS = [plaza, resto, salon, room, cafe, ny, sunb];
beats.forEach((b, i) => sh(b.t, (t, d, T) =>
  SETS[i % 7](T) + ch({ ...VIC, suit: SUITS[i % 5], x: 500 + (i % 3) * 330, aR: [180, 40] }, T) +
  popg(1400, 230, pop(t, .3), 5, sign(620, 200, [b.word]))));
```
No loop, `map`, `forEach`, array of settings or `makeShot(...)` helper may create shots. Loops are fine *inside* a shot (a crowd, falling money). Helpers are fine for *props and sets*.

## Do this: four shots, four different pictures
```js
// "So he forged government letters": insert, no character at all. Pen writes, stamp hits.
sh(cue('forged') - .1, (t, d, T) => push(t, d, 1, 1.12, 900, 560, wallR() + desk(520) + candle(1560, 640, T, 1.7) +
  g(860, 630, 1.1, -4, paper(720, 800, T1x(0, -300, 40, 'RÉPUBLIQUE FRANÇAISE') + lines(0, -190, 560, 5))) +
  slam(T, cue('letters'), 960, 850, -14, stamp('OFFICIAL', 104))));

// "He asked for a bribe": tight two-shot over the candle, one leans in, the other freezes.
sh(cue('asked') - .1, (t, d, T) => push(t, d, 1.05, 1.2, 960, 520, dine2(T,
  { m: 'wink', aR: [14, 64, 80, 70] }, { m: T > cue('bribe') ? 'shock' : 'sus', sweat: T > cue('bribe') })));

// "caught the next train out": chase, scenery runs past, he waves from the window with the case.
// "too embarrassed to call the police": close-up, phone in a shaking hand, sweat, a receipt for 1 EIFFEL TOWER.
```

## The mute test
For each shot, cover the sign and mute the sound. Can a stranger say **what is happening**, as a verb? "He forges a letter", "he whispers", "he counts money" pass. "He stands there" fails: redraw it.

Write the verb in the shot list before coding:

| t | words | verb (who does what to what) | shot size | place | new drawing needed | sign? |
|---|---|---|---|---|---|---|
| 15.1 | forged government letters | pen writes, stamp slams | insert | desk at night | letter, pen, stamp | stamp only |
| 31.4 | asked for a bribe | leans in, whispers; victim freezes | close two-shot | restaurant | none | BRIBE? |
| 39.0 | caught the next train | waves from moving train | chase | station | train, suitcase | none |

If two rows share verb + size + place, change one of them now.

## Long videos (over 60 s)
Pressure to loop grows with length. Work in blocks of 8-10 shots: list, code, `check`, look, then start the next block. Each block needs at least one place and two props not seen before. A 2 minute film needs about 60 different pictures; if there is no time for that, tell the user and make a shorter, better film.

## What the audit measures
`render.js check` prints FAIL and locks `video` when shots come from a loop, most shots share one size, the lead repeats a pose, a layout or sign position repeats, backgrounds cycle, or the lead keeps changing colour. Passing is the minimum, not the goal: do not nudge numbers to satisfy it, change the picture. `--force` exists for deliberate exceptions the user has asked for.
