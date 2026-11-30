# recsys-topic-selection

Use when choosing a RecSys track for recommendation work: long, short, past-present-future, reproducibility, resource, industry, or notes. Tests the claim against its evaluation. Does not format.

Venue: **RecSys** (Recommender systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/recsys-topic-selection/` | `~/.claude/skills/recsys-topic-selection/` |
| Codex | `.agents/skills/recsys-topic-selection/` | `~/.agents/skills/recsys-topic-selection/` |
| Antigravity | `.agents/skills/recsys-topic-selection/` | `~/.gemini/config/skills/recsys-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/recsys/skills/recsys-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/recsys/skills/recsys-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/recsys/skills/recsys-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://recsys.acm.org/recsys26/call/ and to follow that page when they disagree.
