# ics-oral

Use when presenting an ICS paper. Teaches the audience to predict the speedup, for a room that mixes architects, compiler people, and application scientists. Does not cover lightning talks.

Venue: **ICS** (High-performance computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ics-oral/` | `~/.claude/skills/ics-oral/` |
| Codex | `.agents/skills/ics-oral/` | `~/.agents/skills/ics-oral/` |
| Antigravity | `.agents/skills/ics-oral/` | `~/.gemini/config/skills/ics-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ics/skills/ics-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ics/skills/ics-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ics/skills/ics-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://dipsa-qub.github.io/ICS2026-webpage/for-authors/information.html and to follow that page when they disagree.
