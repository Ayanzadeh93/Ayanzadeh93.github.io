# ics-author-response

Use when writing the ICS rebuttal within its 3-day window. Leads with causes and recorded numbers and keeps anonymity. Does not add mechanisms.

Venue: **ICS** (High-performance computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ics-author-response/` | `~/.claude/skills/ics-author-response/` |
| Codex | `.agents/skills/ics-author-response/` | `~/.agents/skills/ics-author-response/` |
| Antigravity | `.agents/skills/ics-author-response/` | `~/.gemini/config/skills/ics-author-response/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ics/skills/ics-author-response ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ics/skills/ics-author-response ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ics/skills/ics-author-response ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://dipsa-qub.github.io/ICS2026-webpage/for-authors/information.html and to follow that page when they disagree.
