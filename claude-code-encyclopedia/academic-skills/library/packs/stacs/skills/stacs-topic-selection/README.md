# stacs-topic-selection

Use when judging whether a theory result fits STACS, which of Track A or B should get it, or whether SODA, ICALP, MFCS, LICS or a journal is the better home. Gives fit tests and track rules. Does not draft the paper.

Venue: **STACS** (Theoretical computer science).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/stacs-topic-selection/` | `~/.claude/skills/stacs-topic-selection/` |
| Codex | `.agents/skills/stacs-topic-selection/` | `~/.agents/skills/stacs-topic-selection/` |
| Antigravity | `.agents/skills/stacs-topic-selection/` | `~/.gemini/config/skills/stacs-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/stacs/skills/stacs-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/stacs/skills/stacs-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/stacs/skills/stacs-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://events.gwdg.de/event/1460/page/476-submissions and to follow that page when they disagree.
