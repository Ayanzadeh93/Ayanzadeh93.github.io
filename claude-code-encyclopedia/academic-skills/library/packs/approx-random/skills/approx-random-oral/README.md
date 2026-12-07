# approx-random-oral

Use when preparing an APPROX or RANDOM talk: a short slot in two parallel tracks, for listeners from approximation and randomness. Gives timing from the 2026 schedule and a slide plan. Does not fix next year's slot length.

Venue: **APPROX/RANDOM** (Approximation and randomization).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/approx-random-oral/` | `~/.claude/skills/approx-random-oral/` |
| Codex | `.agents/skills/approx-random-oral/` | `~/.agents/skills/approx-random-oral/` |
| Antigravity | `.agents/skills/approx-random-oral/` | `~/.gemini/config/skills/approx-random-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/approx-random/skills/approx-random-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/approx-random/skills/approx-random-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/approx-random/skills/approx-random-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://randomconference.com/wp-content/uploads/2026/04/approx_random_2026_cfp.pdf and to follow that page when they disagree.
