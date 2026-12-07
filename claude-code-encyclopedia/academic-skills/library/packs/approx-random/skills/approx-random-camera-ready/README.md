# approx-random-camera-ready

Use when preparing an accepted APPROX or RANDOM paper for LIPIcs by the July camera-ready date: converting from the submission layout, de-anonymising, full version, AI disclosure. Does not state a final page limit, which was not found.

Venue: **APPROX/RANDOM** (Approximation and randomization).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/approx-random-camera-ready/` | `~/.claude/skills/approx-random-camera-ready/` |
| Codex | `.agents/skills/approx-random-camera-ready/` | `~/.agents/skills/approx-random-camera-ready/` |
| Antigravity | `.agents/skills/approx-random-camera-ready/` | `~/.gemini/config/skills/approx-random-camera-ready/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/approx-random/skills/approx-random-camera-ready ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/approx-random/skills/approx-random-camera-ready ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/approx-random/skills/approx-random-camera-ready ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://randomconference.com/wp-content/uploads/2026/04/approx_random_2026_cfp.pdf and to follow that page when they disagree.
