# imc-topic-selection

Use when deciding whether a measurement study is an IMC full paper, short paper, or replicability study, and which cycle it can make. Tests vantage point, question, and lifetime of the result. Does not draft.

Venue: **IMC** (Internet and network measurement).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/imc-topic-selection/` | `~/.claude/skills/imc-topic-selection/` |
| Codex | `.agents/skills/imc-topic-selection/` | `~/.agents/skills/imc-topic-selection/` |
| Antigravity | `.agents/skills/imc-topic-selection/` | `~/.gemini/config/skills/imc-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/imc/skills/imc-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/imc/skills/imc-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/imc/skills/imc-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conferences.sigcomm.org/imc/2027/cfp/ and to follow that page when they disagree.
