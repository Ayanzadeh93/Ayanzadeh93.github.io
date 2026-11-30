# date-camera-ready

Use after DATE acceptance in any form. Applies A4 geometry, strict limits, Softconf upload, title and abstract confirmation, registration per paper, and the video. Does not alter authors.

Venue: **DATE** (Electronic design automation and test).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/date-camera-ready/` | `~/.claude/skills/date-camera-ready/` |
| Codex | `.agents/skills/date-camera-ready/` | `~/.agents/skills/date-camera-ready/` |
| Antigravity | `.agents/skills/date-camera-ready/` | `~/.gemini/config/skills/date-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/date/skills/date-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/date/skills/date-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/date/skills/date-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.date-conference.com/call-for-papers and to follow that page when they disagree.
