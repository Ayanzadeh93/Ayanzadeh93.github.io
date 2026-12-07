# iccad-submission

Use when auditing an ICCAD PDF and HotCRP entry against the 2026 rules: 8 pages plus 1 of references, 9 or 10 point, double-blind, embedded fonts, abstract stage. Does not submit.

Venue: **ICCAD** (Electronic design automation).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/iccad-submission/` | `~/.claude/skills/iccad-submission/` |
| Codex | `.agents/skills/iccad-submission/` | `~/.agents/skills/iccad-submission/` |
| Antigravity | `.agents/skills/iccad-submission/` | `~/.gemini/config/skills/iccad-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/iccad/skills/iccad-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/iccad/skills/iccad-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/iccad/skills/iccad-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://iccad.com/2026/authors/call-for-papers and to follow that page when they disagree.
