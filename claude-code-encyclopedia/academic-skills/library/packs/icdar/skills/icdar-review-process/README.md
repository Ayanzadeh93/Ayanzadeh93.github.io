# icdar-review-process

Use when explaining ICDAR review: double-blind, desk rejection, reviews on 20 April, optional author response, decision on 15 May. Does not estimate odds.

Venue: **ICDAR** (Document analysis and recognition).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icdar-review-process/` | `~/.claude/skills/icdar-review-process/` |
| Codex | `.agents/skills/icdar-review-process/` | `~/.agents/skills/icdar-review-process/` |
| Antigravity | `.agents/skills/icdar-review-process/` | `~/.gemini/config/skills/icdar-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icdar/skills/icdar-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icdar/skills/icdar-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icdar/skills/icdar-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://icdar2027.org/call-for-papers and to follow that page when they disagree.
