# aistats-workflow

Use when scheduling an AISTATS project or tracking the 2027 cycle: profiles, abstract freeze, quotas, reviewer duties, rebuttal, decisions and camera-ready. Assigns owners and dates. Does not write sections.

Venue: **AISTATS** (Artificial intelligence and statistics).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/aistats-workflow/` | `~/.claude/skills/aistats-workflow/` |
| Codex | `.agents/skills/aistats-workflow/` | `~/.agents/skills/aistats-workflow/` |
| Antigravity | `.agents/skills/aistats-workflow/` | `~/.gemini/config/skills/aistats-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/aistats/skills/aistats-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/aistats/skills/aistats-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/aistats/skills/aistats-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://virtual.aistats.org/Conferences/2027/CallForPapers and to follow that page when they disagree.
