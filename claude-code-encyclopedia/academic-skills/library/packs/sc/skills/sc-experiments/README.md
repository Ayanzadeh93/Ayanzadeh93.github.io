# sc-experiments

Use when designing the evaluation for an SC paper: strong and weak scaling, tuned baselines, repetitions on a shared machine, time-to-solution, and a roofline or breakdown that explains the numbers. Does not run jobs.

Venue: **SC** (High performance computing, networking, storage and analysis).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/sc-experiments/` | `~/.claude/skills/sc-experiments/` |
| Codex | `.agents/skills/sc-experiments/` | `~/.agents/skills/sc-experiments/` |
| Antigravity | `.agents/skills/sc-experiments/` | `~/.gemini/config/skills/sc-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/sc/skills/sc-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/sc/skills/sc-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/sc/skills/sc-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://sc27.supercomputing.org/program/papers/ and to follow that page when they disagree.
