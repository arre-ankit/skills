![Skills: Story, Precision, Play and Trailer. Install with npx skills add arre-ankit/skills](https://raw.githubusercontent.com/arre-ankit/skills/refs/heads/main/.github/hero.png)

# Skills

Skills for your coding agent. Three give it my design taste, and one writes your launch video script.

**[See every visual moving at skills.ankitkr.com](https://skills.ankitkr.com)**

---

## Install

```bash
npx skills add arre-ankit/skills
```

Pick skills from the list, or name the ones you want:

```bash
npx skills add arre-ankit/skills --skill story
```

Add `--global` to use a skill in every project, or `--list` to look without installing.

## Skills

### Design

My taste, in three directions. Pick one per project.

| Skill | Feels like | Use it for |
|-------|-------------|------------|
| [story](./skills/design/story/SKILL.md) | Calm and elegant, one electric blue. 15 moving visuals, from 100 dots that become 1 to numbers that fill like a glass | Landing pages, reports, anything with an argument |
| [precision](./skills/design/precision/SKILL.md) | A dark instrument. 17 moving visuals, from a breathing cube skyline to charts you can count | Developer tools, technical products, dashboards |
| [play](./skills/design/play/SKILL.md) | A toy box. 12 moving visuals, from bars with faces to a nosy crowd | Consumer apps, onboarding |
| [design-taste-frontend](./skills/design/design-taste-frontend/SKILL.md) | General frontend rules with dials for variance, motion and density | React and Tailwind work with no set direction |

Then ask for it by name:

```text
Build a landing page for my app using the story skill.
```

You can also ask for a visual by name: "Use the precision skill, with Cube skyline as the hero and Dash graph for traffic." All 44 are listed by job in [story](./skills/design/story/references/visuals.md), [precision](./skills/design/precision/references/visuals.md) and [play](./skills/design/play/references/visuals.md).

### Writing

| Skill | Description |
|-------|-------------|
| [trailer](./skills/writing/trailer/SKILL.md) | Writes launch video scripts that open on a feeling, not the product, with the picture for each line |
| [x](./skills/writing/x/SKILL.md) | Writes blunt, technical posts about AI and coding for X/Twitter |

```text
Write a 30 second launch video script for my app using the trailer skill.
```

Trailer gives you the script line by line, what's on screen for each line, two other openings to compare, and a clean read for a voice tool. There are [three finished scripts](./skills/writing/trailer/references/examples.md) to look at first.

### Workflow

| Skill | Description |
|-------|-------------|
| [pr](./skills/workflow/pr/SKILL.md) | Automates the full GitHub PR lifecycle: branch, commit, push, open PR |

### Add a skill

1. Create `skills/<section>/<skill-name>/SKILL.md` with a `name` and `description` at the top. A new section is just a new folder.
2. List it in `skills.sh.json` (sections on skills.sh) and `.claude-plugin/marketplace.json` (sections in the installer).
3. Check it with `npx skills add . --list`.
