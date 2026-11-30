# sigspatial-poster

Use when making a SIGSPATIAL poster for a short, demo, or TSAS paper. Applies the published size and ID rules and builds the board around a map. Does not produce the video.

Venue: **SIGSPATIAL** (Geographic information systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/sigspatial-poster/` | `~/.claude/skills/sigspatial-poster/` |
| Codex | `.agents/skills/sigspatial-poster/` | `~/.agents/skills/sigspatial-poster/` |
| Antigravity | `.agents/skills/sigspatial-poster/` | `~/.gemini/config/skills/sigspatial-poster/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/sigspatial/skills/sigspatial-poster ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/sigspatial/skills/sigspatial-poster ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/sigspatial/skills/sigspatial-poster ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://sigspatial2026.sigspatial.org/research-submission.html and to follow that page when they disagree.
