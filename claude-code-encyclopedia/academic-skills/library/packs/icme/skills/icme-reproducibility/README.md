# icme-reproducibility

Use when recording ICME experiments so numbers can be rebuilt: media preprocessing, codec versions, resampling, splits, seeds and model weights. Does not release anything.

Venue: **ICME** (Multimedia).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icme-reproducibility/` | `~/.claude/skills/icme-reproducibility/` |
| Codex | `.agents/skills/icme-reproducibility/` | `~/.agents/skills/icme-reproducibility/` |
| Antigravity | `.agents/skills/icme-reproducibility/` | `~/.gemini/config/skills/icme-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icme/skills/icme-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icme/skills/icme-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icme/skills/icme-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.ieeeicme.org/authors/initial-author-instructions and to follow that page when they disagree.
