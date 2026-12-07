# aistats-submission

Use when auditing an AISTATS PDF and OpenReview entry: 8 main pages, AI Use Statement, anonymity, template untouched, frozen authors, nomination and quotas. Reports blockers. Does not modify the paper.

Venue: **AISTATS** (Artificial intelligence and statistics).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/aistats-submission/` | `~/.claude/skills/aistats-submission/` |
| Codex | `.agents/skills/aistats-submission/` | `~/.agents/skills/aistats-submission/` |
| Antigravity | `.agents/skills/aistats-submission/` | `~/.gemini/config/skills/aistats-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/aistats/skills/aistats-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/aistats/skills/aistats-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/aistats/skills/aistats-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://virtual.aistats.org/Conferences/2027/CallForPapers and to follow that page when they disagree.
