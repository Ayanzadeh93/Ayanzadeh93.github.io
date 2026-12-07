# ismb-review-process

Use when explaining ISMB Proceedings review: three reviews, area assignment, accept, major changes or reject after round one, and a second round. Does not guess outcomes.

Venue: **ISMB** (Bioinformatics and computational biology).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ismb-review-process/` | `~/.claude/skills/ismb-review-process/` |
| Codex | `.agents/skills/ismb-review-process/` | `~/.agents/skills/ismb-review-process/` |
| Antigravity | `.agents/skills/ismb-review-process/` | `~/.gemini/config/skills/ismb-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ismb/skills/ismb-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ismb/skills/ismb-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ismb/skills/ismb-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.iscb.org/ismbeccb2027/call-for-submissions/proceedings and to follow that page when they disagree.
