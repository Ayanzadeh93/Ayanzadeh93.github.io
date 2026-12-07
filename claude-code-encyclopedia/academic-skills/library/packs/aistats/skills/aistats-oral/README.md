# aistats-oral

Use when preparing an AISTATS talk for a paper selected from the accepted set: statistical question first, one theorem in words, one honest plot, and likely questions. Does not assume the slot length.

Venue: **AISTATS** (Artificial intelligence and statistics).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/aistats-oral/` | `~/.claude/skills/aistats-oral/` |
| Codex | `.agents/skills/aistats-oral/` | `~/.agents/skills/aistats-oral/` |
| Antigravity | `.agents/skills/aistats-oral/` | `~/.gemini/config/skills/aistats-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/aistats/skills/aistats-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/aistats/skills/aistats-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/aistats/skills/aistats-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://virtual.aistats.org/Conferences/2027/CallForPapers and to follow that page when they disagree.
