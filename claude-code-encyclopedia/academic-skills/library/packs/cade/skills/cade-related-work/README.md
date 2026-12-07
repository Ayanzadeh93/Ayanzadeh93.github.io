# cade-related-work

Use when positioning a CADE contribution against calculi, procedures and systems going back decades, naming the exact fragment and guarantee each has. Does not prove anything.

Venue: **CADE** (Automated deduction).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/cade-related-work/` | `~/.claude/skills/cade-related-work/` |
| Codex | `.agents/skills/cade-related-work/` | `~/.agents/skills/cade-related-work/` |
| Antigravity | `.agents/skills/cade-related-work/` | `~/.gemini/config/skills/cade-related-work/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/cade/skills/cade-related-work ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/cade/skills/cade-related-work ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/cade/skills/cade-related-work ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://fscd-cade.science.ru.nl/calls/papers-cade and to follow that page when they disagree.
