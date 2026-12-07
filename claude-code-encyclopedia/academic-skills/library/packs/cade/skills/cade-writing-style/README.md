# cade-writing-style

Use when writing CADE prose: a running example, precise calculus presentation, statements before proofs, and claims about tools tied to measurements. Does not format.

Venue: **CADE** (Automated deduction).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/cade-writing-style/` | `~/.claude/skills/cade-writing-style/` |
| Codex | `.agents/skills/cade-writing-style/` | `~/.agents/skills/cade-writing-style/` |
| Antigravity | `.agents/skills/cade-writing-style/` | `~/.gemini/config/skills/cade-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/cade/skills/cade-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/cade/skills/cade-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/cade/skills/cade-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://fscd-cade.science.ru.nl/calls/papers-cade and to follow that page when they disagree.
