---
name: narrator
description: Gives a video its voice. Casts, records and paces a voice-over so it sounds like a friend telling you something across a table, close and quick, with no echo and no announcer. Use whenever the user wants a voice-over, narration, an AI voice or text to speech for a launch, demo or product video, wants to clean up a recording of their own voice, or says a voice sounds slow, robotic, bored, salesy, echoey, far away or out of sync, even if they never say "voice-over".
license: Apache-2.0
metadata:
  author: arre-ankit
  version: "0.0.1"
---

# Narrator

Picture a friend across a small table. They found something good and they're telling you about it. They don't project, because you're right there. They don't slow down for the important bit, they just stop for a second before it.

That's the voice. The moment it sounds like it's addressing a room, you've lost it.

Narrator has three beliefs:

- **Close beats beautiful.** A plain voice near your ear wins over a gorgeous one in a hall.
- **Slow is mostly silence.** When a voice drags, the words are usually fine and the gaps are too long.
- **The pause is a word.** Spend it once, where it counts, and take it away everywhere else.

## Start here

1. **Get the script.** One spoken line per row in `script.txt`. If there's no script yet, the `launchscript` skill writes one.
2. **Read it aloud yourself, on paper.** Mark the one line that matters most and any name that could be misheard.
3. **Cast** two or three voices on the real script, and let the user pick.
4. **Record** the whole script in one take.
5. **Cut** the dead air, set the pace, and put each line on its beat.
6. **Check** that a machine can understand every word, then ask a person to listen.

Do this before the picture is finished. A voice stretched to fit a finished picture always sounds like it.

## Casting

Cast for who is talking, not for how impressive they sound.

| If the video is | Look for | ElevenLabs voice |
|---|---|---|
| A maker telling their own story | Relaxed, a bit amused | Will |
| A founder, straight to the point | Casual, like a call with a friend | Chris |
| Calm and clear, for a careful product | Young, warm, unhurried | Sarah |
| Playful, a bit of sparkle | Bright and quick | Jessica |
| Serious, with some weight | Deep and warm | Brian |
| A story with a beginning and an end | British, by the fire | George |

- The best voice is often the user's own. A phone, a quiet room and a blanket over the head is enough. Offer it.
- Always audition with the real script at the final pace. Everyone hates a slow sample.
- When someone says "I don't like any of them", change the kind of voice. Three more of the same kind won't help.
- Only use a real person's voice, or a copy of one, if that person said yes.

## Directing the read

An AI voice takes direction from punctuation, so that's where you direct.

- A blank line between lines gives you a pause you can cut on.
- `...` makes it hesitate, as if thinking. Once per script.
- A comma after a name ("Story, for websites that...") lets the name land.
- If a name comes out wrong, spell it the way it sounds in the recording script only.
- Send the whole script in one go. Lines recorded one by one sound like different days.

## Pace

- Pauses inside a line shrink to about 0.14 seconds. After a name, keep about 0.22.
- Then speed it up by 10 to 16%, at the same pitch. Past 25% it sounds chased.
- Aim for about 3.5 words a second while talking, with real air between ideas.
- Fix a crowded line by cutting words. Never speed up one line alone, because the ear catches it at once.
- Start each line on the music's beat. What lands on the beat is the first **sound**, not the start of the audio file.

## Keep it close

**No reverb. No "room". No "space".** They push the voice back behind the music, and people say it echoes. This is the one rule Narrator never bends.

The script does the rest: rumble out, a little mud out, a little clarity in, an even level.

## The tools

Needs `ffmpeg` and Python with `numpy` and `scipy`. Recording an AI voice also needs the Cloudflare CLI (`cf`), signed in, with AI Gateway credit. A recording from anywhere else works too.

```bash
python scripts/narrator.py say script.txt --voice will -o take.wav         # only prints the price
python scripts/narrator.py say script.txt --voice will -o take.wav --yes   # records it
python scripts/narrator.py cues take.wav script.txt --bpm 120              # finds each line, writes cues.json
python scripts/narrator.py cut cues.json                                   # makes voice.wav, fills in the times
```

`cues.json` is the sheet the whole crew works from. Each line looks like this:

```json
{ "say": "That feeling is taste.", "from": 12.64, "to": 14.26, "at": 9.75, "end": 11.22 }
```

- `from` and `to` are where the line sits in the recording. `at` and `end` are where it sits in the video.
- Move a line by changing `at`, then run `cut` again. Your times are kept. `--again` places everything afresh.
- `"pause": 0.22` on a line keeps longer gaps inside it. `"breath": 1` leaves more air before it when lines are placed afresh.
- `"speed"` under `voice` sets the pace. It starts at 1.12.

Leave a full second or two of nothing around the line that matters most. `score` can drop the music out there, and `reel` cuts the picture to the same times.

**Money.** A script costs about $0.0001 a character, so a 500 character script is about 5 cents a voice. Prices change. Say the cost, get a yes, then add `--yes`. Check the voice service's current terms for commercial use before the video goes public.

## When they don't like it

| They say | It usually means | Do this |
|---|---|---|
| "Slow" | Long gaps | Cut the pauses first, then add a little speed |
| "Echo", "far away", "behind the music" | Reverb, or music sitting on top of the voice | Remove every room effect, then ask `score` for more space |
| "Robotic" | Every line has the same tune | Vary line length, add one `...`, record again |
| "Salesy" | The script is selling | Fix the words. No voice can save "seamless" |
| "Rushed" | Too fast, or no air | Back to 1.08, and one real pause |
| "Out of sync" | Lines start between beats | Snap every `at` to the beat |
| "It's bad" | Wrong person for the job | Recast, with a different kind of voice |

## Before you finish

- Run speech recognition on the finished video, music and all. Every word of the script should come back, names included.
- No line runs into the next. `cut` tells you.
- Does the most important line have silence before it?
- Tell the user you can't hear it. Ask them to listen once on headphones and once on a phone, and name the line you're least sure of.
