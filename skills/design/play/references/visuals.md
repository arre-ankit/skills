# Play visuals

The 12 visuals approved for this style. The author may ask for one by name, by code, or by any of the "also called" words.

- [Use one](#use-one)
- [Choose by job](#choose-by-job)
- [The visuals](#the-visuals)
- [Turned down](#turned-down)

## Use one

Copy `assets/kit.js` and the one file you need from `assets/visuals/` into the project, keeping `kit.js` one folder above the visual. No libraries are needed.

```js
import pillWords from './visuals/pill-words.js';

const v = pillWords(host, { /* your data */ }, { label: 'The finding, in one sentence', once: true });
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
| Hero sentence | Pill words |
| Empty screen or waitlist | Nosy crowd |
| Show the product talking | Chatty phone |
| How many today | Ball jar |
| Compare a few values | Jelly bars, Toy blocks, Data garden |
| Parts of a whole | Pizza chart |
| Who is ahead | Snail race |
| Customer quotes | Kind words |
| Sending or inviting | Paper planes |
| Footer | Doodle town |

## The visuals

### Pill words (L01)

One pill is one word you can picture. Write one short, friendly sentence in very wide type and replace or follow its key words with fat coloured pills that hold a small picture. The picture inside each pill rolls to the next one now and then. Pills wiggle on hover.

- File: `assets/visuals/pill-words.js`
- Also called: picture words, rebus headline, icons in the sentence, slot-machine pills
- Data: Each row has two parts: words, or a pill with a `color` and icons from `case`, `house`, `star`, `pin`, `chat`, `face`. Colours are hex values; the names in the sample come from `kit.js`. Put the full sentence in `label`.

```js
{ rows: [['find your', { color: orange, icons: ['case', 'star', 'face'] }], [{ color: lake, icons: ['house', 'pin', 'star'] }, 'home,'], ['meet your', { color: sun, icons: ['face', 'chat', 'pin'] }], ['neighbours', { color: plum, icons: ['chat', 'face', 'case'] }]] }
```

### Nosy crowd (L02)

One creature is one teammate or one user who is online. Line up a crowd of simple round creatures at the bottom of the page. Their big eyes follow the cursor everywhere, they blink at different times, and the one you point at hops. Use them for empty screens and waitlists.

- File: `assets/visuals/nosy-crowd.js`
- Also called: googly eyes, crazy eyes, they are watching, little monsters
- Data: Four to ten creatures.

```js
{ line: 'psst… who are you?', count: 7 }
```

### Chatty phone (L03)

One bubble is one real message. Show the product as a chat inside a simple phone. Bubbles pop in one at a time with a small bounce, with three hopping dots before each reply. A thick line loops behind the phone. End on the thing that got done.

- File: `assets/visuals/chatty-phone.js`
- Also called: message by message, live chat demo, typing dots, phone story
- Data: Up to five short messages, from `me` or `them`. Use real ones or call it an example.

```js
{ name: 'Pip', chat: [['me', 'Cake for Friday?'], ['them', 'On it. Chocolate?'], ['me', 'Yes please!'], ['them', 'Ordered. 6 pm.'], ['me', 'You are a star']] }
```

### Ball jar (L04) - chart

One ball is one order today. Fill a big glass jar with coloured balls, one for each sale, that drop in, bounce and settle. The jar is the chart: a full jar is a good day. A click shakes it. Write the count on a paper label.

- File: `assets/visuals/ball-jar.js`
- Also called: gumball machine, marble jar, fill the jar, tip jar
- Data: 20 to 200 balls. A click shakes the jar.

```js
{ count: 74, label: 'orders today' }
```

### Jelly bars (L05) - chart

One bar is one day. Its height is the number on its belly. Make the bar chart from soft fat bars with small faces. They spring up past their height and wobble back. Poking one squashes it and its neighbours shake. The tallest bar smiles the most.

- File: `assets/visuals/jelly-bars.js`
- Also called: wobbly chart, bars with faces, squishy bars, bouncy graph
- Data: Three to eight bars, `[name, value]`, starting at zero.

```js
{ bars: [['Mon', 24], ['Tue', 41], ['Wed', 33], ['Thu', 58], ['Fri', 72], ['Sat', 49]] }
```

### Doodle town (L06)

One building is one shop, customer or place you serve. Close the page with a town drawn in one wobbly pen line that draws itself from left to right. Then small things move: the big wheel turns, a car drives past, clouds drift and windows light up. Hovering a building colours it in.

- File: `assets/visuals/doodle-town.js`
- Also called: pen skyline, hand-drawn city, line-art footer, little town
- Data: Five to eleven buildings.

```js
{ count: 9 }
```

### Kind words (L07)

One bubble is one real quote from one real person. Float chat bubbles with real customer words loosely around one short line in the middle. They pop in one by one, bob slowly, and drift away from the cursor. Vary the sizes and leave space between them.

- File: `assets/visuals/kind-words.js`
- Also called: bubble cloud, love letters, chat testimonials, nice things people said
- Data: Up to six quotes, each one or two short lines. Real quotes only.

```js
{ lines: ['we like', 'you too'], quotes: [['Best part of', 'my Monday.'], ['Saved me two', 'hours. Again.'], ['My dad uses', 'it too!'], ['So quick!'], ['It just knew.'], ['10 out of 10']] }
```

### Toy blocks (L08) - chart

One brick is ten sign-ups. Build the bar chart brick by brick. Studded toy bricks fall into their columns, land with a small squash and stack up to the value. A little figure stands on the tallest stack. When new data comes, the stacks tumble and build again.

- File: `assets/visuals/toy-blocks.js`
- Also called: brick chart, building blocks, stack it up, toy tower
- Data: `[name, value]`. Choose `worth` so the tallest stack has 4 to 8 bricks; the chart prints it. Values round to whole bricks.

```js
{ stacks: [['Jan', 30], ['Feb', 50], ['Mar', 40], ['Apr', 70], ['May', 60]], worth: 10, unit: 'sign-ups' }
```

### Paper planes (L09)

One plane is one message on its way. Send small folded paper planes across the page, each leaving a dashed trail with a loop in it. They land in a mailbox, its flag goes up and the count grows by one. Use it for sending, sharing and inviting.

- File: `assets/visuals/paper-planes.js`
- Also called: messages in the air, fly it over, dashed loops, air mail
- Data: `count` is the real total. The mailbox reaches it once five planes have landed.

```js
{ title: 'on its way', count: 17 }
```

### Data garden (L10) - chart

One flower is one habit. A taller stem means a longer streak. Grow the chart as a row of flowers. Stems rise from the soil to the value, leaves unfold on the way and the flower opens last. They lean gently in the wind, and a bee follows the cursor from bloom to bloom.

- File: `assets/visuals/data-garden.js`
- Also called: flower bars, streak garden, grow a chart, bee follows you
- Data: Three to seven flowers, `[name, value]`.

```js
{ flowers: [['walk', 18], ['read', 31], ['sleep', 24], ['cook', 12], ['write', 27], ['stretch', 21]] }
```

### Snail race (L11)

One snail is one team. Its place on the track is its real score. Show a ranking as a race. Each lane has one snail with its own colour that crawls to its score and leaves a shiny trail. The leader wears a small crown. When scores change they overtake each other.

- File: `assets/visuals/snail-race.js`
- Also called: slow race, leaderboard with legs, who is winning, lanes
- Data: Two to six racers. Each round is one list of scores from 0 to 100, in the order of `names`.

```js
{ names: ['Ana', 'Bo', 'Cy', 'Dee'], rounds: [[62, 40, 81, 55], [70, 88, 64, 45], [92, 61, 50, 78]] }
```

### Pizza chart (L12) - chart

One slice is one kind of spending. A wide slice costs more. Draw shares of a whole as one big pizza. Each slice has its own topping and slides out when you point at it, with stretchy cheese strings and its share beside it. Use it for two to five parts, never more.

- File: `assets/visuals/pizza-chart.js`
- Also called: edible pie chart, slice of the budget, cheese pull, share of the pie
- Data: Two to five slices, `[name, value]`. Shares are worked out for you.

```js
{ slices: [['Rent', 42], ['Food', 25], ['Fun', 19], ['Saved', 14]] }
```

## Turned down

The author saw these and said no. Do not offer them or build something close to them: Scattered sticky notes, a loose rope through the cards, sticker wall, balloon chart, domino run, fish tank.
