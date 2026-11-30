# oopsla-review-process

Use when reading OOPSLA reviews before any rewrite. Explains early rejection, the four outcomes, and what a revision must contain. Separates a factual error from a preference. Does not draft the response.

Venue: **OOPSLA** (Programming languages).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Files

```
oopsla-review-process/
├── SKILL.md
├── README.md
└── references/sources.md
```

## Install this skill

Copy the folder that contains `SKILL.md`. Do not nest it one level deeper. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/oopsla-review-process/` | `~/.claude/skills/oopsla-review-process/` |
| Codex | `.agents/skills/oopsla-review-process/` | `~/.agents/skills/oopsla-review-process/` |
| Antigravity | `.agents/skills/oopsla-review-process/` | `~/.gemini/config/skills/oopsla-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/oopsla/skills/oopsla-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/oopsla/skills/oopsla-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/oopsla/skills/oopsla-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.splashcon.org/track/splashoopsla2027 and to follow that page when they disagree.
