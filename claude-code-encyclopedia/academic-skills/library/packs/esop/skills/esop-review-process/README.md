# esop-review-process

Use when ESOP reviews or one of its outcomes arrive. Separates round 1 with revision from the final round 2, and reads doubts on soundness and originality. Does not draft the rebuttal.

Venue: **ESOP** (Programming languages and systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/esop-review-process/` | `~/.claude/skills/esop-review-process/` |
| Codex | `.agents/skills/esop-review-process/` | `~/.agents/skills/esop-review-process/` |
| Antigravity | `.agents/skills/esop-review-process/` | `~/.gemini/config/skills/esop-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/esop/skills/esop-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/esop/skills/esop-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/esop/skills/esop-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://etaps.org/2027/conferences/esop/ and to follow that page when they disagree.
