# youtube-style-one-minute-video

One-minute cartoon explainer videos made with code, plus the skill pack that teaches an AI to make them.

| Folder | What is in it |
|---|---|
| `cartoon-video-pro/` | The skill pack: start with `SKILL.md` (AI) or `README-URDU.md` (Roman Urdu guide) |
| `videos/` | Finished videos: Eiffel Tower v2 (final), v1 (first draft), the 21 s Emu War test, and Tesla vs Edison chapter 1 (38 s), Enron chapter 1 (58 s, the quality target) |
| `videos/eiffel-tower-source/` | Working files used for Eiffel Tower v2, kept for reference. They expect local audio and model files; for new videos use `cartoon-video-pro/` |
| `thumbnails/` | YouTube thumbnails (v2 is the current one) and their source |

## Make a new video

Needs Python 3.10+, Node 18+ and ffmpeg.

```bash
bash cartoon-video-pro/scripts/setup.sh   # once, downloads about 500 MB
```

Then follow the workflow in `cartoon-video-pro/SKILL.md`.

## Rebuild a thumbnail

```bash
cd thumbnails/source
node v2_compose.js    # writes out_v2.png; edit the title text in this file
```

Not included: the original voiceover recording, the reference channel's images, downloaded models and installed packages.
