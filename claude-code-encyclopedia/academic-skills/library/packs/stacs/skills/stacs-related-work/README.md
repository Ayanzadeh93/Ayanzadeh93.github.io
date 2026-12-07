# stacs-related-work

Use when positioning a STACS result against prior bounds, concurrent arXiv work and your own earlier papers under lightweight double-blind review. Gives comparison tables and citation wording. Does not run the literature search for you.

Venue: **STACS** (Theoretical computer science).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/stacs-related-work/` | `~/.claude/skills/stacs-related-work/` |
| Codex | `.agents/skills/stacs-related-work/` | `~/.agents/skills/stacs-related-work/` |
| Antigravity | `.agents/skills/stacs-related-work/` | `~/.gemini/config/skills/stacs-related-work/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/stacs/skills/stacs-related-work ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/stacs/skills/stacs-related-work ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/stacs/skills/stacs-related-work ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://events.gwdg.de/event/1460/page/476-submissions and to follow that page when they disagree.
