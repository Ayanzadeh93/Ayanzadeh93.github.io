# esa-oral

Use when preparing an ESA talk at ALGO: a short slot in parallel sessions, one idea, a mixed algorithms audience, adapted by track. Gives a slide plan and timing from the 2026 programme. Does not set the official slot.

Venue: **ESA** (Algorithms).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/esa-oral/` | `~/.claude/skills/esa-oral/` |
| Codex | `.agents/skills/esa-oral/` | `~/.agents/skills/esa-oral/` |
| Antigravity | `.agents/skills/esa-oral/` | `~/.gemini/config/skills/esa-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/esa/skills/esa-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/esa/skills/esa-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/esa/skills/esa-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://algo-conference.org/2026/esa/ and to follow that page when they disagree.
