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
| `examples/enron-chapter/` | **Sab se behtar example:** finance fraud story, 58 second, 36 alag shots |
| `examples/tesla-chapter/` | lambi video ka aik chapter, 38 second, 21 alag shots |
| `examples/emu-war/` | Chota example, comments ke saath |
| `examples/eiffel-tower/` | Poori 60 second ki video ka code, 32 shots |

## Sab kuch is ek pack mein hai
| Cheez | Kahan |
|---|---|
| Script ka pattern, Shorts aur long dono | `references/script-patterns.md` |
| Shorts ki poori script (Starbucks) | `examples/script-short/script.txt` |
| Long video ki poori script (Barings) | `examples/script-long/script.txt` |
| Jazbaat wali awaaz ka namoona | `examples/voice-reference/reference.mp3` (sirf zip mein) |
| Awaaz ki naap aur jazbaat ki list | `references/voice-reference.md` |
| Animation ka behtareen namoona | `examples/enron-chapter/` |

## Shuru se aakhir tak poori video ka message (copy karein)
> `cartoon-video-pro/SKILL.md` poori parho, phir `references/script-patterns.md`, `engaging-scripts.md`, `viewer-secrets.md`, `finance-scripts.md` aur `voice-reference.md`. Topic: **[company]**. Type: **[Short / Long]**. Pattern follow karo magar misaal ke jumle copy na karo.
> **Step 1:** sirf script do, har line ke shuru mein jazba bracket mein, saath secret map aur sources. `script_check.py` ka result dikhao, phir ruk jao.
> **Step 2:** main ElevenLabs se MP3 bana kar dunga. Usay `voice.py --input ... --keep-pauses` se lagao aur `voice_check.py` chalao.
> **Step 3:** pehle 30-60 second ki animation dikhao (`enron-chapter` wala level), phir ruk jao. Mere OK ke baad baqi video.

## Sirf script likhwani ho to yeh message bhejein
> `references/engaging-scripts.md` aur `references/viewer-secrets.md` poori parho aur pehli file ke **paanchon steps** follow karo. `references/script-patterns.md` ka pattern istemal karo (**Short** ya **Long**, jo main likhun). Topic: **[apna topic]**. Mujhe do: 10 titles, 5 thumbnail texts, script (awaaz ki hidayat ke saath), har line ke saamne picture ka idea, facts ke sources, **secret map** (kaun sa raaz kahan chhupaya aur kahan khola), aur woh 3 jagah jahan viewer video chhor sakta hai aur tum ne wahan kya badla. `script_check.py` ka result bhi dikhao. Awaaz ya video abhi mat banao.

**Purani boring script theek karwani ho:** script paste karein aur likhein: "Isay `engaging-scripts.md` ke mutabiq dobara likho. Facts na badlo, aur pehle/baad mein ka table do."

## Finance channel (fraud, earnings, startup) ke liye yeh message bhejein
> `cartoon-video-pro/SKILL.md`, `references/engaging-scripts.md`, `references/viewer-secrets.md`, `references/finance-scripts.md` aur `references/long-videos.md` poori parho. `examples/enron-chapter/` aur `examples/enron-chapter-2/` ki script aur shots dekho: mujhe yehi level chahiye. Kitabi zubaan bilkul nahi, har baat kahani, sawal ya misaal se samjhao. Topic: **[company]**. **Pehle sirf script likho**, har fact ke 2 source do, `script_check.py` pass karo aur script mujhe dikhao. Mere OK ke baad chapter 1 ki awaaz aur video banao, phir ruk jao.

**Awaaz mein asli jazbaat:** har video ke folder mein `elevenlabs.txt` ban jati hai. Usay ElevenLabs v3 mein paste karein, MP3 banayein, aur AI se kahein ke wohi MP3 istemal kare.

## Lambi video (90 second se zyada) ke liye yeh message bhejein
> `cartoon-video-pro/SKILL.md`, `references/long-videos.md` aur `references/no-templates.md` poori parho, aur `examples/tesla-chapter/shots.js` dekho: mujhe is level ki quality chahiye. Topic: **[topic]**. Poori script chapters mein likho, har chapter 30-45 second. **Pehle sirf chapter 1 banao** aur mujhe contact sheet aur video dikhao. Jab main OK karun tab chapter 2 shuru karna. Har chapter mein kam se kam 3 nayi jagah aur nayi cheezein haath se draw karo. Random pose ya deewar ka rang badalna variety nahi hai. `--force` istemal mat karo.

Poori 10 minute ki video ek hi message mein mat maangein: AI thak kar aik hi kamra baar baar dikhata hai. Chapter by chapter karwane se quality barqarar rehti hai.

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
