# icwsm-camera-ready

Use when finalising an accepted ICWSM paper for the AAAI proceedings: 12-page limit, funding and competing-interest disclosure, AI statement, copyright transfer and public data links. Does not upload.

Venue: **ICWSM** (Web and social media research).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icwsm-camera-ready/` | `~/.claude/skills/icwsm-camera-ready/` |
| Codex | `.agents/skills/icwsm-camera-ready/` | `~/.agents/skills/icwsm-camera-ready/` |
| Antigravity | `.agents/skills/icwsm-camera-ready/` | `~/.gemini/config/skills/icwsm-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icwsm/skills/icwsm-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icwsm/skills/icwsm-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icwsm/skills/icwsm-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.icwsm.org/2027/submit/ and to follow that page when they disagree.
