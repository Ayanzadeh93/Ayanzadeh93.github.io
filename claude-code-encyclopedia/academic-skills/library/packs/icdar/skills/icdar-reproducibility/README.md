# icdar-reproducibility

Use when documenting an ICDAR experiment so others can repeat it: data versions, preprocessing, annotation rules, training detail and anonymous code links. Does not release the code.

Venue: **ICDAR** (Document analysis and recognition).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icdar-reproducibility/` | `~/.claude/skills/icdar-reproducibility/` |
| Codex | `.agents/skills/icdar-reproducibility/` | `~/.agents/skills/icdar-reproducibility/` |
| Antigravity | `.agents/skills/icdar-reproducibility/` | `~/.gemini/config/skills/icdar-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icdar/skills/icdar-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icdar/skills/icdar-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icdar/skills/icdar-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://icdar2027.org/call-for-papers and to follow that page when they disagree.
