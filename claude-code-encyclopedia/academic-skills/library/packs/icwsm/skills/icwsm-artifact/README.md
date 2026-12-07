# icwsm-artifact

Use when preparing an ICWSM dataset paper or demo, or a data and code release beside a full paper: DOI, FAIR documentation, access conditions and a working interface. Does not assess legality.

Venue: **ICWSM** (Web and social media research).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icwsm-artifact/` | `~/.claude/skills/icwsm-artifact/` |
| Codex | `.agents/skills/icwsm-artifact/` | `~/.agents/skills/icwsm-artifact/` |
| Antigravity | `.agents/skills/icwsm-artifact/` | `~/.gemini/config/skills/icwsm-artifact/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icwsm/skills/icwsm-artifact ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icwsm/skills/icwsm-artifact ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icwsm/skills/icwsm-artifact ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.icwsm.org/2027/submit/ and to follow that page when they disagree.
