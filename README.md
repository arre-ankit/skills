![ankit-skills](https://raw.githubusercontent.com/arre-ankit/skills/refs/heads/main/.github/cover.svg)

# ankit-skills

A collection of AI skills, commands, and prompts for your coding agent. No slop. Only craft.

---

## Install

```bash
npx skills add arre-ankit/skills
```

Pick skills from the list, or name the ones you want:

```bash
npx skills add arre-ankit/skills --skill taste-story
```

Add `--global` to use a skill in every project, or `--list` to look without installing.

## Skills

### Design

My taste, in three directions. Pick one per project.

| Skill | Feels like | Use it for |
|-------|-------------|------------|
| [taste-story](./skills/design/taste-story/SKILL.md) | Calm and elegant, one electric blue. 100 circles shrink to the one that matters | Landing pages, reports, anything with an argument |
| [taste-precision](./skills/design/taste-precision/SKILL.md) | A dark instrument. Cubes rise like a skyline, and charts you can count | Developer tools, technical products, dashboards |
| [taste-play](./skills/design/taste-play/SKILL.md) | A messy, funny desk. Sticky notes and buttons that squash | Consumer apps, onboarding |
| [design-taste-frontend](./skills/design/design-taste-frontend/SKILL.md) | General frontend rules with dials for variance, motion and density | React and Tailwind work with no set direction |

Then ask for it by name: "Build a landing page for my app using taste-story."

### Workflow

| Skill | Description |
|-------|-------------|
| [pr](./skills/workflow/pr/SKILL.md) | Automates the full GitHub PR lifecycle: branch, commit, push, open PR |

### Writing

| Skill | Description |
|-------|-------------|
| [x](./skills/writing/x/SKILL.md) | Writes blunt, technical posts about AI and coding for X/Twitter |

### Add a skill

1. Create `skills/<section>/<skill-name>/SKILL.md` with a `name` and `description` at the top. A new section is just a new folder.
2. List it in `skills.sh.json` (sections on skills.sh) and `.claude-plugin/marketplace.json` (sections in the installer).
3. Check it with `npx skills add . --list`.

## Commands

| Command | Description |
|---------|-------------|
| [code-style](./commands/code-style.md) | Enforces strict TypeScript code style — pure functions, Zod, Biome, Vitest, no classes |
| [paralle-agent-command](./commands/paralle-agent-command.md) | Runs changes in a new branch using a parallel agent |
| [github-cover](./commands/github-cover.md) | Generates a cover image for a GitHub repo from the README |

## Prompts

| Prompt | Description |
|--------|-------------|
| [feature-research](./prompts/feature-research.md) | Deep-dive research into a specific feature |
| [feature-planning](./prompts/feature-planning.md) | Outline a detailed implementation plan |
| [full-implementation](./prompts/full-implementation.md) | Execute a complete implementation with task tracking |
| [plan-with-todos](./prompts/plan-with-todos.md) | Create a phased task list for a feature |
| [bug-investigation](./prompts/bug-investigation.md) | Systematic bug hunting and root cause analysis |
| [folder-analysis](./prompts/folder-analysis.md) | Analyze a codebase folder in depth |
| [production-readiness-check](./prompts/production-readiness-check.md) | Review code changes for production quality |
