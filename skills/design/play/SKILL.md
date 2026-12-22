---
name: play
description: Personal design taste "Play" - warm paper, deep teal, coral and marigold, squashy tactile buttons, charts made of toys, characters that watch the cursor and a sense of humor. Use whenever building or restyling a website, landing page, consumer app, app screen, onboarding, component or chart and the user asks for the play skill or style, "my fun/warm/playful taste", or a look like Faff, NextDoor.Company, Konbini, UploadThing, Pogo or Snitch. Covers buttons, prompt boxes, forms, tables, charts, motion, footers and copy, plus 12 named moving visuals such as Nosy crowd, Jelly bars, Ball jar, Toy blocks, Data garden and Doodle town.
license: Apache-2.0
metadata:
  author: arre-ankit
  version: "0.0.2"
---

# Play

A toy box, not a dashboard. Things have weight, have faces and react when you touch them. Under the fun the structure is strict, which is why it still works as a product.

Drawn from: Faff (picture pills in headlines, a chat phone, kind words in bubbles), NextDoor.Company (eyes that follow you and complain), Konbini (stickers on a real dashboard), UploadThing and JENV (attitude), Pogo and memrynote (pressable buttons), Opensource UI (illustrated footer).

## Start here

1. Find the physical thing in the product: notes, receipts, parcels, tickets. That object is the main visual, and one of it equals one real unit.
2. Give the product one kind of character. Here it is anything with a pair of eyes. A crowd of the same creature is one idea; two different mascots are a circus.
3. Copy `assets/ui.css` in first. It holds every token and basic component.
4. Load fonts: Unbounded 500/600 for headings, Onest for everything you read, Architects Daughter for notes only.

## Color

- Paper `#efe9da`, deep teal `#034a55`, coral `#ee5030`, marigold `#f0ae2c`. Sage, sky and tan are for notes.
- Change the whole background between sections: paper, teal, paper, marigold. Big flat fields, no gradients.
- Coral is for action. If something coral cannot be clicked or is not the main point, change it.
- Text on coral and marigold is dark. White on coral is hard to read below 24px.

## Type

- Unbounded is wide, so keep headlines under about ten words and let them wrap.
- Put one or two picture pills inside the headline, replacing or following a word. The sentence must still read correctly aloud, so hide the pictures from screen readers.
- Handwriting is only for things a person would write by hand: notes, toasts, asides. Minimum 17px.

## Layout

- Straight grid, crooked objects. Tilt notes 2 to 7 degrees; never tilt text blocks, tables, forms or main buttons.
- Let objects cross section edges to tie the colors together.
- On a phone, move loose objects out of the text and tuck two or three along the bottom edge of the section. They must never cover a headline.
- Radius: 24px cards, 16px buttons, 14px fields. Notes stay nearly square.

## Buttons

| Kind | Look | Use |
|---|---|---|
| Primary `.btn` | Coral with a 5px darker base | One per section |
| `.second` | Cream with a sand base | Beside the primary |
| `.quiet` | Text with a wavy underline | Small escapes |
| `.danger` | Deep red with a base | Delete; confirm in a dialog that names the thing |
| `.icon` | 48px square, needs `aria-label` | Send, close |

- Heights 48 and 60. Pressing pushes the button down onto its base; that squash is the signature, so keep it on every raised button.
- Icons wiggle on hover, labels do not. Sentence case, verb first, and may be cheeky if it stays clear: "Sort this mess".
- Busy shows three hopping dots. Disabled loses its color, keeps its shape.

## Prompt box

A speech bubble: thick teal outline, one tight corner, hard shadow that turns coral on focus. The placeholder sounds like a person ("What are people grumbling about?"). Square coral send button. Enter sends, Shift+Enter adds a line. Suggestions are small sticky notes. The answer comes back as a teal bubble facing the other way: the finding first, one joke at most, never a joke about the user's problem.

## Forms and controls

- Bold label above, 2px teal outline, marigold halo on focus.
- Errors get a pink field, red outline and a human sentence that says what to fix.
- Switches are chunky and overshoot a little. Checkboxes are big enough for a thumb.

## Tables, tags, feedback

- Each row is its own rounded strip with a gap between. Selected row turns marigold. Numbers right-aligned.
- Tags are short, bold and slightly rounded. Use words, not just color.
- Toast: a sticky note that slaps in at the lower left.
- Empty: a friendly object, one warm line, one button. This is the best place for humor.
- Loading: wobbling bars or hopping dots, plus an honest sentence.

## Visuals and charts

- **The visual library:** 12 ready-made moving visuals, each picked by the author and each fed by your data. Read `references/visuals.md` before drawing anything yourself: it lists them by job, with names, codes, prompts and data formats. If the author names one ("Nosy crowd"), use that one.
- When the author describes a feeling ("calm", "engineered", "a bit silly"), look the word up in `references/words.md`.
- **Main visual:** toys and characters that carry the data. Balls drop into a jar, bricks stack, flowers grow, bars have faces. One object is one real unit.
- **Charts:** chunky bars with rounded tops, or stacks of the object itself. The important bar is coral, the rest sand. Point at it with a handwritten note and a small arrow. Print the values. The scale still starts at zero; playful is not the same as wrong.
- Several series, in this order: `#0089a3`, `#ee5030`, `#7a4fd0`, `#b87a00` (checked for color blindness on cream). Never two y-axes.
- Draw icons as simple flat shapes with thick strokes. Do not use emoji as interface icons.

## Motion

- Springy: 380ms with a small overshoot for objects, 110ms for presses.
- The character follows the cursor and speaks up rarely, at most once every several seconds.
- With reduced motion, objects sit still and sorting happens at once.

## Footer

An illustrated scene in flat shapes with the wordmark standing in it. Letters hop when touched, and the character is there watching. Real links sit above it.

## Copy

Talk like a helpful friend with good timing. Jokes go in asides, empty states and toasts. Prices, errors, privacy and deletion are said straight.

## Inside an app

Keep one flat background, straight objects, chunky controls and strip rows. Drop the scenes and tilted things. The character appears in empty states and successes only. The second time someone does a task, the joke should be out of the way.

## Avoid

Scattered sticky notes, a rope or line looping through cards, sticker walls, balloons, dominoes and fish (all turned down), tilted text blocks, more than one kind of character, confetti on ordinary actions, emoji icons, pastel gradients, handwriting for instructions, jokes in error messages about money or data.

## Before you finish

- Squint: is there still one clear order to read in?
- Remove the jokes: does everything still make sense?
- Is there something to pick up, press or poke in the first screen?
- Tab through it, try it at 390px, and check it with reduced motion.
