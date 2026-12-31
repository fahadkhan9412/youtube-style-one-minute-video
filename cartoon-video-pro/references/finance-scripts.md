# Scripts for finance channels: frauds, earnings, startups

A flat 10 minute Enron script had correct topics and still bored people: 76% of its sentences were 6-10 words long, only 8 of 180 were questions, nobody spoke, the ending was given away in the first 20 seconds, and it read like a list ("Banks lent money. Every lender trusted. Auditors signed."). Compare it with `examples/enron-chapter/script.txt`.

## Before writing: find these five things
1. **One person who wants something** and has something to lose (whistleblower, trader, founder, clerk). Not "the company".
2. **One scene nobody would believe**: secretaries pretending to trade on a fake floor.
3. **One real, short quote.** Exact words, with a source.
4. **One object** a child can draw: letter, lemonade stand, shredder.
5. **The question the whole video answers.** Do not answer it until the last fifth.
No scene and no person means the topic is not ready. Research more or choose another.

## Opening (first 20 seconds)
| Never | Do |
|---|---|
| "Welcome to..." "Our story starts in Houston" | a date, a person, an action: "August, 2001. An Enron vice president writes a letter to her boss." |
| Tell the ending and the trick | show the danger, hide the how |
| Three big numbers | no numbers, or one |
Order: **action → real quote → stakes → injustice or surprise → question**.

## Every 30-45 seconds: one loop
question → scene → "but" → surprise → new question. Close a small question while a bigger one stays open: "That was the small trick. The big one had the government's permission."
Say the next loop's bait as the last line of the chapter.

## Rhythm
Long sentence to build, then a punch. "The analysts walk through. They watch. They nod." At least one in ten sentences has 1-3 words; use one long run (15-20 words) per half minute. Join facts with **but / so / until / then**, never "also" or "meanwhile".

## Explain money with things, not terms
- Every term gets one picture before its name: mark-to-market = being paid today for lemonade you hope to sell in ten years.
- One number per scene, compared to life: "every family in Houston could have had a car". Only make a comparison you calculated.
- $ per person, per day or per second is stronger than billions.

## Three story shapes
**Fraud:** person notices → danger to that person → how everyone was fooled (scene) → small trick → big trick → why nobody asked → collapse from inside one room → who paid → the same sign to watch for today.
**Earnings:** the number that looks good → "so why did the stock fall / why is the boss worried?" → follow one dollar through the company → the line hidden in the report → who wins, who pays → what to watch next quarter. Never read the income statement aloud.
**Startup:** the embarrassing beginning → the bet that should have failed → money running out (date, bank balance) → the one decision → the cost of winning → the question still open. For a failure, start in the last week.

## Voice direction
Write feelings into `script.txt`; `voice.py` performs them:
```
[slow] August, 2001. An Enron vice president writes a letter to her boss.
[voice=af_heart slow pause=0.45] I am incredibly nervous that we will implode in a wave of accounting scandals.
[fast loud] Phones are ringing! Screens are flashing!
[slow pause=0.55] There's just one problem. It's a stage.
```
`slow fast soft loud`, `pause=0.6` (silence AFTER the line), `voice=NAME` for quotes. Default narrator `am_fenrir`; `am_puck` and `bm_fable` are lively too. `am_michael`, `am_adam`, `am_onyx` measured flat. Use silence before a reveal, soft for secrets, fast for chaos; most lines need no tag.
`voice.py` also writes `elevenlabs.txt`: the same script with audio tags for ElevenLabs v3. That sounds more human than the built-in voice. Paste it there, then use `voice.py PROJECT --input file.mp3`.

## Truth
Finance viewers check. Look up every date, number and quote in two sources before the voice is made.
- Compute time spans yourself. (Enron: loss announced 16 Oct, bankrupt 2 Dec 2001 = 47 days, not "24". The fall from $90 to cents took over a year.)
- Disputed: say so, it adds drama: "Enron denied it. Then a former executive admitted it."
- Never invent quotes, headlines or a named person's role. An invented character must not resemble a real executive.
- Living people: only what courts or serious sources established. No investment advice.

- Label every fact while researching: VERIFIED (source and date), UNVERIFIED, or GUESS. Only VERIFIED ones enter the script. Re-check prices, rates and rankings on the day the voice is made.
- Important numbers get `source(T, t0, t1, "Source: SEC filing, 2001")` on screen for 3 s or more, and the full list goes in the description.
- Every finished video carries "Educational only, not financial advice" on screen once and in the description. No buy or sell calls, no promised returns.

## The middle that most channels skip
- **The fair counterargument:** give the other side its best sentence before you answer it. Trust rises.
- **Who benefits, who pays:** one picture each.
- **One thing the viewer can check** in the next company they read about.
- At most two open questions at once; close one before opening a third.

## One comparison all the way through
Choose one everyday picture (a lemonade stand) and return to it at every step: first glass, first lie, empty basket. A new comparison for every term confuses people.

## Place names
Company and fraud stories happen somewhere real: name the place once. General explainers ("how gas stations earn") name no country and use percentages, so every viewer feels addressed. If the user has a rule about this, theirs wins.

## Title and thumbnail come before the script
If nobody clicks, the script does not matter. Before writing, deliver 10 titles and 5 thumbnail texts and let the user choose.
- Put the searchable name in the first four words: "Enron: The Fake Trading Floor That Fooled Wall Street", not "The Day the Lights Went Out".
- The thumbnail has 3-4 words and never repeats the title. Title explains, thumbnail makes you feel: "NOBODY WAS WORKING".
- The first 5 seconds must show what the title promised.
- Promise only what the video proves.
- Also deliver: two-line description with the keyword first, sources, chapters, one debate question for the pinned comment, and three moments that work as Shorts linking to the full video.

## Every video is its own film
YouTube does not pay for mass-produced, templated videos. New research, new structure and new drawings each time; never copy another channel's script, title or thumbnail. The user approves script, title, thumbnail and final video before anything is published.

## Check it
```bash
python3 $S/scripts/script_check.py project/script.txt
```
It FAILs flat rhythm, missing questions, no person, no quote, no voice direction, dead phrases and long flat stretches. It cannot judge whether the story is good. Then answer honestly: where would a tired viewer click away? Cut there.
