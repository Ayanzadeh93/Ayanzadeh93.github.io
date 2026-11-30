# imc-oral

Use when preparing an IMC talk: what people believed, how we looked, what we cannot see, the finding, and what to do. Includes questions about vantage and ethics. Does not assume a slot length.

Venue: **IMC** (Internet and network measurement).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/imc-oral/` | `~/.claude/skills/imc-oral/` |
| Codex | `.agents/skills/imc-oral/` | `~/.agents/skills/imc-oral/` |
| Antigravity | `.agents/skills/imc-oral/` | `~/.gemini/config/skills/imc-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/imc/skills/imc-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/imc/skills/imc-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/imc/skills/imc-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conferences.sigcomm.org/imc/2027/cfp/ and to follow that page when they disagree.
