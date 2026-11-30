# sigcse-review-process

Use when reading SIGCSE reviews and meta-review after a decision without rebuttal, or preparing for how reviewers will score by track boxes. Plans the next submission. Does not appeal.

Venue: **SIGCSE** (Computing education).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/sigcse-review-process/` | `~/.claude/skills/sigcse-review-process/` |
| Codex | `.agents/skills/sigcse-review-process/` | `~/.agents/skills/sigcse-review-process/` |
| Antigravity | `.agents/skills/sigcse-review-process/` | `~/.gemini/config/skills/sigcse-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/sigcse/skills/sigcse-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/sigcse/skills/sigcse-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/sigcse/skills/sigcse-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.sigcse-ts.acm.org/track/sigcse-ts-2027-Papers-1 and to follow that page when they disagree.
