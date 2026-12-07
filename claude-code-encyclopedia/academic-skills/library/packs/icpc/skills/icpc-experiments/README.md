# icpc-experiments

Use when designing or auditing the evidence for an ICPC paper: human studies of comprehension, tool evaluations, LLM-assisted comprehension and mining analyses. Does not collect data or approve ethics.

Venue: **ICPC** (Program comprehension).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icpc-experiments/` | `~/.claude/skills/icpc-experiments/` |
| Codex | `.agents/skills/icpc-experiments/` | `~/.agents/skills/icpc-experiments/` |
| Antigravity | `.agents/skills/icpc-experiments/` | `~/.gemini/config/skills/icpc-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icpc/skills/icpc-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icpc/skills/icpc-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icpc/skills/icpc-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/icpc-2027/icpc-2027-research-track and to follow that page when they disagree.
