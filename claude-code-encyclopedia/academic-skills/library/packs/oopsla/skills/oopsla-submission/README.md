# oopsla-submission

Use when auditing an OOPSLA PDF and its HotCRP form before upload. Checks the 23-page cap, the acmart options, anonymity, the Data-Availability Statement, the reserve reviewer, author limits, conflicts, and references. Does not write the paper.

Venue: **OOPSLA** (Programming languages).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Files

```
oopsla-submission/
├── SKILL.md
├── README.md
└── references/sources.md
```

## Install this skill

Copy the folder that contains `SKILL.md`. Do not nest it one level deeper. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/oopsla-submission/` | `~/.claude/skills/oopsla-submission/` |
| Codex | `.agents/skills/oopsla-submission/` | `~/.agents/skills/oopsla-submission/` |
| Antigravity | `.agents/skills/oopsla-submission/` | `~/.gemini/config/skills/oopsla-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/oopsla/skills/oopsla-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/oopsla/skills/oopsla-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/oopsla/skills/oopsla-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.splashcon.org/track/splashoopsla2027 and to follow that page when they disagree.
