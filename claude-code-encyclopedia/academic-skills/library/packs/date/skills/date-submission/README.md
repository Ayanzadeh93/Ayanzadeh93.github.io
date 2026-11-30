# date-submission

Use when auditing a DATE PDF and Softconf entry. Checks 6 plus 1 pages, 10 pt, no page numbers or copyright, blindness, prefixes, topics, frozen authors, and no preprint. Does not edit.

Venue: **DATE** (Electronic design automation and test).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/date-submission/` | `~/.claude/skills/date-submission/` |
| Codex | `.agents/skills/date-submission/` | `~/.agents/skills/date-submission/` |
| Antigravity | `.agents/skills/date-submission/` | `~/.gemini/config/skills/date-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/date/skills/date-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/date/skills/date-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/date/skills/date-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.date-conference.com/call-for-papers and to follow that page when they disagree.
