# Long videos (90 seconds to 15 minutes)

A 10 minute film was once made with this library in one go. It had about 300 cuts, random arm poses, random sizes and random sign positions, and it was still boring: more than half the film was one laboratory whose wallpaper changed colour, people froze for 2-3 seconds, and signs said "SINCE", "WHERE", "THOUGHT". **Random variation is not variety.** Variety means a new place, a new object or a new action that comes from the script.

## Be honest about size first
A 10 minute film at this quality is about 250-300 different pictures and 15,000 lines or so of drawing work. Tell the user before starting:
- 3-4 excellent minutes beat 10 weak ones; offer that first
- if they want the full length, deliver chapter by chapter and get approval of chapter 1 before continuing
- never stretch material: cut the script until each sentence earns its picture

## Build it as chapters
1. **Script in chapters of 30-45 s**, each with its own question, turn and last-line hook into the next. Write the whole film first.
2. **Voice for the whole film once**, so all times are final.
3. **Chapter table**, before any code:

| ch | seconds | question | main places (new!) | new props | visual idea nobody expects | mood/colour |
|---|---|---|---|---|---|---|
| 1 | 0-38 | who is this man? | harbour, coat pocket, lab door, bulb wall | ship, coins, dynamo | his head opened, machine inside | sunset, blue |
| 2 | 38-75 | can he beat Edison? | ditch, office tower, train | shovel, contract, coil | boxing ring AC vs DC | grey, then red |

No place may appear in more than two chapters. If the lab returns, it returns changed: burned, empty, at night, seen from the ceiling, as a floor plan.

4. **One file per chapter**: `project/shots/01-arrival.js`, `02-ditch.js` ... They are joined in name order and share one scope, so give props unique names. Put cast and shared props in `00-cast.js`.
5. **One chapter at a time**: shot list, code, `check`, look at the sheet, fix, then the next. Your attention for chapter 9 must equal that for chapter 1; do not write several chapters in one go.
6. After the last chapter run `check` once more; the audit also compares chapters with each other.

## Chapter recipe (30-40 s, 16-20 shots)
- 3-4 new places, each used for 1-3 shots
- 3 inserts with no character: hand, letter, machine, calendar, map
- 2 graphic ideas: comparison, map route, bar race, cutaway, giant number
- 1 metaphor shot: boxing ring, tug of war, chess, cage, house of cards
- 1 big physical event: explosion, collapse, crowd, chase, storm
- 1 quiet shot held 3 s for emotion
- 2-3 special transitions, only where place or time changes

## Turn any sentence into a picture
When the first idea is "he stands in a room and talks", take the next question instead:
1. What **object** does the sentence hang on? Show it huge.
2. What did someone **do** with their hands?
3. What **number** is in it? Let it race, stack or fall.
4. What does it **feel like**? Draw the metaphor literally.
5. **Where else** could this be seen from: outside the window, underground, inside the machine, from above, on a map?
6. What happened **one second later**?

| Sentence | Weak | Strong |
|---|---|---|
| "He worked day and night" | man at desk, sign NIGHT | sun and moon race past the window, clock hands spin |
| "Edison just laughed" | man smiling, sign LAUGHS | face fills the screen and shakes, HA! flies out |
| "He ended up digging ditches" | man in room, sign DITCHES | cutaway of the ground, rain, happy people stepping over him |
| "AC would beat DC" | two men, sign AC | boxing ring, knockout punch |
| "He had an idea" | bulb next to man | the head opens, gears and lightning inside |

## Text that earns its place
Never print a word because it was just spoken. Use text for: a **number** (`tally`), a **name plus a joke** (`nameCard`: "talks to lightning"), a **shout** (`says`), a **headline** (`headline`), a **contrast** (PROMISED $50,000 / GOT $2), or a **document** the viewer can read. Aim for text in fewer than half the shots, and never on a face.

## Rhythm over minutes
Vary the speed: 6-8 fast shots (1-1.5 s), then one slow shot (3 s). Change the music mood at the main turn if you can. Every 60-90 s do something the film has not done yet: a map, a silent beat, black and white "old film", a view from above.

## What the audit adds for long films
From 20 shots on, `check` FAILs when one place fills too many shots (25%, or 12% from 60 shots; colour changes are ignored), when fewer than half of the shots contain anything newly drawn, when any run of 15 shots has fewer than 5 with something new, when over a third of shots are frozen, or when most signs repeat a spoken word. The remedy is always a better picture, never a trick to pass.

Rendering takes roughly 1.5-2 times the film's length on 4 cores. Run it in the background.
