# stacs-oral

Use when preparing a STACS conference talk: choosing one theorem and one idea, structuring slides for a mixed Track A and B audience and rehearsing. Gives a talk plan. Does not state the slot length, which comes from the programme.

Venue: **STACS** (Theoretical computer science).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/stacs-oral/` | `~/.claude/skills/stacs-oral/` |
| Codex | `.agents/skills/stacs-oral/` | `~/.agents/skills/stacs-oral/` |
| Antigravity | `.agents/skills/stacs-oral/` | `~/.gemini/config/skills/stacs-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/stacs/skills/stacs-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/stacs/skills/stacs-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/stacs/skills/stacs-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://events.gwdg.de/event/1460/page/476-submissions and to follow that page when they disagree.
