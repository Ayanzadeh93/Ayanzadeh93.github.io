# esop-reproducibility

Use when keeping proofs, rule definitions, benchmarks, and examples of an ESOP paper in step with the text until the final version and archive. Writes the data statement's facts. Does not package.

Venue: **ESOP** (Programming languages and systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/esop-reproducibility/` | `~/.claude/skills/esop-reproducibility/` |
| Codex | `.agents/skills/esop-reproducibility/` | `~/.agents/skills/esop-reproducibility/` |
| Antigravity | `.agents/skills/esop-reproducibility/` | `~/.gemini/config/skills/esop-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/esop/skills/esop-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/esop/skills/esop-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/esop/skills/esop-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://etaps.org/2027/conferences/esop/ and to follow that page when they disagree.
