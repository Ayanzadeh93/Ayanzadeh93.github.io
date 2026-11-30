# asiaccs-review-process

Use when an AsiaCCS early rejection, reviews, or one of the decisions arrives. Explains who sees reviews when, track chairs, shepherding, and major revision. Does not write answers.

Venue: **AsiaCCS** (Computer and communications security).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/asiaccs-review-process/` | `~/.claude/skills/asiaccs-review-process/` |
| Codex | `.agents/skills/asiaccs-review-process/` | `~/.agents/skills/asiaccs-review-process/` |
| Antigravity | `.agents/skills/asiaccs-review-process/` | `~/.gemini/config/skills/asiaccs-review-process/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/asiaccs/skills/asiaccs-review-process ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/asiaccs/skills/asiaccs-review-process ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/asiaccs/skills/asiaccs-review-process ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://asiaccs2027.cityu.edu.mo/call-for-papers/ and to follow that page when they disagree.
