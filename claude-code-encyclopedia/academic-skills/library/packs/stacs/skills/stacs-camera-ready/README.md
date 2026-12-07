# stacs-camera-ready

Use when preparing an accepted STACS paper for LIPIcs: non-anonymous version, reviewer changes, metadata, license, full-version link and AI disclosure. Gives a production checklist. Does not set the final page limit, which the organisers announce.

Venue: **STACS** (Theoretical computer science).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/stacs-camera-ready/` | `~/.claude/skills/stacs-camera-ready/` |
| Codex | `.agents/skills/stacs-camera-ready/` | `~/.agents/skills/stacs-camera-ready/` |
| Antigravity | `.agents/skills/stacs-camera-ready/` | `~/.gemini/config/skills/stacs-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/stacs/skills/stacs-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/stacs/skills/stacs-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/stacs/skills/stacs-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://events.gwdg.de/event/1460/page/476-submissions and to follow that page when they disagree.
