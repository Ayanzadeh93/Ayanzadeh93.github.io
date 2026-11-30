# acsac-review-process

Use when ACSAC early rejection, reviews, or one of three outcomes arrives. Reads reviews by usefulness and plans a month of minor revision. Does not draft the response.

Venue: **ACSAC** (Applied computer security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/acsac-review-process/` | `~/.claude/skills/acsac-review-process/` |
| Codex | `.agents/skills/acsac-review-process/` | `~/.agents/skills/acsac-review-process/` |
| Antigravity | `.agents/skills/acsac-review-process/` | `~/.gemini/config/skills/acsac-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/acsac/skills/acsac-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/acsac/skills/acsac-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/acsac/skills/acsac-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.acsac.org/2026/submissions/papers/ and to follow that page when they disagree.
