# Cartoon Video Pro: AI ke liye skill pack

Yeh pack AI ko sikhata hai ke basic video ke bajaye advanced cartoon video kaise banani hai. Is mein likhi hui instructions bhi hain aur chalne wala code bhi.

## Kis AI par chalega
Aisi AI chahiye jo computer par **commands chala sake**, jaise Claude Code, Codex ya Cursor. Sirf baat karne wala chatbot script likh dega, lekin video file nahi bana sakega.

Computer par yeh hona chahiye: Python 3.10+, Node.js 18+, ffmpeg, aur taqreeban 2 GB jagah. Windows par WSL istemal karein.

## Kaise lagana hai
- **Claude Code:** folder `cartoon-video-pro` ko `~/.claude/skills/` mein rakh dein.
- **Koi aur AI:** folder apne project mein rakhein aur neeche wala message bhejein.

## AI ko yeh message bhejein
> `cartoon-video-pro/SKILL.md` poori parho aur us ke har step par amal karo. References bhi parho. Topic: **[yahan topic likhein]**. Length: 60 second. Pehle setup chalao, phir script, voice, shot list aur shots banao. `render.js check` chala kar contact sheets khud dekho aur jab tak quality checklist poori na ho, theek karte raho. **Koi loop ya template mat banao: har shot haath se alag likho, jismein kahani ka asal kaam nazar aaye. Pehle mujhe shot list dikhao, phir code likho.** Check mein koi FAIL ho to video render mat karo, aur `--force` istemal mat karo. Aakhir mein contact sheets aur final.mp4 dono do.

Apna voiceover ho to yeh bhi likhein:
> Voiceover meri file `voice.mp3` se lena, aur animation usi ke lafzon ke saath sync karna.

## Pack ke andar kya hai
| File | Kaam |
|---|---|
| `SKILL.md` | Asal instructions, step by step |
| `references/` | Script, shot design, code ki guide, quality checklist |
| `lib/` | Characters, camera, sets aur props ka code |
| `scripts/` | Setup, voice, word timing, checker, render, music aur sound effects |
| `examples/emu-war/` | Chota example, comments ke saath |
| `examples/eiffel-tower/` | Poori 60 second ki video ka code, 32 shots |

## Video fake ya template to nahi? Khud check karein
AI se `sheet_1.jpg`, `sheet_2.jpg` maangein. Agar tasveeron mein wohi pose aur wohi layout bar bar ho, sirf background badla ho, to yeh likhein:
> Yeh template video hai. `references/no-templates.md` parho aur saare shots dobara likho. Script mein jo cheez boli gayi hai (khat, rishwat, train, police) woh screen par hoti hui dikhao.

## Agar result phir bhi basic lage to AI ko yeh likhein
- "Har 2 second baad naya shot do, aur close-up, split screen aur wide shots badal badal kar lagao."
- "Frames khaali hain. Har set mein kam se kam 5 layers aur chalte hue log dalo."
- "Is topic ke liye naye props banao, Paris wale set dobara istemal na karo."
- "Contact sheet dekh kar 10 ghaltiyan khud nikalo aur theek karo."

## Yaad rakhein
- Tayyar layouts 16:9 (YouTube) ke liye hain. Shorts/TikTok ke liye AI ko har shot 9:16 mein dobara design karna hoga.
- Built-in awaaz aur lafzon ki timing English ke liye hai. Hindi/Urdu voiceover ke liye AI ko koi aur timing model lagana hoga ya `words.json` khud banana hoga.
- Sachi kahani ho to facts publish karne se pehle check karein.
