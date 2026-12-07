# gecco-workflow

Use when planning a GECCO cycle from abstract to camera-ready with the experiment budget fixed early, since independent runs set the schedule. Does not write.

Venue: **GECCO** (Evolutionary computation).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/gecco-workflow/` | `~/.claude/skills/gecco-workflow/` |
| Codex | `.agents/skills/gecco-workflow/` | `~/.agents/skills/gecco-workflow/` |
| Antigravity | `.agents/skills/gecco-workflow/` | `~/.gemini/config/skills/gecco-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/gecco/skills/gecco-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/gecco/skills/gecco-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/gecco/skills/gecco-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://gecco-2027.sigevo.org/Call-for-Papers and to follow that page when they disagree.
