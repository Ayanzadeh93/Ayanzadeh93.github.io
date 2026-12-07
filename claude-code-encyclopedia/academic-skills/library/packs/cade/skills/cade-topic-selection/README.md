# cade-topic-selection

Use when deciding whether a deduction result belongs at CADE as a regular or short paper, or fits FSCD, ITP, CAV, SAT or LPAR better. Tests for an inference claim. Does not draft.

Venue: **CADE** (Automated deduction).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/cade-topic-selection/` | `~/.claude/skills/cade-topic-selection/` |
| Codex | `.agents/skills/cade-topic-selection/` | `~/.agents/skills/cade-topic-selection/` |
| Antigravity | `.agents/skills/cade-topic-selection/` | `~/.gemini/config/skills/cade-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/cade/skills/cade-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/cade/skills/cade-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/cade/skills/cade-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://fscd-cade.science.ru.nl/calls/papers-cade and to follow that page when they disagree.
