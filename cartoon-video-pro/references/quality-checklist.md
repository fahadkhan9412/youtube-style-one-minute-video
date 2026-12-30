# Quality checklist

Look at every frame on the contact sheets. Fix anything that fails, then check again.

**Reads in half a second**
- [ ] One clear subject; the eye goes to face, action or sign first
- [ ] Sign text spelled correctly, 1-3 words, fully inside its board and the frame
- [ ] Nothing important hidden: no sign over a face, no plant or money over text

**Not a template**
- [ ] Sign covered and sound off, every shot still shows a clear action
- [ ] Look at the sheet from a distance: no two pictures look like copies
- [ ] Objects named in the script are drawn, not only written on a sign
- [ ] Lead has the same clothes and skin throughout

**Not empty**
- [ ] No large area of flat colour except as deliberate space around a sign
- [ ] All four corners contain something
- [ ] Extras, animals, steam, traffic or falling items moving in the background

**Drawn correctly**
- [ ] Nothing floats: feet, piles, cats and lamps rest on something
- [ ] No black gaps at frame edges during zoom, pan or split
- [ ] Limbs connect; held items are in the hand
- [ ] Same character has the same face, hat and suit in every shot
- [ ] Set matches the story's place and period

**Edit**
- [ ] Average shot 1.7-2.5 s; none over 4 s except a final hold
- [ ] Neighbouring shots differ in size, colour or place
- [ ] Each key word has its picture on that word
- [ ] First frame already shows character and setting; no blank or title-only opening
- [ ] Ending has a clear last image

**Sound**
- [ ] `mix.py` reports the voice 12-18 dB above the music
- [ ] All script words appear in `words.json`; none were cut
- [ ] Every sign, stamp and object action has a sound

**Delivery**
- [ ] ffprobe: 1920x1080, expected length, audio present
- [ ] Stills taken from the final MP4, not only from the checker
- [ ] User told about anything unverified (facts, listening, reference access)

## Common faults
| Fault | Fix |
|---|---|
| Sign cropped at the end of a shot | camera zooms in; move the sign 100 px inward or lower z1 |
| Black strip at the edge | extend the set to -300..2300 or move cx nearer 960 |
| `cue: ... is not in words.json` | the recogniser spelled it differently; use a neighbouring word from the printed list |
| Shot order warning | a cue matched an earlier word; use a longer phrase or the nth argument |
| Face looks odd | brows and mouth fight; change mood or remove `talk` |
| Voice sounds rushed | tempo above 1.18: cut words, do not speed up |
| Shots feel samey | change three mid shots into a close-up, an insert and a split |
| Flicker | something uses Math.random or Date; use `rnd(i)` and `T` |
