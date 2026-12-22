---
name: precision
description: Personal design taste "Precision" - near-black, hairline-drawn, engineered interfaces with isometric 3D line visuals, mono labels, square buttons and one electric accent. Use whenever building or restyling a website, landing page, app screen, dashboard, component or chart and the user asks for the precision skill or style, "my precise/dark/technical taste", or a look like Poolside, Command, Iridius or Steel. Covers buttons, prompt boxes, forms, tables, charts, motion, footers and copy, plus 17 named moving visuals such as Cube skyline, Dash graph, Exploded layers, Radar sweep, Packet wires and Split-flap board.
license: Apache-2.0
metadata:
  author: arre-ankit
  version: "0.0.2"
---

# Precision

The page should feel like an instrument: dark, exact, quiet, until you touch it and it answers. Everything is drawn with one-pixel lines. The visual is a machine you can poke, and it explains the product.

Drawn from: Poolside (cursor-reactive cubes, side nav), Command and Ona (hairline cells), Iridius (isometric cards), Making Software (exploded diagrams with callouts), Steel (extruded footer wordmark), Render (honest system logs).

## Start here

1. Write one sentence: what does this product turn *into* what? That transformation is the main visual. If you cannot draw it, keep asking until you can.
2. Copy `assets/ui.css` in first. It holds every token and basic component. Change `--accent` for a brand; leave the structure.
3. Load fonts: Geist 400/500, Geist Mono 400/500, Doto 700 (dot-matrix, for large numbers only).
4. Build the main visual before the text around it. Then lay out the page.

## Color

- Ground `#121212`, never pure black. Ink is warm off-white `#f1efe8`; second voice `#a3a199`.
- One accent, pale cyan `#9be7f5`. Spend it on: the primary button, the selected item, the live part of the visual. If more than about 5% of a screen is accent, remove some.
- Depth comes from lines, not shadows or gradients. No glow.
- A visitor may be allowed to change the accent by touching the visual. Then everything using `--accent` changes together.

## Type

- Headings: Geist 400, large, tight (-0.035em). Weight never carries emphasis; size and gray do.
- Two-voice headline: the claim in ink, the consequence in gray. "One hundred complaints. *One thing to fix.*"
- Geist Mono uppercase, 13px or larger, for nav, buttons, callouts, table heads and units. Not for sentences.
- Doto only at 48px and up, for one number per screen.

## Layout

- A fixed left rail (about 190px) with a plain mono list for nav; the current item takes the accent. Below 900px it becomes a top row that scrolls sideways.
- Sections are cells divided by full-width hairlines. Cells share borders: one line between neighbours, never two.
- Radius is 0 everywhere. Spacing steps: 8, 12, 20, 32, 56, 96.
- Align to the left. Do not center text blocks.

## Buttons

| Kind | Look | Use |
|---|---|---|
| Primary `.btn` | Accent fill, square, mono caps, arrow pushed to the far right | One per view |
| `.second` | Hairline outline, fills with ink on hover | The alternative |
| `.quiet` | Gray text, underlines on hover | Cancel, dismiss |
| `.danger` | Coral outline, fills on hover | Delete; confirm in a dialog that names the thing |
| `.icon` | 44px square, needs `aria-label` | Toolbars |

- Heights 44 and 56. Label is a verb and object, two or three words: "Open report". Arrow `→` moves within the product, `↗` leaves it.
- Hover inverts color in 120ms and the arrow slides 4px. No lift, no scale.
- Disabled is hatched, so it is visible without color. Busy is a blinking block and the label says what is happening: "Reading".

## Prompt box

A bordered cell: text area on top, a hairline, then a bar with a status on the left and the button on the right, flush with the edge. Border turns accent on focus. Enter sends, Shift+Enter adds a line. Under it, three real example questions as mono chips; clicking one fills and sends. The answer opens below with an accent block at its left edge, states the finding first and cites the count behind it. While waiting, name the work ("Reading 100 messages"), never "Thinking".

## Forms and controls

- Label above in mono, helper below. Error text says how to fix it, in coral, and the border changes too.
- Switches are square and snap. Segmented control: selected part is solid ink.
- Select, checkbox and input share the same 1px border and 44px height.

## Tables, tags, feedback

- Rows are separated by hairlines. Numbers right-aligned in mono. Selected row gets a 3px accent edge.
- Tags are a small square plus a word, not a colored pill.
- Toast: bottom right, accent hairline, mono, one line of fact ("Ticket created. MUR-218").
- Empty: dashed cell, one sentence on what appears here, one button.
- Loading: blinking dashes or a real log of steps. Never a spinner.

## Visuals and charts

- **The visual library:** 17 ready-made moving visuals, each picked by the author and each fed by your data. Read `references/visuals.md` before drawing anything yourself: it lists them by job, with names, codes, prompts and data formats. If the author names one ("Cube skyline"), use that one.
- When the author describes a feeling ("calm", "engineered", "a bit silly"), look the word up in `references/words.md`.
- **Main visual:** isometric solids in outline. Fill faces with the ground color so lines hide correctly, and light only the live faces with the accent. Tie each solid to one real unit (one cube = one message).
- **Cube skyline, the signature:** a field of outlined cubes that rise and fall in a slow wave, lift like buildings near the cursor, and settle back. One cube is one real item; the lit one is the answer. Clicking may change the page accent. Use `assets/cube-field.js`.
- **Exploded diagram:** stack the stages as plates, connect them with dashed vertical lines, label each with a mono callout on a leader line. Pointing at one plate dims the rest.
- **Dash chart, the default for counts:** each column is a stack of small dashes, and one dash is one item, so 23 complaints are 23 dashes. Light only the column that matters. Past about 40 per column a dash stands for several, and the chart must say so. Use `assets/dash-chart.js`.
- **Other charts:** stepped lines or thin columns. Hairline baseline, no box. Highlight one series in accent and draw the rest gray. Label ends directly. Tooltip on hover is a bordered mono cell.
- Several series, in this order: `#1f9fc4`, `#d9682a`, `#8f78ee`, `#d0568f` (checked for color blindness on `#121212`). Never two y-axes.

## Motion

- The cursor is the main input: things near it rise, turn or light up, and settle back in about 260ms.
- UI state changes take 120ms. Nothing fades in on scroll; content is there when you arrive.
- Turn off idle motion for reduced motion and when the visual is off screen.

## Footer

The last thing on the page is the wordmark, full width, outlined, with an extruded trail that leans away from the cursor. Above it: link columns in mono. No newsletter box unless it is real.

## Copy

Plain and exact. Numbers over adjectives. One dry line per page is allowed, usually in the footer or a system message.

## Inside an app

Drop the 3D, the Doto numbers and cursor effects. Keep the rail, hairlines, mono labels, table and prompt box. Charts stay small and next to what they explain. Someone will look at this for hours, so nothing moves unless they moved it.

## Avoid

Calendar heat grids, glowing borders, glass, purple gradients, rounded cards, drop shadows, decorative noise, more than one accent, body text in mono, a 3D shape that stands for nothing.

## Before you finish

- Cover the text: does the main visual still tell the product's story?
- Is there exactly one accent button in view?
- Do borders double up anywhere?
- Tab through it, try it at 390px, and check it with reduced motion.
