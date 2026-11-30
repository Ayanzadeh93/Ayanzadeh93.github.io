# recsys-supplementary

Use when a RecSys paper is over its pages. Counts what the call counts, including appendices and acknowledgements, and decides what goes to the anonymous repository. Does not build that repository.

Venue: **RecSys** (Recommender systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/recsys-supplementary/` | `~/.claude/skills/recsys-supplementary/` |
| Codex | `.agents/skills/recsys-supplementary/` | `~/.agents/skills/recsys-supplementary/` |
| Antigravity | `.agents/skills/recsys-supplementary/` | `~/.gemini/config/skills/recsys-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/recsys/skills/recsys-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/recsys/skills/recsys-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/recsys/skills/recsys-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://recsys.acm.org/recsys26/call/ and to follow that page when they disagree.
