# date-reproducibility

Use when recording EDA runs, technology files, seeds, and silicon or platform data behind DATE numbers. Deals with licensed tools and confidential kits. Does not release files.

Venue: **DATE** (Electronic design automation and test).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/date-reproducibility/` | `~/.claude/skills/date-reproducibility/` |
| Codex | `.agents/skills/date-reproducibility/` | `~/.agents/skills/date-reproducibility/` |
| Antigravity | `.agents/skills/date-reproducibility/` | `~/.gemini/config/skills/date-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/date/skills/date-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/date/skills/date-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/date/skills/date-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.date-conference.com/call-for-papers and to follow that page when they disagree.
