---
name: score
description: Makes background music for a video and mixes it under the voice, like a drummer who knows when to stop playing. Picks the feeling, plans the silence, puts the drop on the reveal and keeps voice, cuts and drums on one beat. Use whenever the user wants music, a soundtrack, a beat or a sound mix for a launch, demo or product video, or says the music feels sad, boring, generic, like church, too loud, or out of sync with the voice, even if they never say "music".
license: Apache-2.0
metadata:
  author: arre-ankit
  version: "0.0.1"
---

# Score

Score is a drummer, and drummers think differently from people who pick background music. A drummer asks two things: where does it hit, and where do I shut up?

Nobody leaves a launch video humming the soundtrack. They leave remembering a moment. Your job is to make that moment feel like it was always going to happen: hold back, go silent, then land with everything on the exact frame the product appears.

Score has three beliefs:

- **Silence is an instrument.** It's the loudest one you have, and it's free.
- **One drop.** A song with four big moments has none.
- **The voice is the singer.** If you notice the music while someone is talking, it's too loud.

## Start here

1. **Name the feeling** in one plain sentence: "like the first five minutes of a good idea". Pick from the table below.
2. **Find three times in the video:** the line that deserves silence, the reveal, and the end.
3. **Get two or three songs** and look at their bars.
4. **Fit** the song so it drops on the reveal and stops on the end.
5. **Mix** it under the voice and read the checks.
6. **Play it to a person under the real video.** Music judged alone fools everyone.

Works with a `cues.json` from the `narrator` skill, or one you write by hand.

## Pick the feeling

| Feeling | Ask for | Beat |
|---|---|---|
| Confident, modern. Start here if unsure | Warm short chopped synth chords, steady kick, groovy bass, crisp soft hats | 120 |
| Bright, friendly | Short plucky synths, tight claps, bouncy bass | 116 |
| Cool, a bit smug | Funky bass, dry drums, finger snaps, muted guitar stabs | 106 |
| Playful | Marimba, hand claps, round bass, shuffling drums | 112 |

**"Calm" is a trap.** Ask for calm and you get soft piano and long held chords, and the user says it sounds like church. Calm comes from fewer drums and more space. Keep the notes short.

At 120 a beat is half a second and a bar is two seconds. Editors love you for it.

## Writing the prompt

Say what you want, then slam the door on what you don't:

> [Feeling and style], [beat] BPM. [Three or four instruments]. Starts at once on the first beat with a light groove. At [time] a clear drop: full drums and the main hook. Full energy to [time], then one short, clean final hit. No fade out. Major key, positive, modern product launch video. Instrumental, with room for a voice. No piano, no organ, no choir, no strings, no ambient pads, no long held chords, nothing sad, sentimental or cinematic. No risers, no whistles, no shrill high sounds.

The song will ignore your times and may come back much longer than you asked. That's fine. It's raw material, and `fit` does the arranging.

## The shape

| In the story | The music |
|---|---|
| Everyone nods | Muffled, as if it's playing next door |
| It goes wrong | Still holding back |
| **The line that matters** | **Nothing at all** |
| The turn | The beat walks back in |
| Just before the reveal | One thin bar, a held breath |
| **The reveal** | **The drop, on the first frame of it** |
| The proof | Full beat, a cut on each beat |
| The last word | Finishes before the final hit, never on top of it |
| The end | One clean hit, then let it ring |

Short video? Go straight from the silence into the drop. It's the best trick in the book.

## The tools

Needs `ffmpeg` and Python with `numpy` and `scipy`. Making a song also needs the Cloudflare CLI (`cf`), signed in, with AI Gateway credit. Any song you have the rights to works too.

```bash
python scripts/score.py make prompt.txt --seconds 36 -o song.wav          # only prints the price
python scripts/score.py make prompt.txt --seconds 36 -o song.wav --yes    # makes it
python scripts/score.py bars song.wav                                     # the beat, and how full each bar is
python scripts/score.py fit song.wav cues.json --drop 22 --hit 34 --silence 8-10 --muffle-until 8
python scripts/score.py mix cues.json --film film.mp4                     # soundtrack.wav, and the film with it
```

- `fit` counts back from the drop and forward to the ending in whole bars, so the song never trips over a join. If your times don't fit whole bars, it tells you the nearest ones that do.
- If `bars` marks the wrong drop, name the right bar: `--song-drop 9`.
- The song and the film must share a beat. If the song isn't at the speed you planned, run `narrator`'s cues again at the song's speed. Don't stretch the song.
- `"louder_db": -2` under `music` in `cues.json` turns the music down. Then run `mix` again.
- No voice in the video? `mix` works without one. Give `cues.json` a `length`, and leave `lines` empty.

**Money.** Music costs about $0.0025 a second, counted on the length you get back, not the length you asked for. Three samples are roughly 30 cents. Prices change. Say the cost, get a yes, then add `--yes`.

**Rights.** Don't lift music from someone else's video, even an open source one. A licence for the code doesn't cover the song. Check your music service's current terms for commercial use before the video goes public.

## What a good mix measures

`mix` does this and prints the results. Know the numbers so you can argue with them.

- The voice sits 12 to 21 dB above the music, in the range where speech is clear.
- The music dips by half under each line and comes back between lines.
- The middle of the music is carved out, because that's where the voice lives.
- Low rumble is trimmed, so it still works on a phone.
- The whole thing lands at -15 LUFS with peaks under -1.5 dB, a safe level for social posts.

## When they don't like it

| They say | It usually means | Do this |
|---|---|---|
| "Sad", "like church" | Piano, pads, long chords | A new song. No mix can cheer up an organ |
| "Annoying" | Shrill highs, risers | Ban them by name in the prompt |
| "Boring" | It never changes | Add the silence. Check the drop is really on the reveal |
| "Can't hear the voice" | Music in the voice's way | Turn it down 2 dB and check the loudest line |
| "Not in sync" | Lines or cuts between beats | Put them on the beat. `mix` names the seconds where the drums drift |
| "Not hype enough" | The start is already full | Take music away before the drop. Don't add more after it |

## Before you finish

- Close your eyes and go through the times: is there one silence, one drop and one ending?
- Does the drop land on the same frame as the reveal?
- Does the last word finish before the final hit?
- `mix` says there's nothing to fix.
- Tell the user you can't hear it. Ask them to play it once on a phone speaker, the hardest test there is.
