# date-supplementary

Use when a DATE paper overflows six pages or comes back as a two-page extended abstract. No appendix or supplement is described. Does not change methods.

Venue: **DATE** (Electronic design automation and test).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/date-supplementary/` | `~/.claude/skills/date-supplementary/` |
| Codex | `.agents/skills/date-supplementary/` | `~/.agents/skills/date-supplementary/` |
| Antigravity | `.agents/skills/date-supplementary/` | `~/.gemini/config/skills/date-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/date/skills/date-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/date/skills/date-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/date/skills/date-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.date-conference.com/call-for-papers and to follow that page when they disagree.
