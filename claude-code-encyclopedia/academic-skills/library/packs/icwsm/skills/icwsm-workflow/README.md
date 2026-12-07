# icwsm-workflow

Use when timing an ICWSM project across the three rounds, planning a revise-and-resubmit, waiting out the rejection cooling period, or preparing a January 2027 submission. Plans work. Does not submit.

Venue: **ICWSM** (Web and social media research).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icwsm-workflow/` | `~/.claude/skills/icwsm-workflow/` |
| Codex | `.agents/skills/icwsm-workflow/` | `~/.agents/skills/icwsm-workflow/` |
| Antigravity | `.agents/skills/icwsm-workflow/` | `~/.gemini/config/skills/icwsm-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icwsm/skills/icwsm-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icwsm/skills/icwsm-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icwsm/skills/icwsm-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.icwsm.org/2027/submit/ and to follow that page when they disagree.
