# conext-workflow

Use when scheduling a CoNEXT paper through a round, early reject, and a possible one-shot revision. Tracks the 12-month lock and the opt-ins due before upload. Does not draft content.

Venue: **CoNEXT** (Networking).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/conext-workflow/` | `~/.claude/skills/conext-workflow/` |
| Codex | `.agents/skills/conext-workflow/` | `~/.agents/skills/conext-workflow/` |
| Antigravity | `.agents/skills/conext-workflow/` | `~/.gemini/config/skills/conext-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/conext/skills/conext-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/conext/skills/conext-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/conext/skills/conext-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conferences.sigcomm.org/co-next/2027/#!/cfp and to follow that page when they disagree.
