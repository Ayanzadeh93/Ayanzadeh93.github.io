# sigspatial-review-process

Use when SIGSPATIAL decisions arrive: full, short, or reject. Interprets reviews under single-blind and settles the 4-page or 3-page choice. Does not write responses.

Venue: **SIGSPATIAL** (Geographic information systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/sigspatial-review-process/` | `~/.claude/skills/sigspatial-review-process/` |
| Codex | `.agents/skills/sigspatial-review-process/` | `~/.agents/skills/sigspatial-review-process/` |
| Antigravity | `.agents/skills/sigspatial-review-process/` | `~/.gemini/config/skills/sigspatial-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/sigspatial/skills/sigspatial-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/sigspatial/skills/sigspatial-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/sigspatial/skills/sigspatial-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://sigspatial2026.sigspatial.org/research-submission.html and to follow that page when they disagree.
