# iccad-poster

Use when making a poster around ICCAD, chiefly for the ACM Student Research Competition: eligibility, two-page abstract and the two rounds, with 2026 facts. Does not imply a paper poster track.

Venue: **ICCAD** (Electronic design automation).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/iccad-poster/` | `~/.claude/skills/iccad-poster/` |
| Codex | `.agents/skills/iccad-poster/` | `~/.agents/skills/iccad-poster/` |
| Antigravity | `.agents/skills/iccad-poster/` | `~/.gemini/config/skills/iccad-poster/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/iccad/skills/iccad-poster ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/iccad/skills/iccad-poster ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/iccad/skills/iccad-poster ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://iccad.com/2026/authors/call-for-papers and to follow that page when they disagree.
