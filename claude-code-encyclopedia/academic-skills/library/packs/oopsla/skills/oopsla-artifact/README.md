# oopsla-artifact

Use when writing an OOPSLA Data-Availability Statement or packaging an artifact for evaluation. Covers eligibility by decision, the three badges, packaging, and single-blind evaluation. Does not change the paper's claims.

Venue: **OOPSLA** (Programming languages).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Files

```
oopsla-artifact/
├── SKILL.md
├── README.md
└── references/sources.md
```

## Install this skill

Copy the folder that contains `SKILL.md`. Do not nest it one level deeper. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/oopsla-artifact/` | `~/.claude/skills/oopsla-artifact/` |
| Codex | `.agents/skills/oopsla-artifact/` | `~/.agents/skills/oopsla-artifact/` |
| Antigravity | `.agents/skills/oopsla-artifact/` | `~/.gemini/config/skills/oopsla-artifact/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/oopsla/skills/oopsla-artifact ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/oopsla/skills/oopsla-artifact ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/oopsla/skills/oopsla-artifact ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.splashcon.org/track/splashoopsla2027 and to follow that page when they disagree.
