# mmsys-workflow

Use when planning an MMSys paper through two rounds and a possible revise-and-resubmit, or aiming at the January tracks. Orders content, traces, and subjective tests. Does not write.

Venue: **MMSys** (Multimedia systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/mmsys-workflow/` | `~/.claude/skills/mmsys-workflow/` |
| Codex | `.agents/skills/mmsys-workflow/` | `~/.agents/skills/mmsys-workflow/` |
| Antigravity | `.agents/skills/mmsys-workflow/` | `~/.gemini/config/skills/mmsys-workflow/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/mmsys/skills/mmsys-workflow ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/mmsys/skills/mmsys-workflow ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/mmsys/skills/mmsys-workflow ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.acmmmsys.org/research-track.html and to follow that page when they disagree.
