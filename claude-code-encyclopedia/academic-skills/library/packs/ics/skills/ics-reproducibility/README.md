# ics-reproducibility

Use when logging ICS performance runs so each bar can be regenerated and defended in a 3-day rebuttal. Captures environment, counters, and placement. Does not assemble a release.

Venue: **ICS** (High-performance computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ics-reproducibility/` | `~/.claude/skills/ics-reproducibility/` |
| Codex | `.agents/skills/ics-reproducibility/` | `~/.agents/skills/ics-reproducibility/` |
| Antigravity | `.agents/skills/ics-reproducibility/` | `~/.gemini/config/skills/ics-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ics/skills/ics-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ics/skills/ics-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ics/skills/ics-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://dipsa-qub.github.io/ICS2026-webpage/for-authors/information.html and to follow that page when they disagree.
