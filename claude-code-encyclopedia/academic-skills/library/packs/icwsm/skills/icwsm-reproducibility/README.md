# icwsm-reproducibility

Use when documenting an ICWSM study so others can check it despite platform restrictions: collection code, identifiers, model versions, seeds, codebooks and the mandatory checklist. Does not release data.

Venue: **ICWSM** (Web and social media research).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icwsm-reproducibility/` | `~/.claude/skills/icwsm-reproducibility/` |
| Codex | `.agents/skills/icwsm-reproducibility/` | `~/.agents/skills/icwsm-reproducibility/` |
| Antigravity | `.agents/skills/icwsm-reproducibility/` | `~/.gemini/config/skills/icwsm-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icwsm/skills/icwsm-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icwsm/skills/icwsm-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icwsm/skills/icwsm-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.icwsm.org/2027/submit/ and to follow that page when they disagree.
