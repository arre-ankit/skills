# Precision visuals

The 17 visuals approved for this style. The author may ask for one by name, by code, or by any of the "also called" words.

- [Use one](#use-one)
- [Choose by job](#choose-by-job)
- [The visuals](#the-visuals)
- [Turned down](#turned-down)

## Use one

Copy `assets/kit.js` and the one file you need from `assets/visuals/` into the project, keeping `kit.js` one folder above the visual. No libraries are needed.

```js
import cubeSkyline from './visuals/cube-skyline.js';

const v = cubeSkyline(host, { /* your data */ }, { label: 'The finding, in one sentence', once: true });
v.set({ /* new data */ }, 'The new finding');
v.stop(); // when the page or component goes away
```

- `host` is an element with a size, such as `aspect-ratio: 4 / 3` or a full-width hero with a height.
- Give it at least 320px of width. Below that the labels run into the drawing. Keep each label under about 16 characters, and look at the result at phone width.
- **Always replace the sample data.** Every file starts with made-up values so it can be previewed. Never ship them as facts.
- `label` is what a screen reader says. Write the finding with its numbers, and keep the same numbers as text on the page too.
- `once: true` plays the entrance and then stays. Use it for charts of real values (marked **chart** below). Leave it out for heroes that should keep moving.
- Reduced motion, small screens, and pausing when out of view are handled. For anything that loops longer than five seconds, offer a pause button that calls `v.pause(true)` and `v.pause(false)`.
- Colours sit at the top of `kit.js`. Change them there for a brand. The page must load this style's fonts.
- One strong visual per screen. Two moving things next to each other compete.
- In React, create it in an effect with the host ref and return `v.stop`.

## Choose by job

| To show | Use |
|---|---|
| Hero for a technical product | Cube skyline, Orbit rings, Tumbling cells |
| Counts over time | Dash graph, Line terrain |
| What it is made of | Exploded layers, Puzzle plate |
| How requests move | Packet wires |
| Live watching or status | Radar sweep, Split-flap board, Halftone sign |
| Waiting and loading | Boot log |
| Four features side by side | Dot icons |
| Reach around the world | Dotted globe |
| Growth or versions | Growing frames |
| A title or a footer | Framed letters, Stacked wordmark |

## The visuals

### Cube skyline (P01)

One building is one real thing: a server, a customer, a file. Lit ones need attention. Fill the hero with a small city of outlined cubes seen from above at an angle. The buildings slowly rise and sink like breathing and lift near the cursor. Only the few that matter are lit in the accent colour. A click changes the accent.

- File: `assets/visuals/cube-skyline.js`
- Also called: breathing city, buildings going up and down, block city, server town
- Data: `size` is the number of cubes per side; `lit` lists the ones that matter, counted from the back corner. `tones` are the hex accents a click steps through; give one to turn that off. For exact item counts or to change what is lit later, use `../assets/cube-field.js`.

```js
{ size: 9, lit: [22, 41, 66], tones: [ice, lime, amber] }
```

### Dash graph (P02) - chart

One dash is ten requests. A tall stack is a busy hour. Draw the chart from stacks of short thin dashes, not solid bars, so every dash can be counted. The dashes light up from the bottom like a signal meter. The column under the cursor turns to the accent and shows its value in a small box.

- File: `assets/visuals/dash-graph.js`
- Also called: signal meter, equaliser, countable bars, tally chart
- Data: `values` and `labels` run left to right. Choose `worth` so the tallest column has 15 to 30 dashes; the chart prints it. For a plain chart with printed values, use `../assets/dash-chart.js`.

```js
{ title: 'Traffic', values: null, labels: null, unit: 'requests', worth: 10 }
```

### Tumbling cells (P03)

One cell is one job. A lit cell is running now. Scatter faint square outlines behind the content. Cells near the cursor light up in shades of the accent and cool down slowly after it leaves. A few turn into real cubes and roll from cell to cell.

- File: `assets/visuals/tumbling-cells.js`
- Also called: rolling cubes, warm trail, grid that wakes up, pixel wake
- Data: `running` is the number of rolling cubes.

```js
{ running: 6 }
```

### Orbit rings (P04)

One ring is one agent. Its small marker shows where it is in its loop. Draw three thin rings turning in space around a wireframe diamond, each with a small marker that travels along it. Hairlines only, no fill. Use it for ideas you cannot photograph, such as orchestration.

- File: `assets/visuals/orbit-rings.js`
- Also called: gyroscope, atom, agents in orbit, hairline model
- Data: One to four rings.

```js
{ rings: 3 }
```

### Puzzle plate (P05)

One piece is one connected source. A gap is one still missing. Draw a plate of thick outlined puzzle pieces from above at an angle. One piece lifts out, drifts away, comes back and clicks into place, and the seams glow for a moment. Use it for integrations and missing data.

- File: `assets/visuals/puzzle-plate.js`
- Also called: missing piece, click into place, integrations, snap together
- Data: Plates of 2 by 2 up to 4 by 3.

```js
{ cols: 3, rows: 3, label: 'connected' }
```

### Halftone sign (P06)

One dot is one user online. Bigger dots are busier users. Build one large round sign from a grid of dots whose size draws a symbol: play, pause, then done. Ripples run through the dots, and the cursor presses a dent into them. Use it as a play button or a status sign.

- File: `assets/visuals/halftone-sign.js`
- Also called: dot-matrix sign, newsprint dots, pulsing play button, LED disc
- Data: Any of `play`, `pause`, `check`, in the order to show. Use one to hold it still.

```js
{ signs: ['play', 'pause', 'check'] }
```

### Radar sweep (P07)

One blip is one thing found. Near the centre means urgent. Show live monitoring as a dark radar. A soft wedge of light turns round thin rings, and each finding flares when the wedge passes, then fades. The newest finding is named beside the dial.

- File: `assets/visuals/radar-sweep.js`
- Also called: scanner, sonar, always watching, blips
- Data: Give the real finding names, up to about 16. Angle and distance are for looks only, so never claim they mean something.

```js
{ signals: ['Price jump', 'New login', 'Slow page', 'Refund', 'Big order', 'Bad review', 'Late parcel', 'Low stock', 'New rival', 'Traffic spike', 'Card failed', 'Churn risk'], label: 'signals' }
```

### Growing frames (P08)

One frame is one version. The curve is how it grew. Let a single thin curve climb the panel like a plant. As it grows, plain rectangles of different sizes attach along it, one per version or release. Hairlines on near-black. When it reaches the top it clears and grows a new shape.

- File: `assets/visuals/growing-frames.js`
- Also called: plant of boxes, vine, version history as a stem, line that builds
- Data: The shape is random; only the count is real.

```js
{ count: 15, prefix: 'v' }
```

### Framed letters (P09)

One frame is one letter. The frame crops it like a camera. Set the section title as separate letters, each inside its own thin rectangle at a different height. The frames move a little with the cursor while the letters inside move the other way, so each one slides in and out of its crop.

- File: `assets/visuals/framed-letters.js`
- Also called: cropped type, letters in windows, loose title, viewfinder
- Data: Four to seven capital letters.

```js
{ word: 'ROLES' }
```

### Stacked wordmark (P10)

One layer is one release. The stack is everything shipped so far. Close the page with the wordmark repeated as a deep stack of flat outlined layers that lean toward the cursor. The colour runs through the stack from one hue to the next. Make it huge and let it crop at the edges.

- File: `assets/visuals/stacked-wordmark.js`
- Also called: 3D trail type, retro extrude, letter tower, loud footer
- Data: Short words, up to eight letters. Load Geist at weight 900.

```js
{ word: 'build', layers: 30 }
```

### Exploded layers (P11)

One plate is one layer of the system. Explain how something is built by pulling it apart: thin outlined plates float above each other, seen at an angle, each with its own simple pattern and a label on a thin line. They close into one block and open again. Hovering a plate lights it.

- File: `assets/visuals/exploded-layers.js`
- Also called: exploded view, sandwich diagram, layer cake, how it is built
- Data: Two to five layers, top first.

```js
{ layers: ['Screen', 'Rules', 'Memory', 'Data'] }
```

### Boot log (P12)

One line is one real step. One block is one part of the build. Use the wait as the design: a quiet terminal prints real steps one by one with their times, a row of square blocks fills up, and a faint grid behind it lights where work is happening. End on one clear "ready" line.

- File: `assets/visuals/boot-log.js`
- Also called: terminal loader, start-up screen, honest progress, system check
- Data: The last line is the finish. Set `progress` from 0 to 1 and call `set()` as real work finishes; leave it null only for a demo.

```js
{ lines: ['read the project', 'install 214 packages', 'build 48 pages', 'run 312 checks', 'upload to 6 regions', 'ready'], progress: null }
```

### Dot icons (P13)

One panel is one feature. The dots act out what it does. Give each feature its own small square of grey dots. The dots act out the idea: a path travels across, a pulse spreads from the centre, a level fills, a line scans. No drawn icons, only dots switching on and off.

- File: `assets/visuals/dot-icons.js`
- Also called: LED icons, tiny dot theatre, living icons, dot-matrix features
- Data: Exactly four features. The dots always show: travel, pulse, fill, scan.

```js
{ labels: ['Move', 'Watch', 'Fill', 'Scan'] }
```

### Split-flap board (P14)

One row is one job. The letters flip when its state changes. Show live status on a station departure board. Each character sits in its own dark tile with a seam across the middle, and rattles through random letters before it lands on the new word. Finished rows get the accent.

- File: `assets/visuals/split-flap-board.js`
- Also called: departure board, train station, flip letters, live status wall
- Data: `[name, [states in order]]`. States listed in `good` turn lime. Letters and numbers only, about 13 characters a row.

```js
{ rows: [['DEPLOY', ['LIVE', 'WAIT', 'TEST']], ['BACKUP', ['DONE', '1 HR', 'RUNS']], ['EMAILS', ['4120', '4186', '4203']], ['ERRORS', ['NONE', '2', 'NONE']]], good: ['LIVE', 'DONE', 'NONE'] }
```

### Line terrain (P15) - chart

One line is one day. The land rises where the value is high. Draw the data as land made only of thin horizontal lines, with nearer lines hiding the ones behind. It drifts slowly toward the reader and swells under the cursor. Mark the single highest point in the accent.

- File: `assets/visuals/line-terrain.js`
- Also called: data mountains, wireframe land, contour field, landscape chart
- Data: `rows` is a list of days, each a list of values from left to right. Without it the land is invented, so do not label it.

```js
{ rows: null, top: 840, unit: 'ms' }
```

### Packet wires (P16)

One square on the wire is one request. Draw the system as small outlined boxes joined by straight wires with square corners. Small filled squares travel along the wires, wait when a box is busy and leave a count behind. Colour only the traffic, never the boxes.

- File: `assets/visuals/packet-wires.js`
- Also called: circuit, live system map, traffic on wires, request flow
- Data: Nodes are `[name, x, y]` with x and y from 0 to 1. Wires are pairs of node positions, always pointing forward. The first node sends. The counts are the animation's own, so hide this one behind the word "example" unless you feed it.

```js
{ nodes: [['You', .1, .5], ['Gate', .34, .5], ['Think', .6, .2], ['Store', .6, .5], ['Tools', .6, .8], ['Reply', .88, .5]], wires: [[0, 1], [1, 2], [1, 3], [1, 4], [2, 5], [3, 5], [4, 5]] }
```

### Dotted globe (P17)

One arc is one live connection between two cities. Turn a globe made only of small dots. Thin arcs jump from city to city and leave a short trail. Dragging or moving the cursor turns the globe. Show how many places are connected, set in dot-matrix numerals.

- File: `assets/visuals/dotted-globe.js`
- Also called: world in dots, live around the world, arcs, reach
- Data: `places` is `[latitude, longitude]`. The land pattern is invented; pass `land(lat, lon)` returning true or false for a real map.

```js
{ places: null, label: 'cities live', land: null }
```

## Turned down

The author saw these and said no. Do not offer them or build something close to them: Heat calendar.
