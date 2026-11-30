# imc-submission

Use when auditing an IMC PDF and HotCRP entry: counted pages, type size, three mandatory appendices, double-blind with platform exception, reference file, conflicts, eligibility. Does not edit.

Venue: **IMC** (Internet and network measurement).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/imc-submission/` | `~/.claude/skills/imc-submission/` |
| Codex | `.agents/skills/imc-submission/` | `~/.agents/skills/imc-submission/` |
| Antigravity | `.agents/skills/imc-submission/` | `~/.gemini/config/skills/imc-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/imc/skills/imc-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/imc/skills/imc-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/imc/skills/imc-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conferences.sigcomm.org/imc/2027/cfp/ and to follow that page when they disagree.
