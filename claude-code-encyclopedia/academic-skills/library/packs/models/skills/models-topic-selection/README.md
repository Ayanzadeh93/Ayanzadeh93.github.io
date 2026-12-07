# models-topic-selection

Use when deciding whether work is a MODELS contribution, and between its Foundations and Practice tracks or another venue. Tests what the model does in the result. Does not draft the paper.

Venue: **MODELS** (Model-driven engineering).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/models-topic-selection/` | `~/.claude/skills/models-topic-selection/` |
| Codex | `.agents/skills/models-topic-selection/` | `~/.agents/skills/models-topic-selection/` |
| Antigravity | `.agents/skills/models-topic-selection/` | `~/.gemini/config/skills/models-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/models/skills/models-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/models/skills/models-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/models/skills/models-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/models-2027/models-2027-research-papers and to follow that page when they disagree.
