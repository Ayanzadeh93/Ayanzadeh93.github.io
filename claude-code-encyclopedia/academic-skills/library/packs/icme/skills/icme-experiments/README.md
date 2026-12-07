# icme-experiments

Use when designing ICME evaluation for multimedia methods: objective metrics, subjective tests, cost, ablations and cross-data checks that fit two pages. Does not report results.

Venue: **ICME** (Multimedia).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icme-experiments/` | `~/.claude/skills/icme-experiments/` |
| Codex | `.agents/skills/icme-experiments/` | `~/.agents/skills/icme-experiments/` |
| Antigravity | `.agents/skills/icme-experiments/` | `~/.gemini/config/skills/icme-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icme/skills/icme-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icme/skills/icme-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icme/skills/icme-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.ieeeicme.org/authors/initial-author-instructions and to follow that page when they disagree.
