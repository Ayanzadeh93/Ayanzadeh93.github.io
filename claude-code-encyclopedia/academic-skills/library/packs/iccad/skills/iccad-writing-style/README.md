# iccad-writing-style

Use when drafting ICCAD prose in eight pages: problem formulation, flow figure, algorithm statement, QoR claims with trade-offs, and third-person self-reference. Does not check page format.

Venue: **ICCAD** (Electronic design automation).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/iccad-writing-style/` | `~/.claude/skills/iccad-writing-style/` |
| Codex | `.agents/skills/iccad-writing-style/` | `~/.agents/skills/iccad-writing-style/` |
| Antigravity | `.agents/skills/iccad-writing-style/` | `~/.gemini/config/skills/iccad-writing-style/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/iccad/skills/iccad-writing-style ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/iccad/skills/iccad-writing-style ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/iccad/skills/iccad-writing-style ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://iccad.com/2026/authors/call-for-papers and to follow that page when they disagree.
