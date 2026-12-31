# Script patterns: Shorts and long videos

Two complete models: `examples/script-short/script.txt` (Starbucks) and `examples/script-long/script.txt` (Barings). Read the one you need in full, then fill the pattern with your own story. **Copy the pattern, never the sentences, the drawer or the umbrella.** A channel whose films share wording looks mass-produced.

## Short (35-58 s, 95-150 words, vertical)
One idea, one number, one joke, one loop.

| Seconds | Beat | Job | Starbucks |
|---|---|---|---|
| 0-3 | **Everyday action** | the viewer sees themselves | You tap your phone. You get a coffee. |
| 3-6 | **Wrong question** | a question whose obvious answer is wrong | So who just lent money to whom? |
| 6-14 | **Flip** | the surprising answer, shown on one person | YOU lent it. |
| 14-24 | **Scale** | from one person to the one big number | $1.75 billion |
| 24-30 | **Joke** | the unfairness in one line | A bank would pay you interest. Starbucks pays you... stars. |
| 30-36 | **Fair line** | "to be fair", so critics have nothing to say | Most of it does get spent. |
| 36-46 | **Second secret** | smaller number, darker | It counts forgotten money as income. |
| 46-52 | **Loop** | ends on the first question, so it plays again | Who's lending money to whom? |

No greeting, no "follow for more" in the voice. If the Short comes from a long film, use its best scene, end on the open question and link the film as the related video.

## Long (5-12 min; 800-1,600 words)
Better short and full than long and thin. Three things run through the whole film: **one person, one comparison, one unanswered question.**

| Part | Share | Job | Barings |
|---|---|---|---|
| 1 **Cold open** | 0-8% | a scene already happening, a small mystery, the big question | note with two words; how does one man break a bank? |
| 2 **You are in it** | 8-20% | put the viewer in the same choice; meet the comparison | you broke something: tell, or hide it in a drawer? |
| 3 **It grows** | 20-35% | same action, bigger each time; why stopping is hard | drawer, basement; double or nothing |
| 4 **Why nobody stops it** | 35-50% | who should have noticed; **plant the secret**; fair point | player keeps the score; the auditors' report |
| 5 **The bet** | 50-60% | the most dangerous idea explained with something from the street | umbrella insurance |
| 6 **The break** | 60-75% | the best scene, short sentences, one quiet human moment | Kobe, then the falling market |
| 7 **The bill** | 75-88% | the unbelievable number; who paid, who did not | one pound; bonuses |
| 8 **The secret opens** | 88-96% | the planted detail changes who is to blame | the inquiry: people had not done their jobs |
| 9 **Close** | 96-100% | one thing the viewer can use, then the answer to second 5 | ask who's checking; "I'm sorry." |

Every part ends on a line that pulls into the next: "It starts with a drawer." "So Nick needs a new kind of bet." If a part can end with a full stop and silence, a viewer can leave there.
For 10+ minutes add a second person with their own goal (a clerk, a rival, a victim). Do not add background.

### Secret map of the model
| Secret | Planted | Reminded | Paid off |
|---|---|---|---|
| What the note said | 0:05 | "I'll tell you. But not yet." | last line |
| Who else was to blame | auditors' report, part 4 | "Remember that report?" | part 8 |
| The drawer | part 1 | basement | opened in part 7 |

## Feelings
Start every line with one feeling. **Neighbouring lines must differ**: whisper then shout, joke then silence. Never the same feeling three times running, at least 8 different ones per minute in a Short, and one sincere quiet moment for victims: no jokes about them. The numbers behind this are in `voice-reference.md`.

`[whispers] [softly] [sad] [sighs] [deadpan] [serious] [calm] [warmly] [mischievously] [curious] [sarcastic] [nervous] [gasps] [amazed] [laughs] [excited] [panicked] [angry]`

The same file works in ElevenLabs (paste all of it) and in `voice.py`. `[pause=0.5]` works only in `voice.py`; delete it or use "..." in ElevenLabs.
