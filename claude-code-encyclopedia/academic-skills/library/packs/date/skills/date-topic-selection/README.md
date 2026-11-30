# date-topic-selection

Use when deciding whether hardware, embedded, or EDA work fits DATE, in track D, A, T, or E, or as late breaking or project paper. Tests what it changes in a design flow. Does not prepare files.

Venue: **DATE** (Electronic design automation and test).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/date-topic-selection/` | `~/.claude/skills/date-topic-selection/` |
| Codex | `.agents/skills/date-topic-selection/` | `~/.agents/skills/date-topic-selection/` |
| Antigravity | `.agents/skills/date-topic-selection/` | `~/.gemini/config/skills/date-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/date/skills/date-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/date/skills/date-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/date/skills/date-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.date-conference.com/call-for-papers and to follow that page when they disagree.
