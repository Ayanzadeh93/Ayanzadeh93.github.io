# esa-submission

Use when auditing an ESA PDF and EasyChair entry before the deadline: 500-line limit, socg-lipics-v2021 class, authors on title page, marked appendix, one track, conflicts. Runs checks. Does not edit.

Venue: **ESA** (Algorithms).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/esa-submission/` | `~/.claude/skills/esa-submission/` |
| Codex | `.agents/skills/esa-submission/` | `~/.agents/skills/esa-submission/` |
| Antigravity | `.agents/skills/esa-submission/` | `~/.gemini/config/skills/esa-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/esa/skills/esa-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/esa/skills/esa-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/esa/skills/esa-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://algo-conference.org/2026/esa/ and to follow that page when they disagree.
