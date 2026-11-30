# esop-artifact

Use when preparing the voluntary ESOP artifact after acceptance, aiming at the ETAPS badges, and deciding on the five-page artifact report in the proceedings. Does not change the paper.

Venue: **ESOP** (Programming languages and systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/esop-artifact/` | `~/.claude/skills/esop-artifact/` |
| Codex | `.agents/skills/esop-artifact/` | `~/.agents/skills/esop-artifact/` |
| Antigravity | `.agents/skills/esop-artifact/` | `~/.gemini/config/skills/esop-artifact/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/esop/skills/esop-artifact ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/esop/skills/esop-artifact ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/esop/skills/esop-artifact ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://etaps.org/2027/conferences/esop/ and to follow that page when they disagree.
