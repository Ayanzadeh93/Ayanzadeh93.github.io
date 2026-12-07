# aamas-review-process

Use when explaining how AAMAS 2027 judges a paper: double-blind review, area chairs, criteria, reciprocal reviewing, rebuttal, the Proceedings, Findings and reject outcomes, and fast tracks. Does not predict a score.

Venue: **AAMAS** (Autonomous agents and multiagent systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/aamas-review-process/` | `~/.claude/skills/aamas-review-process/` |
| Codex | `.agents/skills/aamas-review-process/` | `~/.agents/skills/aamas-review-process/` |
| Antigravity | `.agents/skills/aamas-review-process/` | `~/.gemini/config/skills/aamas-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/aamas/skills/aamas-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/aamas/skills/aamas-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/aamas/skills/aamas-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://warwick.ac.uk/fac/sci/dcs/aamas2027/calls/call-for-main-track/ and to follow that page when they disagree.
