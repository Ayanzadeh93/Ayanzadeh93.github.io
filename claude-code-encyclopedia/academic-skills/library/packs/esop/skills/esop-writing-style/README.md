# esop-writing-style

Use when writing ESOP prose that joins theory to practice: intuition before definition, hard case shown, honest scope, each by category. Places the data statement. Does not format.

Venue: **ESOP** (Programming languages and systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/esop-writing-style/` | `~/.claude/skills/esop-writing-style/` |
| Codex | `.agents/skills/esop-writing-style/` | `~/.agents/skills/esop-writing-style/` |
| Antigravity | `.agents/skills/esop-writing-style/` | `~/.gemini/config/skills/esop-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/esop/skills/esop-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/esop/skills/esop-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/esop/skills/esop-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://etaps.org/2027/conferences/esop/ and to follow that page when they disagree.
