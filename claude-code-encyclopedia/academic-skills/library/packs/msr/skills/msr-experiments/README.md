# msr-experiments

Use when designing or stress-testing the empirical core of an MSR study: sampling, identity merging, labels, temporal splits, baselines, confounds and statistics. Does not run the mining.

Venue: **MSR** (Mining software repositories).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/msr-experiments/` | `~/.claude/skills/msr-experiments/` |
| Codex | `.agents/skills/msr-experiments/` | `~/.agents/skills/msr-experiments/` |
| Antigravity | `.agents/skills/msr-experiments/` | `~/.gemini/config/skills/msr-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/msr/skills/msr-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/msr/skills/msr-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/msr/skills/msr-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.msrconf.org/track/msr-2027-technical-papers and to follow that page when they disagree.
