# recsys-review-process

Use when RecSys reviews arrive, before the 500-character rebuttal. Separates factual errors from opinions, because only the former may be answered. Does not write the rebuttal.

Venue: **RecSys** (Recommender systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/recsys-review-process/` | `~/.claude/skills/recsys-review-process/` |
| Codex | `.agents/skills/recsys-review-process/` | `~/.agents/skills/recsys-review-process/` |
| Antigravity | `.agents/skills/recsys-review-process/` | `~/.gemini/config/skills/recsys-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/recsys/skills/recsys-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/recsys/skills/recsys-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/recsys/skills/recsys-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://recsys.acm.org/recsys26/call/ and to follow that page when they disagree.
