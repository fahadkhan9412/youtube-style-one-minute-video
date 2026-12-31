# Voice reference: what "with emotion" means

`examples/voice-reference/` holds the script and timings of the user's approved recording; the zip also holds `reference.mp3` (97 s). It was made with an ElevenLabs narrator from the script beside it. **It is a target for acting, not a voice to clone.** Do not use the MP3 as the voice of another video: it tells the Barings story.

## Measured
| | Flat 10-min film | Built-in voice with feelings | **Reference** |
|---|---|---|---|
| Pitch change from line to line (sd, semitones) | 0.6 | 1.7-2.1 | **4.9** |
| Loudness change from line to line (sd, dB) | 0.4 | 1.4-1.6 | **1.9** |
| Melody over the whole track (semitones) | 14 | 17 | **24** |
| Pauses over 0.25 s per minute | 0 | 15-17 | **30** |

The difference is not a nicer voice. It is that **each line starts somewhere else**.

## Per feeling (approximate, compared with the narrator's middle)
| Feeling | Pitch (semitones) | Loudness | Delivery |
|---|---|---|---|
| whispers | -5 | -3 dB | close, breathy |
| sad | -6 | -3 dB | low, small melody, no drama |
| deadpan | -4 | -2 dB | flat on purpose, after a pause |
| mischievously | -3 | -2 dB | slow, smiling |
| serious, calm | -2 | 0 to -2 dB | even |
| warmly | 0 | 0 | wide melody |
| nervous | 0 to +3 | +1 to +2 dB | short bursts |
| curious | +3 to +8 | 0 | rises at the end |
| sarcastic | +4 to +6 | +1 dB | stretched words |
| angry | +5 | +2 dB | hits the number |
| excited, laughs | +8 | +1 to +2 dB | widest melody |
| panicked | +5 to +8 | +3 dB | long gaps between shouts, not faster words |

The strongest moment is a jump: "A city is broken." (sad, -6) straight into "And the market FALLS!" (panicked, +5).

## Making it
**Best: ElevenLabs, by the user.** Model Eleven v3 or newer, stability Creative or Natural, paste `script.txt` with its brackets. Generate 2-3 takes. Listen that no bracket word is spoken. Then:
```bash
.venv/bin/python scripts/voice.py project --input voice.mp3 --keep-pauses
.venv/bin/python scripts/voice_check.py project
```
`--keep-pauses` matters: without it pauses are shortened, and with them the acting. If the user gives a recording, use it; never replace it.

**Otherwise: the built-in voice.** `voice.py project` performs the same brackets with pitch, speed and loudness. Livelier than before, clearly below the reference; say so to the user.

## Check
`voice_check.py` FAILs a flat voice and WARNs below half of the reference. `--lines` shows every phrase: look for neighbours with the same pitch and change the feeling of one. It cannot hear bad acting or a mispronounced name, so ask the user to listen.
