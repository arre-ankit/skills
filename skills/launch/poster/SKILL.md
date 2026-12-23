---
name: poster
description: Makes a finished picture that shows off a product, repo, website or app - a README hero, GitHub social preview, launch tweet image, Open Graph image, Product Hunt gallery picture, framed app screenshot or brand board. One short headline, one strong flat colour, one big drawing or real screenshot, exported as a PNG at the right size. Has named layouts for one feature (split), two (pair), three (trio), four to six (bento), several products (lineup), a logo (cover, wordmark), a real screenshot (shot), and a brand (profile, closeup, board). Use whenever the user wants a "cool screenshot", "hero image", "cover", "banner", "social card", "launch image", "make my screenshot look good", "show these features in one image", a named layout, or a picture to post with a tweet, even if they only say "screenshot" and mean something to share. Not for plain debugging screenshots, app icons alone, charts for a report or photo editing.
license: Apache-2.0
metadata:
  author: arre-ankit
  version: "0.0.1"
---

# Poster

People see this picture at the size of a playing card, for about a second, while scrolling. So it gets one idea: a few words and one thing to look at. Everything below serves that.

## 1. Find out what you're showing

Look at the real thing first: open the site, read the README, note its name, colours, fonts and icon. Then settle three things yourself, and ask only if you truly can't tell:

- **Where it goes.** This fixes the size (table below).
- **The one thing to remember.** Often just the name.
- **What proves it.** A real screenshot if the product looks good. A drawing if it's invisible, like a command line tool, an API or a skill.

If the product has its own brand, use its colours, font and logo. The colours and fonts here are for when it doesn't.

| Goes on | Size | Notes |
|---|---|---|
| GitHub README and social preview | 2560x1280 | Must be under 1 MB: `--max 1000` |
| Tweet, Product Hunt, slides | 1920x1080 | |
| Link preview (Open Graph) | 1200x630 `--scale 2` | Edges may be cropped, keep words away from them |
| Brand board | 2068x1822 | |

## 2. Pick one layout

Each layout has a name, and the user may ask by name ("make a trio"). If they don't, count what they want to show:

| Showing | Layout |
|---|---|
| Only the name | `cover`, or `wordmark` if it's short and should be loud |
| A product that looks good | `shot` |
| 1 feature or idea | `split` |
| 2 features, or before and after | `pair` |
| 3 features | `trio` |
| 4 to 6 features | `bento` |
| 2 to 4 separate products | `lineup` |
| A brand in use | `profile`, `closeup` (a phone notification), or `board` for six at once |

If they ask what they can have or don't know what to ask for, show them `references/menu.png` and the words in `references/menu.md`. If the request is only "make a poster", pick one, make it, and say its name, so they learn the words.

Copy `assets/` into a working folder and edit the one you need. They share `poster.css` (colours, letters) and `art.js` (drawings). Set the logo once with `<script>window.MARK = '...'</script>` before `art.js`: the inside of a 64 by 64 SVG that uses `currentColor`. `board.html` shows six of the other files, so edit those. They're starting points: move things, but keep one clear first thing to look at.

In a pair, trio or bento, keep the layout, the letters and the word count the same in every piece, and change only the colour and the picture. That's what makes them look like a set.

## 3. Write almost nothing

- **Headline: 1 to 5 words.** The name alone is often best. "Skills" beat "Introducing three design skills for your coding agent".
- Each half must fit on one line. If it wraps to three, use shorter words, not smaller letters.
- If there's a second line, make the first light and the second bold: "Say less. **Show more.**"
- At most one plain sentence under it, then one thing to do: an install command or a web address. Not both.
- Only true things. No invented numbers, quotes, logos or customers.
- No "Introducing", no badge above the headline, no feature list, no em dashes.

## 4. Make it look right

- **One flat ground, edge to edge.** Electric blue, peach, lime, forest, ink or warm paper. No gradients or glows behind the words. If the brand is quiet, use paper and put the strong colour in one block.
- **One big picture** taking about half the space or more, touching or running off an edge. A small drawing floating in the middle looks unfinished. A photo or painting the user gives you works too: put an `<img>` straight inside `.pic`.
- **The drawing means something.** Many tools: a `pile`. People or partners: a `ring`. A system: `cubes`. Something friendly: a `crowd`. Something about to start: a `countdown`. Pages or steps: `layers`. A journey, or anything calm: `scene`, painted scenery with a boat, a bridge or a path, by day, dusk or night. All seven are in `art.js`. If none fits, draw the product's own object in flat SVG with the same thick, simple shapes. Swap the plain signs for real ones where you can: `pile({icons})` takes SVG.
- **One voice per product**, set with a class: `sans` by default, `serif` for calm, `dots` or `tech` for technical, `round` for playful, `film` for loud. Skip the full stop in `dots`: it looks like a plus sign. In a lineup, each product may have its own.
- **Letters you can read.** Dark on orange, peach, lime, sky and paper. Light on blue, ink, forest and night.
- **Big type, tight spacing.** Headlines around 6% of the width. Nothing under 1.1% of the width, or it vanishes in a feed.
- **Line things up.** Same margin on all sides, same gap between panels, same corner on every panel.
- Leave out purple gradients, floating glass cards, sparkles, tilted laptops, fake dashboards and rows of three little icons. They're what people expect from a generated image.

### Real screenshots

```bash
node scripts/shoot.mjs https://example.com capture.png --size 1440x900 --scale 2 --hide ".cookie-banner"
```

Look at the capture before you frame it. Show the busiest, prettiest part, not an empty first screen: crop to it, or capture another page. Real names, emails, balances and private notes must not be in it, so use a demo account or sample data. If the page needs a login, ask the user for a capture rather than signing in. `.browser` and `.phone` in `poster.css` are the frames.

## 5. Take the picture and look at it

```bash
node scripts/shoot.mjs poster.html poster.png --size 2560x1280 --max 1000
```

It uses the Chrome, Brave or Edge already installed, and needs Node 22 or newer. It flags cut-off or tiny words, files that didn't load and a PNG that's too heavy. It can't see whether the picture is any good, so open two files yourself:

1. **`poster-small.png`**, 600 wide, which is how people meet it. Can you read the headline? Do you know what to look at first?
2. **`poster.png`**, full size. Check for overlaps, uneven gaps, words over busy art, and a drawing cut in a bad place.

Then ask: if I covered the name, would this still be about *this* product? If any product could use it, change the drawing. Fix, shoot, look again. Two or three rounds is normal.

## 6. Hand it over

Show the PNG. Say what it's for, where to put it, and give one line of alt text. Keep the HTML next to it so the words can change later. Don't publish, commit or post it unless asked.

## When the user sends a new style

They may share a picture and say "I want this kind too". Work out what makes it that kind: how many things it shows, where the words sit, how much is picture. Then:

1. If a layout already does it, use that one and only borrow the colours or picture idea.
2. If not, give it one short plain word as a name, build `assets/<name>.html` from the shared files, and add a row to the table above, to `references/menu.md` and to `assets/menu.html`. Shoot `references/menu.png` again.

Borrow the arrangement, never the artwork, logo, name or words.
