# stacs-supplementary

Use when deciding what goes in a STACS appendix versus the 15-page body, how to include an anonymized full version, and how to attach data or code. Gives placement rules. Does not shorten proofs for you.

Venue: **STACS** (Theoretical computer science).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/stacs-supplementary/` | `~/.claude/skills/stacs-supplementary/` |
| Codex | `.agents/skills/stacs-supplementary/` | `~/.agents/skills/stacs-supplementary/` |
| Antigravity | `.agents/skills/stacs-supplementary/` | `~/.gemini/config/skills/stacs-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/stacs/skills/stacs-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/stacs/skills/stacs-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/stacs/skills/stacs-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://events.gwdg.de/event/1460/page/476-submissions and to follow that page when they disagree.
