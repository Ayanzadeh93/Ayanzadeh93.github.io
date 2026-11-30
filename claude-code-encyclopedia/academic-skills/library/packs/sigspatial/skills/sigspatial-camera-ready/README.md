# sigspatial-camera-ready

Use after SIGSPATIAL acceptance. Follows the published steps on template, page limits by type, letter size, fonts, rights, and separate registrations. Does not add experiments beyond reviews.

Venue: **SIGSPATIAL** (Geographic information systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/sigspatial-camera-ready/` | `~/.claude/skills/sigspatial-camera-ready/` |
| Codex | `.agents/skills/sigspatial-camera-ready/` | `~/.agents/skills/sigspatial-camera-ready/` |
| Antigravity | `.agents/skills/sigspatial-camera-ready/` | `~/.gemini/config/skills/sigspatial-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/sigspatial/skills/sigspatial-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/sigspatial/skills/sigspatial-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/sigspatial/skills/sigspatial-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://sigspatial2026.sigspatial.org/research-submission.html and to follow that page when they disagree.
