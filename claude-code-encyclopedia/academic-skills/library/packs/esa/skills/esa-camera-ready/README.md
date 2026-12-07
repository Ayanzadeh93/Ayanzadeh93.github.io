# esa-camera-ready

Use when preparing the accepted ESA paper for LIPIcs: reviewer changes, line budget, metadata, public full version replacing the appendix, AI disclosure and registration. Gives a checklist. Does not know the chairs' final deadline.

Venue: **ESA** (Algorithms).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/esa-camera-ready/` | `~/.claude/skills/esa-camera-ready/` |
| Codex | `.agents/skills/esa-camera-ready/` | `~/.agents/skills/esa-camera-ready/` |
| Antigravity | `.agents/skills/esa-camera-ready/` | `~/.gemini/config/skills/esa-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/esa/skills/esa-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/esa/skills/esa-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/esa/skills/esa-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://algo-conference.org/2026/esa/ and to follow that page when they disagree.
