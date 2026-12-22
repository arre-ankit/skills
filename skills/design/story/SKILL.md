---
name: story
description: Personal design taste "Story" - calm pale pages, huge condensed light serif headlines, black pill buttons, one electric blue, and charts that act out the argument as you scroll. Use whenever building or restyling a website, landing page, report, app screen, dashboard, component or chart and the user asks for the story skill or style, "my chart/storytelling/elegant taste", or a look like DevSignal, Kubera, Olyzon, Astor or Kohort. Covers buttons, prompt boxes, forms, tables, charts, motion, footers and copy, plus 15 named moving visuals such as Shrinking dots, Dot rivers, Falling pile, Filling number, Score rings and Colour flood.
license: Apache-2.0
metadata:
  author: arre-ankit
  version: "0.0.2"
---

# Story

One idea per screen, shown rather than described. The page is quiet so that a single visual can make the argument, and that visual keeps its identity as it moves from one section to the next.

Drawn from: DevSignal (100 dots filtered to 1, the last growing into the next section), Kubera (small looping stories in cards), Olyzon (one visual changing by step), Kohort (clear charts), Astor and Orchid (condensed serif), Clouted (dots that shrink near the cursor).

## Start here

1. Write the argument as three to five numbers or states that lead to one conclusion. That sequence is the page.
2. Choose one mark (a dot, a card, a line) to carry through every state. The same mark must survive to the end, so the reader can follow it.
3. Copy `assets/ui.css` in first. It holds every token and basic component. Change `--accent` for a brand.
4. Load fonts: Roboto Serif with its width axis at 50% and weight 300, and Instrument Sans 400 to 600.

## Color

- Ground is pale lavender `#eeedfa`; panels are white; ink is near-black `#0d0c1a`.
- One accent, electric blue `#2a2ee8`. It is either tiny (one mark in a gray field) or total (a whole section flooded). Nothing in between: medium-sized blue boxes look like a template.
- Flood once or twice per page, at the conclusion and the footer. Ice blue `#b9dcf8` supports it.

## Type

- Headlines: condensed light serif, very large, tight. The size is the drama, so keep the weight light.
- Two-voice headline: first sentence black, second gray. Never highlight a single word in blue.
- Everything else is Instrument Sans. Card titles use the same trick: bold black claim, gray explanation, one paragraph.
- Big figures use the serif too. Pair each with a plain sentence that says what it counts.

## Layout

- Centered hero, wide margins, one visual that runs off the bottom edge and leads into the next section.
- Content up to 1200px. Section padding 96 to 160px on desktop, 64px on a phone.
- The logo and nav float on their own pale pills, because the page behind them turns blue.
- Radius: 20px cards, 26px prompt and dialogs, full pills for buttons. Cards have no border and no shadow; contrast with the ground is enough.

## Buttons

| Kind | Look | Use |
|---|---|---|
| Primary `.btn` | Black pill, white text; turns blue on hover | One per section |
| `.second` | White pill with a thin line | Beside the primary |
| `.quiet` | Text and arrow | Inline "See how" |
| `.danger` | Pale red pill, solid on hover | Delete; confirm in a dialog that names the thing |
| `.icon` | 46px circle, needs `aria-label` | Send, close, next |

- Heights 46 and 56. Two to three words in sentence case: "Try Murmur". On a blue flood the primary becomes white with blue text.
- Hover changes color and slides the arrow 3px. Press shrinks to 97%.
- Busy shows a small ring and keeps the button's width. Disabled is flat gray-lavender with readable text.

## Prompt box

A white rounded panel with a soft blue-tinted shadow, the only shadow on the page. Text area on top, a quiet hint at the lower left, a round black send button at the lower right. Focus draws a 2px blue ring. Enter sends, Shift+Enter adds a line. Below sit three example questions as pale pills. The answer arrives in a blue panel: the finding in the first sentence, then the evidence, with a small chart when there is a number to show.

## Forms and controls

- Label above in 14px semibold, helper below. Errors turn the border and helper red and say what to change.
- Fields 46px high, 12px radius, visible border. Focus adds a soft blue halo.
- Segmented control: white pill sliding in a lavender track. Switches are round and ease over 420ms.

## Tables, tags, feedback

- White panel, faint row lines, generous height. Numbers right-aligned with tabular figures. Selected row is pale blue.
- Tags are soft pills with a word. Blue tag means "look here", so use few.
- Toast: black pill, bottom center, one sentence.
- Empty: centered, a faded version of the main mark, one sentence, one button.
- Loading: a soft moving sheen in the shape of the content.

## Visuals and charts

- **The visual library:** 15 ready-made moving visuals, each picked by the author and each fed by your data. Read `references/visuals.md` before drawing anything yourself: it lists them by job, with names, codes, prompts and data formats. If the author names one ("Dot rivers"), use that one.
- When the author describes a feeling ("calm", "engineered", "a bit silly"), look the word up in `references/words.md`.
- **The scroll story:** a tall section with a stage that stays in view. Each step moves the same marks to a new arrangement: grid, filtered, grouped, lined up, one. Text beside it changes with the step. Also give clickable steps, so nobody is forced to scroll.
- **Shrinking dots, the signature:** size stands for importance. As the count falls, each circle that remains gets bigger, and the last one grows until it fills the stage and becomes the background of the conclusion. Use `assets/shrinking-dots.js`; change the numbers and the words, not the behavior.
  - Every circle is one real item and stays the same circle throughout.
  - Items that do not count shrink to small gray dots. Duplicates slide onto their twin, and a circle with more copies ends up bigger.
  - Show the current count as a huge number beside the circles, with one plain sentence.
  - After the fill, show the thing itself (the broken form, the winning candidate), so the answer is seen as well as stated.
  - Use it for anything that narrows: applicants to hires, leads to customers, expenses to the one worth cutting. For values that only rise and fall over time, use a line.
- **Cards that act:** each feature card holds one tiny scene that loops slowly (a line redraws, a duplicate slides onto its twin, a stamp lands). It must still make sense when frozen.
- **Charts:** one bold blue line or bar, others pale gray. Title the chart with its finding, not its metric. Write the key point on the chart itself. No legend when direct labels fit. Tooltip on hover is a black rounded label.
- Several series, in this order: `#2a2ee8`, `#e8590c`, `#0c9a83` (checked for color blindness on white). A fourth becomes gray "Other". Never two y-axes.

## Motion

- Ease out with a long tail: 900ms for marks traveling between states, 420ms for controls, 160ms for color.
- Motion always means "this became that". If nothing changed state, nothing should move.
- With reduced motion, jump straight to each state. Text is never hidden waiting for a scroll.

## Footer

Full blue flood that continues from the conclusion. The wordmark is huge, in the condensed serif, made of dots that shrink around the cursor. One primary button above it, small links below.

## Copy

Short, confident sentences that a person would say aloud. Lead with the result. Avoid "seamless", "powerful" and "supercharge".

## Inside an app

Use the sans for all headings and keep the serif for one figure per screen. No scroll story and no flood. Keep the finding-as-title charts, white panels, pills and prompt box. Use the state-change motion at 420ms or less.

## Avoid

Cards that flip, pictures that break into particles, tiles that squeeze open, gradient blobs, blue-highlighted words, charts with every series colored, stat rows with no story, serif body text, shadows on cards, fake customer quotes.

## Before you finish

- Can someone retell the argument from the visual alone?
- Can you follow one mark from the first state to the last?
- Is blue either tiny or total?
- Tab through it, try it at 390px, and check it with reduced motion.
