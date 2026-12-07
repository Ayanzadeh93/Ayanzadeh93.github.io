# iccad-workflow

Use when scheduling an ICCAD submission around EDA tool runs, abstract and paper deadlines, rebuttal and camera-ready, using the 2026 calendar as a pattern. Does not state 2027 dates.

Venue: **ICCAD** (Electronic design automation).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/iccad-workflow/` | `~/.claude/skills/iccad-workflow/` |
| Codex | `.agents/skills/iccad-workflow/` | `~/.agents/skills/iccad-workflow/` |
| Antigravity | `.agents/skills/iccad-workflow/` | `~/.gemini/config/skills/iccad-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/iccad/skills/iccad-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/iccad/skills/iccad-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/iccad/skills/iccad-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://iccad.com/2026/authors/call-for-papers and to follow that page when they disagree.
