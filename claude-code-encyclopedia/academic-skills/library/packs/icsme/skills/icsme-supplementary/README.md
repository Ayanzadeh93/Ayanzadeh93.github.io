# icsme-supplementary

Use when deciding what goes inside the 10 ICSME pages and what may sit in an anonymised external package or upload, given appendices count toward the limit. Does not build badges.

Venue: **ICSME** (Software maintenance and evolution).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icsme-supplementary/` | `~/.claude/skills/icsme-supplementary/` |
| Codex | `.agents/skills/icsme-supplementary/` | `~/.agents/skills/icsme-supplementary/` |
| Antigravity | `.agents/skills/icsme-supplementary/` | `~/.gemini/config/skills/icsme-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icsme/skills/icsme-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icsme/skills/icsme-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icsme/skills/icsme-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/icsme-2027/icsme-2027-papers and to follow that page when they disagree.
