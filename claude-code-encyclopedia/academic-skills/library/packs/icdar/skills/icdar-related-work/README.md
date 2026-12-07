# icdar-related-work

Use when positioning an ICDAR paper across document analysis, vision and NLP literature, citing datasets and competitions, and self-citing under double-blind. Does not fabricate references.

Venue: **ICDAR** (Document analysis and recognition).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icdar-related-work/` | `~/.claude/skills/icdar-related-work/` |
| Codex | `.agents/skills/icdar-related-work/` | `~/.agents/skills/icdar-related-work/` |
| Antigravity | `.agents/skills/icdar-related-work/` | `~/.gemini/config/skills/icdar-related-work/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icdar/skills/icdar-related-work ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icdar/skills/icdar-related-work ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icdar/skills/icdar-related-work ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://icdar2027.org/call-for-papers and to follow that page when they disagree.
