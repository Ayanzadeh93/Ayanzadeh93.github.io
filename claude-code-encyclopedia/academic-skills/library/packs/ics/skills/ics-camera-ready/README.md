# ics-camera-ready

Use after ICS acceptance to finalize the ACM paper. Restores names, adds promised measurements, and watches the fixed author list, publication date, and presence rule. Does not expand scope.

Venue: **ICS** (High-performance computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ics-camera-ready/` | `~/.claude/skills/ics-camera-ready/` |
| Codex | `.agents/skills/ics-camera-ready/` | `~/.agents/skills/ics-camera-ready/` |
| Antigravity | `.agents/skills/ics-camera-ready/` | `~/.gemini/config/skills/ics-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ics/skills/ics-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ics/skills/ics-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ics/skills/ics-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://dipsa-qub.github.io/ICS2026-webpage/for-authors/information.html and to follow that page when they disagree.
