# Moving a poster

How to use the `poster` skill's drawings in a film. The example is `poster-film.html` in this folder: 13 seconds, no voice, one orange tile that holds it together.

| Time | What happens | It becomes |
|---|---|---|
| 0 | The countdown counts 3, 2, 1 | Blue bursts from its centre |
| 3, the drop | Icons rain into a heap. "So much to say." | All of them get pulled into one tile |
| 6 | The tile hops about, a crowd pops up and watches it. "Give them one thing." | The tile opens |
| 9 | It's now the poster's panel. Layers drop in. "Say less. Show more." | |
| 11, the final hit | The layers pull apart and breathe | |

## Set it up

Put these together in one folder: `art.js` and `poster.css` from the poster skill's `assets/`, `stage.js` from this one, and your `cues.json`. To run the example, copy `poster-film.html` there too, and rename `poster-film.cues.json` to `cues.json`.

- `art.js` is a module, so write your film in `<script type="module">` and set `window.frame` and `window.ready` in it.
- Give each scene the class `ground` and one of poster's colours: `<section class="ground blue">`.
- Name the fonts you use in `Stage.load([...])`, or the first frames come out in the wrong letters.

## Two ways to move a drawing

**Draw it again on every frame** when the drawing has a setting for what you want. It's fast enough.

```js
import { countdown, crowd } from "./art.js";
// counts 3, 2, 1, two beats each
box.innerHTML = countdown({ n: 3 - Math.floor(t / (2 * b)), turn: Math.max(1, ((t / (2 * b)) % 1) * 359) });
// every eye looks at (x, y). heights lets each one pop up in its own time
box.innerHTML = crowd({ look: (Math.atan2(y - 900, x - 960) * 180) / Math.PI, heights });
```

**Move its parts** when it's many shapes: `pile`, `ring`, `cubes`, `layers`. Each part is a `<g>` that already has a place. Remember that place and add your move in front of it.

```js
const parts = [...box.querySelectorAll("svg > g")].map((g) => ({ g, home: g.getAttribute("transform") }));
const move = (p, x, y) => p.g.setAttribute("transform", `translate(${x} ${y}) ${p.home}`);
```

For `scene`, put the day one and the dusk one on top of each other and fade the top one in slowly. They line up exactly, so only the light changes.

## Things that go wrong

- **The heap covers the headline.** Use fewer pieces: `pile({ count: 46 })` leaves the top third free.
- **The moving thing hides a face or a word.** Look at the frames between the beats, where it's highest and lowest.
- **`turn: 0` or `360` draws nothing** in the countdown. Stay between 1 and 359.
- **Everything lands at once.** Give each part its own start, half a beat or less apart.
