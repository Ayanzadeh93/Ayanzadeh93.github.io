# stacs-writing-style

Use when writing or revising STACS prose: the title page abstract, an introduction accessible to non-specialists, theorem statements, technical overview and the 15-page body. Gives structure and rewrites. Does not check formatting or novelty.

Venue: **STACS** (Theoretical computer science).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/stacs-writing-style/` | `~/.claude/skills/stacs-writing-style/` |
| Codex | `.agents/skills/stacs-writing-style/` | `~/.agents/skills/stacs-writing-style/` |
| Antigravity | `.agents/skills/stacs-writing-style/` | `~/.gemini/config/skills/stacs-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/stacs/skills/stacs-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/stacs/skills/stacs-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/stacs/skills/stacs-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://events.gwdg.de/event/1460/page/476-submissions and to follow that page when they disagree.
