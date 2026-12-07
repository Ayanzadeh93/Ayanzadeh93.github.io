# saner-camera-ready

Use when finishing an accepted SANER 2027 paper by 8 January 2027: frozen authors, title rules, author registration, de-anonymising, preprint update. Does not process payments.

Venue: **SANER** (Software analysis, evolution and reengineering).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/saner-camera-ready/` | `~/.claude/skills/saner-camera-ready/` |
| Codex | `.agents/skills/saner-camera-ready/` | `~/.agents/skills/saner-camera-ready/` |
| Antigravity | `.agents/skills/saner-camera-ready/` | `~/.gemini/config/skills/saner-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/saner/skills/saner-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/saner/skills/saner-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/saner/skills/saner-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/saner-2027/saner-2027-papers and to follow that page when they disagree.
