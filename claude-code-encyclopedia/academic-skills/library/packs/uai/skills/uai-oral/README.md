# uai-oral

Use when preparing a UAI spotlight or longer presentation. Draws uncertainty before formulas and says which assumption would break the result. Does not design the poster.

Venue: **UAI** (Uncertainty in artificial intelligence).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/uai-oral/` | `~/.claude/skills/uai-oral/` |
| Codex | `.agents/skills/uai-oral/` | `~/.agents/skills/uai-oral/` |
| Antigravity | `.agents/skills/uai-oral/` | `~/.gemini/config/skills/uai-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/uai/skills/uai-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/uai/skills/uai-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/uai/skills/uai-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://auai.org/uai2026/call_for_papers and to follow that page when they disagree.
