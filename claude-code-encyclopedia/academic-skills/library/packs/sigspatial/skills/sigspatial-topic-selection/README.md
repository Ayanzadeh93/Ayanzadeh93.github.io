# sigspatial-topic-selection

Use when deciding whether spatial work belongs at SIGSPATIAL and in which track: research, experiment, vision, applications, industrial, short, or demo. Tests what space contributes. Does not format.

Venue: **SIGSPATIAL** (Geographic information systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/sigspatial-topic-selection/` | `~/.claude/skills/sigspatial-topic-selection/` |
| Codex | `.agents/skills/sigspatial-topic-selection/` | `~/.agents/skills/sigspatial-topic-selection/` |
| Antigravity | `.agents/skills/sigspatial-topic-selection/` | `~/.gemini/config/skills/sigspatial-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/sigspatial/skills/sigspatial-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/sigspatial/skills/sigspatial-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/sigspatial/skills/sigspatial-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://sigspatial2026.sigspatial.org/research-submission.html and to follow that page when they disagree.
