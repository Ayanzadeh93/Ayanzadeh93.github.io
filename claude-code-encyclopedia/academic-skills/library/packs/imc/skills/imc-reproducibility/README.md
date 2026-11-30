# imc-reproducibility

Use when keeping measurement data, queries, vantage records, and gaps so that an IMC result can be recomputed from raw data and promised artifacts can be delivered. Does not publish.

Venue: **IMC** (Internet and network measurement).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/imc-reproducibility/` | `~/.claude/skills/imc-reproducibility/` |
| Codex | `.agents/skills/imc-reproducibility/` | `~/.agents/skills/imc-reproducibility/` |
| Antigravity | `.agents/skills/imc-reproducibility/` | `~/.gemini/config/skills/imc-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/imc/skills/imc-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/imc/skills/imc-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/imc/skills/imc-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conferences.sigcomm.org/imc/2027/cfp/ and to follow that page when they disagree.
