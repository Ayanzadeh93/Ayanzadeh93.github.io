# aamas-experiments

Use when designing or auditing evaluation for an AAMAS paper: opponents, population sizes, seeds, game and simulation baselines, LLM agent runs, user studies and statistics. Does not run code.

Venue: **AAMAS** (Autonomous agents and multiagent systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/aamas-experiments/` | `~/.claude/skills/aamas-experiments/` |
| Codex | `.agents/skills/aamas-experiments/` | `~/.agents/skills/aamas-experiments/` |
| Antigravity | `.agents/skills/aamas-experiments/` | `~/.gemini/config/skills/aamas-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/aamas/skills/aamas-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/aamas/skills/aamas-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/aamas/skills/aamas-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://warwick.ac.uk/fac/sci/dcs/aamas2027/calls/call-for-main-track/ and to follow that page when they disagree.
