# uai-topic-selection

Use when deciding whether work belongs at UAI. Tests what is uncertain, how it is represented, and what decision or inference changes. Does not format.

Venue: **UAI** (Uncertainty in artificial intelligence).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/uai-topic-selection/` | `~/.claude/skills/uai-topic-selection/` |
| Codex | `.agents/skills/uai-topic-selection/` | `~/.agents/skills/uai-topic-selection/` |
| Antigravity | `.agents/skills/uai-topic-selection/` | `~/.gemini/config/skills/uai-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/uai/skills/uai-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/uai/skills/uai-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/uai/skills/uai-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://auai.org/uai2026/call_for_papers and to follow that page when they disagree.
