# Story visuals

The 15 visuals approved for this style. The author may ask for one by name, by code, or by any of the "also called" words.

- [Use one](#use-one)
- [Choose by job](#choose-by-job)
- [The visuals](#the-visuals)
- [Turned down](#turned-down)

## Use one

Copy `assets/kit.js` and the one file you need from `assets/visuals/` into the project, keeping `kit.js` one folder above the visual. No libraries are needed.

```js
import shrinkingDots from './visuals/shrinking-dots.js';

const v = shrinkingDots(host, { /* your data */ }, { label: 'The finding, in one sentence', once: true });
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
| Something narrows down | Shrinking dots |
| Where people went | Dot rivers |
| One share or score | Filling number, Score rings, Standing crowd |
| A pattern over the day | Day clock, Overlapping hills |
| Same people, several questions | Regrouping crowd |
| How it works, or a journey | Step wheel, Long line |
| How many apps or partners | Falling pile, Company ring |
| A few big facts in a row | Colour flood |
| Something counting down | Falling petals |
| A mood that changes | Temperature drift |

## The visuals

### Shrinking dots (S01) - chart

One dot is one person. Fewer dots means fewer people left, and the ones who stay grow. Show the funnel as 100 dots in a grid. At each step the people who drop out fade, and the ones left slide together and grow, until one big dot fills the space. Put the count beside it in a huge light serif number.

- File: `assets/visuals/shrinking-dots.js`
- Also called: 100 to 1, survivor grid, the funnel as dots, the last one standing
- Data: `steps` is `[count, sentence]`, largest first. Up to about 150 dots. For steps tied to scrolling or clicks, use `../assets/shrinking-dots.js` instead.

```js
{ steps: [[100, 'people apply'], [41, 'pass the first screen'], [17, 'pass the skills test'], [6, 'meet the team'], [1, 'gets the offer']] }
```

### Falling pile (S02)

One tile is one app, skill or customer. The pile is as big as the real number. Let one small tile per app drop from the top and pile up on the floor of the hero, behind a large light serif headline on solid blue. Tiles tumble, bump into each other and jump away from the cursor.

- File: `assets/visuals/falling-pile.js`
- Also called: logo rain, gravity pile, tile avalanche, push me around
- Data: `{n}` in `lines` becomes the count. `images` takes loaded logo images, used in turn.

```js
{ lines: ['Works with', 'all {n} of your apps'], count: 41, images: [] }
```

### Long line (S03)

The line is the journey. One stop is one milestone. Draw one thick blue ribbon that starts at the edge, makes a big loop and leaves on the other side as the reader scrolls. A stop with a short label appears each time the line passes a milestone. It should tie the sections together.

- File: `assets/visuals/long-line.js`
- Also called: ribbon, the thread, scroll drawing, loop the loop, journey line
- Data: Up to three stops, `[title, note]`.

```js
{ stops: [['Day 1', 'Say hello'], ['Week 2', 'First launch'], ['Month 6', 'A full team']] }
```

### Company ring (S04)

One disc is one company, client or partner. Set a short bold headline in the middle of a solid blue screen and let round company badges travel around it in a wide oval. Badges at the front are bigger, badges at the back are smaller. The badge under the cursor grows.

- File: `assets/visuals/company-ring.js`
- Also called: orbit, merry-go-round, logo halo, the round table
- Data: One name per disc; its first two letters are shown. An empty name draws a simple mark.

```js
{ lines: ['We back {n} small', 'companies.'], names: Array(18).fill('') }
```

### Temperature drift (S05)

One cluster is one molecule, user or task. Its speed is the value. Fill the screen with soft clusters that drift. Moving down a thin scale on the left changes the whole scene: at the hot end the ground is red and everything rushes, at the cold end it is blue and almost still. Show the live reading beside the scale.

- File: `assets/visuals/temperature-drift.js`
- Also called: hot to cold, mood slider, speed as data, calm it down
- Data: `from` is the hot end, `to` the cold end. `lines` has one sentence each for hot, middle and cold.

```js
{ from: 37, to: -13, unit: '°', lines: ['Warm. Everything rushes.', 'Cooler. It starts to slow.', 'Cold. Almost still.'], count: 26 }
```

### Step wheel (S06)

One spoke is one step in the process. Draw a thin-line wheel with one spoke per step. The wheel turns so the current step always points at its name on the right, while the other names wait faded below. Use it for "how it works".

- File: `assets/visuals/step-wheel.js`
- Also called: turning dial, how it works, process wheel, five steps
- Data: Three to seven steps, `[name, sentence]`.

```js
{ steps: [['Listen', 'Read every message.'], ['Score', 'Rank what matters.'], ['Plan', 'Pick the next move.'], ['Send', 'Reach the right person.'], ['Learn', 'Feed the result back.']] }
```

### Score rings (S07) - chart

One ring is one measure. A full circle is 100. Show the score as rings inside each other, one per measure, drawn as thick arcs over a pale blue disc. They sweep round one after another while the total counts up in a black circle in the middle. Name each ring at its side.

- File: `assets/visuals/score-rings.js`
- Also called: target, onion rings, activity rings, one score, four reasons
- Data: Up to four rings, `[name, 0 to 100]`. `total` replaces the plain average in the middle.

```js
{ rings: [['Reach', 82], ['Fit', 64], ['Timing', 91], ['Trust', 48]], total: null }
```

### Filling number (S08) - chart

The level inside the number is the number itself. Make the main figure as large as the section allows, in light serif, and fill it like a glass: blue liquid rises inside the digits to the real percentage with a slow wave on top. The empty part stays pale.

- File: `assets/visuals/filling-number.js`
- Also called: liquid number, tank, water level, number as a glass
- Data: `value` is 0 to 100, because it is also the water level.

```js
{ value: 73, unit: '%', label: 'of new users come back the next day' }
```

### Dot rivers (S09) - chart

One dot is one visitor. The width of a river is how many went that way. Show where people go as rivers. Every dot leaves from the same place on the left, follows its river and ends in one of three named outcomes with its count. The dots keep flowing so the split is easy to feel.

- File: `assets/visuals/dot-rivers.js`
- Also called: flow of people, moving Sankey, streams, where everyone went
- Data: Two to four rivers, `[name, count]`. Raise `worth` so there are about 100 dots, and say so in the caption.

```js
{ rivers: [['bought', 18], ['will come back', 33], ['left', 45]], worth: 1 }
```

### Overlapping hills (S10) - chart

One hill is one month. A tall peak means a busy hour. Stack one filled hill per month, each overlapping the one behind it, from pale sky at the back to deep blue in front. The hills rise from flat when they enter. A thin line follows the cursor and names the hour.

- File: `assets/visuals/overlapping-hills.js`
- Also called: ridgeline, mountain chart, Joy Division, but blue, months as mountains
- Data: `rows` is `[name, [values from left to right]]`, all on one shared scale. `at(k)` names the spot under the cursor, with `k` from 0 to 1.

```js
{ rows: null, at: k => `${round(k * 24)}:00` }
```

### Regrouping crowd (S11) - chart

One dot is one person. The same dots answer every question. Use one crowd of coloured dots for several questions. With each click the same dots swim into new groups: everyone, then by team, then by city. Keep colours fixed so the reader can follow people across.

- File: `assets/visuals/regrouping-crowd.js`
- Also called: swarm, same people, new question, flocking chart, shuffle
- Data: `views` is `[title, [group names]]`. `people` has one array per person holding their group index in each view, for example `[0, 2, 1]`. `colorBy` picks the view that sets the colour (four colours at most).

```js
{ views: [['Everyone', ['108 people']], ['By team', ['Build', 'Sell', 'Help']], ['By city', ['Delhi', 'Lagos', 'Lima', 'Oslo']]], people: null, colorBy: 1 }
```

### Falling petals (S12)

One petal is one invoice. When it is paid, it lets go. Draw one large red flower beside the headline. Each finished task lets go of one petal, which drifts down and rests on the ground. When the flower is bare it blooms again. Keep a small count of what is left.

- File: `assets/visuals/falling-petals.js`
- Also called: he loves me, bloom and shed, soft countdown, flower counter
- Data: Best with 10 to 40.

```js
{ count: 26, label: 'invoices left to pay' }
```

### Standing crowd (S13) - chart

One figure is one person in ten. Say the share with people, not a percentage. Show a crowd of simple figures. The ones who match step forward, grow and turn blue, and the sentence beside them changes to "4 in 10".

- File: `assets/visuals/standing-crowd.js`
- Also called: x in 10, people chart, step forward, headcount
- Data: `[people out of ten, sentence]`. Round honestly.

```js
{ facts: [[3, 'read it on a phone'], [7, 'share it with a friend'], [4, 'come back tomorrow']] }
```

### Colour flood (S14)

One screen is one fact. The dot carries you to the next. Give each fact a full screen of flat colour with one enormous light number. A small dot waits in the corner, then swells until its colour covers everything and the next number stands in it. Clicking starts the flood from the cursor.

- File: `assets/visuals/colour-flood.js`
- Also called: ink drop, circle wipe, dot becomes the page, full-screen number
- Data: `[number, sentence]`. Four at most before it gets tiring.

```js
{ facts: [['1', 'idea to start with'], ['24h', 'to see it on screen'], ['1,200', 'people on the first day'], ['80%', 'still here a month later']] }
```

### Day clock (S15) - chart

One ray is one hour. A long ray means a busy hour. Put a whole day on a circle: 24 rays around a dark centre, each as long as that hour was busy. A hand sweeps round and lights the hours it passes, and the time counts in the middle.

- File: `assets/visuals/day-clock.js`
- Also called: sunburst, 24 rays, round bar chart, around the clock
- Data: `hours` is 24 values starting at midnight.

```js
{ hours: null, label: 'orders this hour' }
```

## Turned down

The author saw these and said no. Do not offer them or build something close to them: Turning cards, picture that breaks into particles, tiles that squeeze open.
