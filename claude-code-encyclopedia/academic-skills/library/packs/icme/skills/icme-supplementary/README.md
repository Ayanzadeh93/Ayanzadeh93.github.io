# icme-supplementary

Use when assembling the ICME supplement: anonymized video, audio, appendices and related submissions in one ZIP of at most 20 MB, each referenced from the paper. Does not move core evidence out.

Venue: **ICME** (Multimedia).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icme-supplementary/` | `~/.claude/skills/icme-supplementary/` |
| Codex | `.agents/skills/icme-supplementary/` | `~/.agents/skills/icme-supplementary/` |
| Antigravity | `.agents/skills/icme-supplementary/` | `~/.gemini/config/skills/icme-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icme/skills/icme-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icme/skills/icme-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icme/skills/icme-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.ieeeicme.org/authors/initial-author-instructions and to follow that page when they disagree.
