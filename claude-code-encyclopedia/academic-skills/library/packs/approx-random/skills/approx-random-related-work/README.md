# approx-random-related-work

Use when writing the comparison with prior bounds that APPROX/RANDOM requires inside the first ten pages, citing your own work in the third person, and handling concurrent or published overlap. Does not perform the search.

Venue: **APPROX/RANDOM** (Approximation and randomization).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/approx-random-related-work/` | `~/.claude/skills/approx-random-related-work/` |
| Codex | `.agents/skills/approx-random-related-work/` | `~/.agents/skills/approx-random-related-work/` |
| Antigravity | `.agents/skills/approx-random-related-work/` | `~/.gemini/config/skills/approx-random-related-work/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/approx-random/skills/approx-random-related-work ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/approx-random/skills/approx-random-related-work ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/approx-random/skills/approx-random-related-work ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://randomconference.com/wp-content/uploads/2026/04/approx_random_2026_cfp.pdf and to follow that page when they disagree.
