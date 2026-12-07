# eurosp-experiments

Use when designing or auditing evaluation for a EuroS&P paper: attacks, defences, measurements, ML security and user studies, with base rates and adaptive adversaries. Does not run experiments.

Venue: **EuroS&P** (Security and privacy).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/eurosp-experiments/` | `~/.claude/skills/eurosp-experiments/` |
| Codex | `.agents/skills/eurosp-experiments/` | `~/.agents/skills/eurosp-experiments/` |
| Antigravity | `.agents/skills/eurosp-experiments/` | `~/.gemini/config/skills/eurosp-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/eurosp/skills/eurosp-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/eurosp/skills/eurosp-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/eurosp/skills/eurosp-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.ieee-security.org/TC/EuroSP2027/cfp.html and to follow that page when they disagree.
