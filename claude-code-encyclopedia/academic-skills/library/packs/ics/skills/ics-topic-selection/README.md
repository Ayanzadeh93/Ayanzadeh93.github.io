# ics-topic-selection

Use when deciding whether a performance paper fits ICS, the ACM International Conference on Supercomputing, rather than a neighbour. Tests the high-performance claim and picks a cycle. Does not edit the draft.

Venue: **ICS** (High-performance computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ics-topic-selection/` | `~/.claude/skills/ics-topic-selection/` |
| Codex | `.agents/skills/ics-topic-selection/` | `~/.agents/skills/ics-topic-selection/` |
| Antigravity | `.agents/skills/ics-topic-selection/` | `~/.gemini/config/skills/ics-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ics/skills/ics-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ics/skills/ics-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ics/skills/ics-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://dipsa-qub.github.io/ICS2026-webpage/for-authors/information.html and to follow that page when they disagree.
