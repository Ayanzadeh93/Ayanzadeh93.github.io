# stacs-poster

Use when asked to make a poster about a STACS paper, whether for the conference, a department day or a related workshop. Gives a theory-poster layout. Does not assume STACS runs a poster session.

Venue: **STACS** (Theoretical computer science).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/stacs-poster/` | `~/.claude/skills/stacs-poster/` |
| Codex | `.agents/skills/stacs-poster/` | `~/.agents/skills/stacs-poster/` |
| Antigravity | `.agents/skills/stacs-poster/` | `~/.gemini/config/skills/stacs-poster/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/stacs/skills/stacs-poster ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/stacs/skills/stacs-poster ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/stacs/skills/stacs-poster ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://events.gwdg.de/event/1460/page/476-submissions and to follow that page when they disagree.
