# imc-writing-style

Use when writing IMC prose: limits of the vantage before claims, numbers with denominators and dates, inference separated from observation, and careful language about networks and people. Does not analyze.

Venue: **IMC** (Internet and network measurement).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/imc-writing-style/` | `~/.claude/skills/imc-writing-style/` |
| Codex | `.agents/skills/imc-writing-style/` | `~/.agents/skills/imc-writing-style/` |
| Antigravity | `.agents/skills/imc-writing-style/` | `~/.gemini/config/skills/imc-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/imc/skills/imc-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/imc/skills/imc-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/imc/skills/imc-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conferences.sigcomm.org/imc/2027/cfp/ and to follow that page when they disagree.
