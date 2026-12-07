# raid-camera-ready

Use when preparing the final RAID version after acceptance: LNCS total page limit, deanonymisation, registration, presentation duty and disclosure updates. Checks readiness. Does not transfer rights.

Venue: **RAID** (Attacks, intrusions and defenses).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/raid-camera-ready/` | `~/.claude/skills/raid-camera-ready/` |
| Codex | `.agents/skills/raid-camera-ready/` | `~/.agents/skills/raid-camera-ready/` |
| Antigravity | `.agents/skills/raid-camera-ready/` | `~/.gemini/config/skills/raid-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/raid/skills/raid-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/raid/skills/raid-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/raid/skills/raid-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://raid2026.org/call.html and to follow that page when they disagree.
