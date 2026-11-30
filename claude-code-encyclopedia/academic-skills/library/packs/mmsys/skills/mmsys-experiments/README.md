# mmsys-experiments

Use when designing MMSys experiments on streaming, coding, XR, generated media, or machine consumers. Covers traces, subjective tests, and timing. Does not archive runs.

Venue: **MMSys** (Multimedia systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/mmsys-experiments/` | `~/.claude/skills/mmsys-experiments/` |
| Codex | `.agents/skills/mmsys-experiments/` | `~/.agents/skills/mmsys-experiments/` |
| Antigravity | `.agents/skills/mmsys-experiments/` | `~/.gemini/config/skills/mmsys-experiments/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/mmsys/skills/mmsys-experiments ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/mmsys/skills/mmsys-experiments ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/mmsys/skills/mmsys-experiments ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.acmmmsys.org/research-track.html and to follow that page when they disagree.
