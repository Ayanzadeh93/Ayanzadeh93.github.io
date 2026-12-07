# re-oral

Use when preparing a conference talk for an accepted RE paper for a mixed audience of researchers and practitioners. Does not build slides or set the schedule.

Venue: **RE** (Requirements engineering).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/re-oral/` | `~/.claude/skills/re-oral/` |
| Codex | `.agents/skills/re-oral/` | `~/.agents/skills/re-oral/` |
| Antigravity | `.agents/skills/re-oral/` | `~/.gemini/config/skills/re-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/re/skills/re-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/re/skills/re-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/re/skills/re-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/RE-2027/RE-2027-papers and to follow that page when they disagree.
