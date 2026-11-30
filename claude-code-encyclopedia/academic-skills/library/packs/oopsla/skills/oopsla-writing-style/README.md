# oopsla-writing-style

Use when revising sentences for an OOPSLA reviewer. Puts the language problem, the idea, and a running example on the first two pages. Does not count pages or strip the author block.

Venue: **OOPSLA** (Programming languages).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Files

```
oopsla-writing-style/
├── SKILL.md
├── README.md
└── references/sources.md
```

## Install this skill

Copy the folder that contains `SKILL.md`. Do not nest it one level deeper. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/oopsla-writing-style/` | `~/.claude/skills/oopsla-writing-style/` |
| Codex | `.agents/skills/oopsla-writing-style/` | `~/.agents/skills/oopsla-writing-style/` |
| Antigravity | `.agents/skills/oopsla-writing-style/` | `~/.gemini/config/skills/oopsla-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/oopsla/skills/oopsla-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/oopsla/skills/oopsla-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/oopsla/skills/oopsla-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.splashcon.org/track/splashoopsla2027 and to follow that page when they disagree.
