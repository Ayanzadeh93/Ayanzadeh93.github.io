# aistats-topic-selection

Use when judging whether a result suits AISTATS rather than NeurIPS, ICML, UAI, COLT or a statistics journal, or whether a published journal article can come as a poster. Tests the statistical content. Does not draft the paper.

Venue: **AISTATS** (Artificial intelligence and statistics).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/aistats-topic-selection/` | `~/.claude/skills/aistats-topic-selection/` |
| Codex | `.agents/skills/aistats-topic-selection/` | `~/.agents/skills/aistats-topic-selection/` |
| Antigravity | `.agents/skills/aistats-topic-selection/` | `~/.gemini/config/skills/aistats-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/aistats/skills/aistats-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/aistats/skills/aistats-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/aistats/skills/aistats-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://virtual.aistats.org/Conferences/2027/CallForPapers and to follow that page when they disagree.
