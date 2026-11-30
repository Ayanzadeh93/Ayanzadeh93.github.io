# mmsys-poster

Use when presenting at an MMSys demo table, doctoral poster session, or other board. Applies the published demo and doctoral rules. Does not write the talk.

Venue: **MMSys** (Multimedia systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/mmsys-poster/` | `~/.claude/skills/mmsys-poster/` |
| Codex | `.agents/skills/mmsys-poster/` | `~/.agents/skills/mmsys-poster/` |
| Antigravity | `.agents/skills/mmsys-poster/` | `~/.gemini/config/skills/mmsys-poster/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/mmsys/skills/mmsys-poster ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/mmsys/skills/mmsys-poster ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/mmsys/skills/mmsys-poster ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.acmmmsys.org/research-track.html and to follow that page when they disagree.
