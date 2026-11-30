# esop-submission

Use when auditing an ESOP file and EasyChair form: category, layout, 15-page checks, double-blind wording, data statement, conflicts, no parallel ETAPS submission. Does not revise.

Venue: **ESOP** (Programming languages and systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/esop-submission/` | `~/.claude/skills/esop-submission/` |
| Codex | `.agents/skills/esop-submission/` | `~/.agents/skills/esop-submission/` |
| Antigravity | `.agents/skills/esop-submission/` | `~/.gemini/config/skills/esop-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/esop/skills/esop-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/esop/skills/esop-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/esop/skills/esop-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://etaps.org/2027/conferences/esop/ and to follow that page when they disagree.
