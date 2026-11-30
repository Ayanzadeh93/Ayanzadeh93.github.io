# mmsys-reproducibility

Use when keeping track of clips, encodes, traces, players, and ratings behind MMSys results. Makes every plotted session traceable. Does not prepare the public package.

Venue: **MMSys** (Multimedia systems).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/mmsys-reproducibility/` | `~/.claude/skills/mmsys-reproducibility/` |
| Codex | `.agents/skills/mmsys-reproducibility/` | `~/.agents/skills/mmsys-reproducibility/` |
| Antigravity | `.agents/skills/mmsys-reproducibility/` | `~/.gemini/config/skills/mmsys-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/mmsys/skills/mmsys-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/mmsys/skills/mmsys-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/mmsys/skills/mmsys-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.acmmmsys.org/research-track.html and to follow that page when they disagree.
