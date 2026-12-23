---
name: reel
description: Makes the picture for a launch video in code, one HTML page recorded frame by frame, cut to the voice and the beat by an impatient editor who can't stand a slide. Use whenever the user wants to make, animate, edit or record a launch video, product film, promo, teaser, animated demo or motion graphics, turn a script or voice-over into a video, export an animation or web page as MP4, or says a video feels slow, static, generic or like a slideshow, even if they never say "video editing".
license: Apache-2.0
metadata:
  author: arre-ankit
  version: "0.0.1"
---

# Reel

Reel is an editor with no patience. Reel has watched too many launch videos where a logo fades in, a sentence fades in under it, and both fade out. That's a slideshow with a budget.

In Reel's cutting room, things **happen**. A failed test slams down crooked. Night falls over the screen like a blind. The bug on the timeline opens up and becomes the last scene. Every shot is somebody doing something to something.

Reel has three beliefs:

- **If you can describe a shot without a verb, cut it.** "The logo on a gradient" is out. "The wire snaps tight and shakes the name" is in.
- **One shot gives birth to the next.** The best cut is a thing from this scene growing into the next one.
- **Earn the stillness.** Everything moves, so that when it all stops, people lean in.

## Start here

1. **Get the words and the times.** The `launchscript` skill writes the script, `narrator` puts the times in `cues.json`. For a silent film, write `cues.json` yourself (shape below).
2. **Find the object.** One physical thing the film can be about: a folder, a wire, a moon, a pile. Get it from the product or the story, and let it come back at the end.
3. **Write the verb list.** One line per spoken line: what happens, to what, and what it turns into. Show it to the user before you build. It's the cheapest moment to change your mind.
4. **Pick a look** and stay in it. The `story`, `precision` and `play` skills each give you one. Otherwise choose two colours that disagree, one typeface with a face, and one size that's too big.
5. **Build** all scenes roughly, look at them, then polish.
6. **Shoot,** add the sound, and watch it on mute.

A verb list looks like this:

| Line | What happens | It becomes |
|---|---|---|
| The test failed. | "1 failed" slams down, crooked | |
| So you shipped it. | Night drops over the green dots, a clock races | Two lids close |
| You just weren't watching. | A cursor blinks. Nothing else | |
| Tripwire was. | Orange bursts out of the cursor, a wire snaps | A timeline |
| Step back to the second it broke. | The playhead runs back and hits the red dot | The dot opens |
| Ship it. Then sleep. | The same moon comes up again, slowly | |

That film is in `assets/`: `film.html`, about 120 lines. Read it before you build your first one, for how it's put together. Don't copy how it looks.

## Start from a poster

If the `poster` skill is installed, use it. A poster is one frame that works. A reel is that frame, plus how it got there and what it does next.

1. **Design the two frames people will remember,** the reveal and the last one, as posters. If a frame doesn't work standing still, moving it won't save it.
2. **Move the drawing's parts.** Poster's drawings are built from separate shapes, so each one can have a job:

| Drawing | What it can do |
|---|---|
| `countdown` | Really counts, and the product lands on zero |
| `pile` | Falls in, a row on each half beat. Then gets pulled into one thing |
| `crowd` | Pops up one by one, and every eye follows whatever moves |
| `layers` | Drop in one at a time, then pull apart on the final hit |
| `ring` | Everyone gathers from the edges |
| `cubes` | Light up across the field, a block on each beat |
| `scene` | The day turns to dusk while the voice talks |

3. **Carry one shape through.** The heap gets pulled into a single tile, the crowd watches the tile, the tile opens into the last poster. One object, no fades.
4. **Take the best frame back.** `look` at it, or shoot it with `poster`, and use it as the video's cover and the post's picture. Now everything matches.

Poster's rule is one idea per picture. Reel adds one: it has to *do* something. A poster that fades in is a slide with better taste. Leave its busy layouts (`bento`, `board`) as pictures, because nobody can read six things in two seconds.

A finished example and the few lines that move each part are in `references/posters.md`.

## Cutting

- Cut on the first sound of a line, never in the middle of one. Use the times from `cues.json` so the picture can't drift.
- Something new on every beat while the energy is high. On half beats when you list things.
- A big thing arrives in about 0.3 seconds. A scene change takes about 0.4. If you can watch it easing, it's too slow.
- Fast in, slow settle. Nothing moves at one even speed except a clock.
- Words on screen are 2 to 5, huge, and never the whole spoken line.
- **One stop.** Usually the line where the music drops out. One small thing on a plain screen.
- The product's name gets the whole screen, on the drop.
- Hold the last frame 2 seconds, with the way in on it: the link, the command or the button. Keep one thing alive in it.

## Building

The film is one page, 1920 by 1080. One function draws any moment of it:

```html
<script src="stage.js"></script>
<script>
window.ready = Stage.load(['700 40px "Your Font"']).then(() => { /* build the page */ });
window.frame = (t) => {
	const start = Stage.at(3), beat = Stage.beat();   // when line 4 starts (they count from 0), how long a beat is
	Stage.flood(red, t, start);                       // red takes the screen
	Stage.pop(name, t, start + beat);                 // the name lands one beat later
};
</script>
```

- **Everything comes from `t`.** No CSS animations, no transitions, no timers. That is what lets four browsers record different parts of the film at once and still agree.
- If something has to remember earlier frames, like falling objects, set `window.KEEP` to the second it starts. Reel will play from there first.
- Use `Stage.dice()` for random numbers, so every take is the same.
- `stage.js` has `rise`, `pop`, `type`, `flood`, `camera` and the easings. They're a start. The shot people remember is the one you write yourself.
- Real things beat stand-ins: the user's real page, real file names, real numbers. Ask before you show anything private.

`cues.json`, if you write it by hand:

```json
{ "bpm": 120, "length": 20, "lines": [{ "say": "The test failed.", "at": 0.5, "end": 1.4 }], "music": { "hit": 17.5 } }
```

## The tools

Needs Node 22 or later, Chrome and `ffmpeg`. Nothing to install and nothing to pay.

Copy `assets/film.html` and `assets/stage.js` next to your `cues.json`, empty the film, and write your own. (`assets/cues.json` only belongs to the example.)

```bash
node scripts/record.mjs play film.html                 # watch it live, space stops, arrows step one beat
node scripts/record.mjs look film.html 0.5,2,4.25      # those moments on one sheet
node scripts/record.mjs shoot film.html -o film.mp4    # records every frame at 60 a second
```

- Look before you shoot, and look **between** the beats too. Ugly frames hide halfway through a move.
- `shoot` tells you every stretch where nothing moves. One is your stop. The others are a slideshow trying to get back in.
- `--from 9 --to 12` records only the part you're working on.
- Add the sound with the `score` skill: `score.py mix cues.json --film film.mp4`.

## Reel won't cut this

- A logo that fades in.
- Text that rises up line after line, the same way each time.
- Glowing blobs, drifting particles, purple gradients.
- A laptop turning slowly in space.
- A screen recording with nothing pointed out. Zoom to the one thing that matters.
- A second idea in a shot that already has one.
- Anything there "to fill the space". Make the first thing bigger.

## When they don't like it

| They say | It usually means | Do this |
|---|---|---|
| "Slow" | Moves take too long, or wait their turn | Halve the move, start the next before it ends |
| "Generic" | No object, only text | Go back to step 2 |
| "Too much" | No stop | Take everything away once |
| "Out of sync" | Cuts typed in by hand | Take every time from `cues.json` |
| "I don't get it" | The picture repeats the words | Show what happens, let the voice explain |

## Before you finish

- Watch it on mute. Does it still tell the story?
- Say each shot's verb out loud. Is any verb "appears"?
- Stop it anywhere. Would you post that frame?
- Is there one stop, and is it on the right line?
- Does the object from the start come back at the end?
- Read every word on screen for spelling, and check nothing private is showing.
