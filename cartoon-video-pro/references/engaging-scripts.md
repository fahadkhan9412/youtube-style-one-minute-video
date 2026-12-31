# Script writing skill: never sound like a textbook

Read this before writing any narration. A viewer does not leave because the topic is dull; they leave when the next sentence is predictable. A textbook gives **information in order**. A story gives a **problem, then makes you wait**.

Study two finished scripts: `examples/enron-chapter/script.txt` (scene and danger) and `examples/enron-chapter-2/script.txt` (explains a hard accounting trick without one accounting word).

## The test for every line
Keep a line only if it does at least one of these. Otherwise cut it, even if it is true.
1. Makes the viewer ask "what happens now?"
2. Surprises
3. Can be drawn as somebody doing something
4. Makes them laugh, worry or get angry

## Textbook → spoken
| Textbook | Spoken |
|---|---|
| Regulators let Enron use mark-to-market accounting. | You open a lemonade stand. Your neighbour promises to buy a glass every day, for the next ten years. So how much money did you make today? |
| Enron recorded anticipated future profits immediately. | You haven't squeezed a single lemon. Wrong! says Enron. You made ten years of profit. Today! |
| Compensation structures incentivised overestimation. | And your bonus? It depends on the guess. So you guess bigger. |
| The Blockbuster partnership failed to generate revenue. | And the money it really brought in? Zero. Not one lemon. |
| Enron was founded in 1985 through a merger of two pipeline companies. | Cut it, or give it one line when the story needs it. Nobody came for the founding date. |

How to convert: find **who does what to whom**, use the present tense, take out the abstract noun (recognition, compensation, implementation), put an object in its place, then ask the question before giving the answer.

## Eight ways to explain so that people lean in
Use a different one each time, at least one per minute.
1. **Put the viewer in the chair.** "You open a lemonade stand." They must decide before you tell them.
2. **Wrong answer first.** Let them guess, then "Wrong!". Being wrong keeps attention better than being told.
3. **Question, silence, answer.** `[pause=0.5]` between the two. The silence does the work.
4. **The object that changes.** One basket: full, half, empty. The picture explains, the voice comments.
5. **Shrink it.** A billion becomes one family, one payslip, one day. Calculate it, never guess.
6. **Act it out.** Two characters argue: "It's a loan." "Then why did you call it a sale?" Never put invented words in a real person's mouth; use an invented clerk or customer.
7. **Make the bad idea sound good first.** "For gas, this wasn't crazy." The viewer agrees, then falls into the trap with them.
8. **Say the name last.** Explain the trick, and only then, if needed: "Accountants call it mark-to-market."

## Keep them past every exit
Viewers get a chance to leave each time a topic closes, so never close one without opening another.
- **0-5 s:** something is already happening. No greeting, channel name, or "in this video".
- **By 20 s:** the big question of the video is asked.
- **Every 30-45 s:** a surprise, a reversal or a new question.
- **Halfway:** the biggest twist so far, "that was the small trick".
- **End of each part:** one line of bait: "So where do you hide an empty basket?"
- **Last 10 s:** answer the big question, echo the first line, stop. No summary, no "here is the lesson".

Vary the feeling too: tension, then a joke, then shock, then quiet. Three tense minutes in a row become flat.

## Eye-catching explanations: write the picture with the words
For each beat write both columns before the voice is made. If the right column says "man stands next to text", the line is not ready.

| Voice | Picture |
|---|---|
| You haven't squeezed a single lemon. | giant basket tips over, one fly comes out |
| You made ten years of profit. Today! | cash pours out of a jug that has no lemonade |
| So you guess bigger. | the pencil adds a zero, looks around, adds another |
| It's a test. In four cities. | huge curtain opens on one tiny television |
| You sell it. To a company run by your own finance chief. | same man on both sides of the table, changing hats to shake his own hand |

Rules: the picture shows **what the words do not say** (the joke, the lie, the result). Something changes on the stressed word (`cue("word")`). On-screen text is at most 4 words and never repeats the sentence.

## Workflow: five passes
1. **Dig.** Collect 20 facts. Mark the 5 that would make a friend say "no way". Those are the script; the rest is support or gets cut.
2. **Tell it.** Write it as a voice message to a friend, no notes, bad grammar allowed.
3. **Cut.** Remove a quarter. Start with the first two sentences; most scripts begin at the third.
4. **Charge.** Add the questions, wrong answers, short punches, one quote with its own voice, and voice directions (see `finance-scripts.md`).
5. **Check.** `python3 $S/scripts/script_check.py project/script.txt`, then answer in writing for the user: the 3 places a tired viewer would leave, and what you changed there.

The checker finds textbook words, flat rhythm, missing questions and lines nobody can draw. It cannot tell whether the story is good. Do not sprinkle questions to satisfy it: a question earns its place only if the viewer wants the answer.

## What to hand the user
10 titles and 5 thumbnail texts → script with voice directions → voice/picture table → secret map (`viewer-secrets.md`) → fact list with sources → the 3 weak spots. **Wait for their OK before making the voice.**

## Fun is not false
Drama comes from order, contrast and silence, not from inventing. Keep the exact figure, say what is disputed, include the point in the other side's favour, and never call something a crime unless a court or official source did.
