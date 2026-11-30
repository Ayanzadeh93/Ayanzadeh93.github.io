# oopsla-experiments

Use when choosing the evidence for one OOPSLA claim: proofs, performance, expressiveness, bug finding, or a user study. Does not fill the submission form or write the response.

Venue: **OOPSLA** (Programming languages).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Files

```
oopsla-experiments/
├── SKILL.md
├── README.md
└── references/sources.md
```

## Install this skill

Copy the folder that contains `SKILL.md`. Do not nest it one level deeper. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/oopsla-experiments/` | `~/.claude/skills/oopsla-experiments/` |
| Codex | `.agents/skills/oopsla-experiments/` | `~/.agents/skills/oopsla-experiments/` |
| Antigravity | `.agents/skills/oopsla-experiments/` | `~/.gemini/config/skills/oopsla-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/oopsla/skills/oopsla-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/oopsla/skills/oopsla-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/oopsla/skills/oopsla-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.splashcon.org/track/splashoopsla2027 and to follow that page when they disagree.
