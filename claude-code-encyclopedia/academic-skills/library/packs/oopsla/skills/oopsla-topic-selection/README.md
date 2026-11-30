# oopsla-topic-selection

Use when deciding whether a paper belongs at OOPSLA rather than PLDI, POPL, ICFP, ECOOP, or ICSE, and in which of the two rounds. Tests the PL angle, including for LLM papers. Does not audit the PDF or write a response.

Venue: **OOPSLA** (Programming languages).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Files

```
oopsla-topic-selection/
├── SKILL.md
├── README.md
└── references/sources.md
```

## Install this skill

Copy the folder that contains `SKILL.md`. Do not nest it one level deeper. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/oopsla-topic-selection/` | `~/.claude/skills/oopsla-topic-selection/` |
| Codex | `.agents/skills/oopsla-topic-selection/` | `~/.agents/skills/oopsla-topic-selection/` |
| Antigravity | `.agents/skills/oopsla-topic-selection/` | `~/.gemini/config/skills/oopsla-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/oopsla/skills/oopsla-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/oopsla/skills/oopsla-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/oopsla/skills/oopsla-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.splashcon.org/track/splashoopsla2027 and to follow that page when they disagree.
