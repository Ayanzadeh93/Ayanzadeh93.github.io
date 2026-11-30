# date-experiments

Use when designing DATE experiments for EDA algorithms, circuits, accelerators, test, or embedded systems. Sets seeds, corners, splits by design, and sign-off. Does not store results.

Venue: **DATE** (Electronic design automation and test).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/date-experiments/` | `~/.claude/skills/date-experiments/` |
| Codex | `.agents/skills/date-experiments/` | `~/.agents/skills/date-experiments/` |
| Antigravity | `.agents/skills/date-experiments/` | `~/.gemini/config/skills/date-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/date/skills/date-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/date/skills/date-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/date/skills/date-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.date-conference.com/call-for-papers and to follow that page when they disagree.
