# cade-submission

Use when auditing a CADE PDF and EasyChair entry: LIPIcs style, 16 or 10 pages before references, software link, AI disclosure, abstract first. Does not edit.

Venue: **CADE** (Automated deduction).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/cade-submission/` | `~/.claude/skills/cade-submission/` |
| Codex | `.agents/skills/cade-submission/` | `~/.agents/skills/cade-submission/` |
| Antigravity | `.agents/skills/cade-submission/` | `~/.gemini/config/skills/cade-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/cade/skills/cade-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/cade/skills/cade-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/cade/skills/cade-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://fscd-cade.science.ru.nl/calls/papers-cade and to follow that page when they disagree.
