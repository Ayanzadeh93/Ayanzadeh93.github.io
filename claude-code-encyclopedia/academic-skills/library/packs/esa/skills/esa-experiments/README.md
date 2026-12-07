# esa-experiments

Use when designing or auditing experiments for an ESA Track E paper or a Track A paper with an implementation: instances, baselines, measurement, variance, profiling and conclusions. Gives a protocol. Does not run your code.

Venue: **ESA** (Algorithms).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/esa-experiments/` | `~/.claude/skills/esa-experiments/` |
| Codex | `.agents/skills/esa-experiments/` | `~/.agents/skills/esa-experiments/` |
| Antigravity | `.agents/skills/esa-experiments/` | `~/.gemini/config/skills/esa-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/esa/skills/esa-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/esa/skills/esa-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/esa/skills/esa-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://algo-conference.org/2026/esa/ and to follow that page when they disagree.
