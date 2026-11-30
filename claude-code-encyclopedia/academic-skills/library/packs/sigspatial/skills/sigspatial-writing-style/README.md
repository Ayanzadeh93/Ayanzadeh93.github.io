# sigspatial-writing-style

Use when writing SIGSPATIAL prose and maps. Leads with a place and a question, states the spatial property, and places the AI statement. Does not check limits.

Venue: **SIGSPATIAL** (Geographic information systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/sigspatial-writing-style/` | `~/.claude/skills/sigspatial-writing-style/` |
| Codex | `.agents/skills/sigspatial-writing-style/` | `~/.agents/skills/sigspatial-writing-style/` |
| Antigravity | `.agents/skills/sigspatial-writing-style/` | `~/.gemini/config/skills/sigspatial-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/sigspatial/skills/sigspatial-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/sigspatial/skills/sigspatial-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/sigspatial/skills/sigspatial-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://sigspatial2026.sigspatial.org/research-submission.html and to follow that page when they disagree.
