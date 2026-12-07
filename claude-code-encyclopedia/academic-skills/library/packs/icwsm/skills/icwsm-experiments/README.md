# icwsm-experiments

Use when designing the empirical core of an ICWSM study: sampling, annotation, classifier validation on the target data, causal designs, network and temporal analysis, and robustness. Does not run analyses.

Venue: **ICWSM** (Web and social media research).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icwsm-experiments/` | `~/.claude/skills/icwsm-experiments/` |
| Codex | `.agents/skills/icwsm-experiments/` | `~/.agents/skills/icwsm-experiments/` |
| Antigravity | `.agents/skills/icwsm-experiments/` | `~/.gemini/config/skills/icwsm-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icwsm/skills/icwsm-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icwsm/skills/icwsm-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icwsm/skills/icwsm-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.icwsm.org/2027/submit/ and to follow that page when they disagree.
