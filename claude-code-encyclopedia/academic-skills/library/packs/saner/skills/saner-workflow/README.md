# saner-workflow

Use when tracking SANER 2027 deadlines still open in December 2026, or shaping a timetable for a later SANER from this cycle's pattern. Does not predict future dates.

Venue: **SANER** (Software analysis, evolution and reengineering).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/saner-workflow/` | `~/.claude/skills/saner-workflow/` |
| Codex | `.agents/skills/saner-workflow/` | `~/.agents/skills/saner-workflow/` |
| Antigravity | `.agents/skills/saner-workflow/` | `~/.gemini/config/skills/saner-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/saner/skills/saner-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/saner/skills/saner-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/saner/skills/saner-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/saner-2027/saner-2027-papers and to follow that page when they disagree.
