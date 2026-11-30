# hpdc-workflow

Use when planning the work up to an HPDC submission and beyond it. Schedules backward from a firm deadline with no rebuttal after it. Does not write sections.

Venue: **HPDC** (High-performance distributed computing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/hpdc-workflow/` | `~/.claude/skills/hpdc-workflow/` |
| Codex | `.agents/skills/hpdc-workflow/` | `~/.agents/skills/hpdc-workflow/` |
| Antigravity | `.agents/skills/hpdc-workflow/` | `~/.gemini/config/skills/hpdc-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/hpdc/skills/hpdc-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/hpdc/skills/hpdc-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/hpdc/skills/hpdc-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://hpdc.sci.utah.edu/2027/calls-cfp.html and to follow that page when they disagree.
