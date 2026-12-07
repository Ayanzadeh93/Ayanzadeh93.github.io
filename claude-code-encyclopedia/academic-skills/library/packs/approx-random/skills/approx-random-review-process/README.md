# approx-random-review-process

Use when you want to know how APPROX and RANDOM review, what lightweight double-blind means, what is read, and how to interpret a decision. States only what the call says plus labelled judgment. Does not predict outcomes.

Venue: **APPROX/RANDOM** (Approximation and randomization).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/approx-random-review-process/` | `~/.claude/skills/approx-random-review-process/` |
| Codex | `.agents/skills/approx-random-review-process/` | `~/.agents/skills/approx-random-review-process/` |
| Antigravity | `.agents/skills/approx-random-review-process/` | `~/.gemini/config/skills/approx-random-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/approx-random/skills/approx-random-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/approx-random/skills/approx-random-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/approx-random/skills/approx-random-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://randomconference.com/wp-content/uploads/2026/04/approx_random_2026_cfp.pdf and to follow that page when they disagree.
