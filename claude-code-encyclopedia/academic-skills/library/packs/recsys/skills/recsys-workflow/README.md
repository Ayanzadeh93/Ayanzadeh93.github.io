# recsys-workflow

Use when planning a RecSys submission, above all for the earlier 2027 conference with no call yet. Shifts the 2026 calendar, locks authors, and reserves rebuttal days. Does not draft.

Venue: **RecSys** (Recommender systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/recsys-workflow/` | `~/.claude/skills/recsys-workflow/` |
| Codex | `.agents/skills/recsys-workflow/` | `~/.agents/skills/recsys-workflow/` |
| Antigravity | `.agents/skills/recsys-workflow/` | `~/.gemini/config/skills/recsys-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/recsys/skills/recsys-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/recsys/skills/recsys-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/recsys/skills/recsys-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://recsys.acm.org/recsys26/call/ and to follow that page when they disagree.
