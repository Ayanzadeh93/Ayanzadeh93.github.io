# oopsla-oral

Use when cutting an accepted OOPSLA paper into its SPLASH talk. Confirms the slot, plans around one program, and covers the in-person rule. Does not design a poster.

Venue: **OOPSLA** (Programming languages).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Files

```
oopsla-oral/
├── SKILL.md
├── README.md
└── references/sources.md
```

## Install this skill

Copy the folder that contains `SKILL.md`. Do not nest it one level deeper. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/oopsla-oral/` | `~/.claude/skills/oopsla-oral/` |
| Codex | `.agents/skills/oopsla-oral/` | `~/.agents/skills/oopsla-oral/` |
| Antigravity | `.agents/skills/oopsla-oral/` | `~/.gemini/config/skills/oopsla-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/oopsla/skills/oopsla-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/oopsla/skills/oopsla-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/oopsla/skills/oopsla-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.splashcon.org/track/splashoopsla2027 and to follow that page when they disagree.
