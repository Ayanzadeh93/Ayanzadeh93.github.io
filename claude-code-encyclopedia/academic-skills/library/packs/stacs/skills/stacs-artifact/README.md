# stacs-artifact

Use when a STACS result comes with code, proof certificates or a formalisation and you want to release it during anonymous review and after acceptance. Gives packaging advice. Does not claim a STACS artifact evaluation exists.

Venue: **STACS** (Theoretical computer science).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/stacs-artifact/` | `~/.claude/skills/stacs-artifact/` |
| Codex | `.agents/skills/stacs-artifact/` | `~/.agents/skills/stacs-artifact/` |
| Antigravity | `.agents/skills/stacs-artifact/` | `~/.gemini/config/skills/stacs-artifact/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/stacs/skills/stacs-artifact ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/stacs/skills/stacs-artifact ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/stacs/skills/stacs-artifact ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://events.gwdg.de/event/1460/page/476-submissions and to follow that page when they disagree.
