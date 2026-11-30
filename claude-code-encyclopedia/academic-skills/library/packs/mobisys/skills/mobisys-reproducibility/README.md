# mobisys-reproducibility

Use when recording MobiSys data collection, firmware, and device state so results can be defended in five weeks of shepherding. Covers participants' data. Does not package the artifact.

Venue: **MobiSys** (Mobile systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/mobisys-reproducibility/` | `~/.claude/skills/mobisys-reproducibility/` |
| Codex | `.agents/skills/mobisys-reproducibility/` | `~/.agents/skills/mobisys-reproducibility/` |
| Antigravity | `.agents/skills/mobisys-reproducibility/` | `~/.gemini/config/skills/mobisys-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/mobisys/skills/mobisys-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/mobisys/skills/mobisys-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/mobisys/skills/mobisys-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.sigmobile.org/mobisys/2027/call_for_papers/ and to follow that page when they disagree.
