# sigspatial-experiments

Use when designing SIGSPATIAL evaluation for queries, models, trajectories, networks, or geospatial AI. Sets spatial splits, skew, scale, and unit effects. Does not keep records.

Venue: **SIGSPATIAL** (Geographic information systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/sigspatial-experiments/` | `~/.claude/skills/sigspatial-experiments/` |
| Codex | `.agents/skills/sigspatial-experiments/` | `~/.agents/skills/sigspatial-experiments/` |
| Antigravity | `.agents/skills/sigspatial-experiments/` | `~/.gemini/config/skills/sigspatial-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/sigspatial/skills/sigspatial-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/sigspatial/skills/sigspatial-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/sigspatial/skills/sigspatial-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://sigspatial2026.sigspatial.org/research-submission.html and to follow that page when they disagree.
