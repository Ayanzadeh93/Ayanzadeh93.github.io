# ccc-review-process

Use when thinking about how a CCC committee reads ten pages and a video, when an interview is requested, or when a decision arrives. Does not write replies.

Venue: **CCC** (Computational complexity).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ccc-review-process/` | `~/.claude/skills/ccc-review-process/` |
| Codex | `.agents/skills/ccc-review-process/` | `~/.agents/skills/ccc-review-process/` |
| Antigravity | `.agents/skills/ccc-review-process/` | `~/.gemini/config/skills/ccc-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ccc/skills/ccc-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ccc/skills/ccc-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ccc/skills/ccc-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://computationalcomplexity.org/Archive/2027/cfp.html and to follow that page when they disagree.
