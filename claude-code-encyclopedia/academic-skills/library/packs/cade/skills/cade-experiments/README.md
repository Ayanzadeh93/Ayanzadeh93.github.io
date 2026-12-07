# cade-experiments

Use when evaluating a prover or decision procedure for CADE: standard problem libraries, fixed limits, strategy fairness, uniquely solved problems and ablations. Does not write results.

Venue: **CADE** (Automated deduction).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/cade-experiments/` | `~/.claude/skills/cade-experiments/` |
| Codex | `.agents/skills/cade-experiments/` | `~/.agents/skills/cade-experiments/` |
| Antigravity | `.agents/skills/cade-experiments/` | `~/.gemini/config/skills/cade-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/cade/skills/cade-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/cade/skills/cade-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/cade/skills/cade-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://fscd-cade.science.ru.nl/calls/papers-cade and to follow that page when they disagree.
