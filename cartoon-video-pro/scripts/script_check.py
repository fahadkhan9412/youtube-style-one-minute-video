"""Is this script boring? Measures what makes viewers leave. Run it BEFORE making the voice.

  python script_check.py PROJECT/script.txt        exit code 1 when it FAILs
Passing does not prove a script is good. Failing means it is flat. Never add empty questions or tags to pass.
"""
import re, sys, statistics as st
raw = open(sys.argv[1], encoding='utf8').read(); wpm = 165
lines = [l.strip() for l in raw.splitlines() if l.strip()]
tags = [m[1] for l in lines if (m := re.match(r'\[([^\]]+)\]', l))]
text = ' '.join(re.sub(r'^\[[^\]]+\]\s*', '', l) for l in lines)
S = [x for x in re.split(r'(?<=[.?!])["\u201d]?\s+', text) if re.search(r'\w', x)]; L = [len(x.split()) for x in S]; n = sum(L); mins = n / wpm
fail, warn = [], []
band = sum(6 <= x <= 10 for x in L) / len(L); short = sum(x <= 3 for x in L) / len(L)
if band > .6: fail.append(f'{band:.0%} of sentences are 6-10 words: one flat rhythm. Mix 2-word punches with a 15-20 word run')
if short < .1: fail.append(f'only {short:.0%} of sentences are 1-3 words (need 10%): add punches like "It worked." "Nobody checked."')
q = text.count('?') / mins
if q < 1.5: fail.append(f'{q:.1f} questions per minute (need 1.5): the viewer has nothing to wait for')
turn = re.compile(r'\b(but|then|until|except|instead|yet|only|problem|so|suddenly|because|strange(st)?|worse|wrong)\b', re.I)
t = sum(bool(turn.search(x)) or '?' in x for x in S) / mins
HOOKS = r'welcome (back )?to|in this video|today we|our story (starts|begins)|let\'?s dive|let me tell you|imagine a world|have you ever wondered|here is the lesson|in conclusion|buckle up'
for m in re.finditer(HOOKS, text, re.I): fail.append(f'dead phrase "{m[0]}": cut it')
first = ' '.join(text.split()[:35])
if not re.search(r'\b(he|she|his|her|i|man|woman|trader|boss|founder|\w+ president|ceo|clerk)\b', first, re.I): fail.append('no person in the first 35 words: open on somebody doing something, not on a company')
voiced = any('voice=' in x for x in tags) or re.search(r'["\u201c]', raw)
if not voiced: fail.append('nobody speaks: use at least one real, sourced quote, with its own voice')
if len(tags) < 3 * mins: fail.append(f'{len(tags)} voice directions in {mins:.1f} min (need {3 * mins:.0f}): mark slow / fast / soft / loud / pause where the feeling changes')
run = best = 0; at = ''
for x, k in zip(S, L):  # longest stretch with no question, no punch, no turn
    run = 0 if ('?' in x or k <= 3 or turn.search(x)) else run + k
    if run > best: best, at = run, x
if best / wpm * 60 > 15: fail.append(f'{best / wpm * 60:.0f} s with no question, punch or turn, ending at: "{at}"')
num = re.compile(r'\d|\b(million|billion|hundred|thousand|percent|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)\b', re.I)
for i in range(len(S) - 2):
    if all(num.search(x) for x in S[i:i + 3]): warn.append(f'three number sentences in a row from: "{S[i]}". Keep one, compare it to something people know'); break
op = [x.split()[0].lower() for x in S]
for i in range(len(op) - 3):
    if len(set(op[i:i + 4])) == 1: warn.append(f'four sentences in a row start with "{op[i]}"'); break
print(f'{n} words, about {mins * 60:.0f} s, {len(S)} sentences, length spread {st.pstdev(L):.1f}, short {short:.0%}, questions/min {q:.1f}, questions+turns/min {t:.1f}, longest flat stretch {best / wpm * 60:.0f} s')
print('\n'.join(['FAIL ' + x for x in dict.fromkeys(fail)] + ['WARN ' + x for x in warn]) or 'No warnings. Now read it aloud: would you tell it to a friend like this?')
sys.exit(bool(fail))
