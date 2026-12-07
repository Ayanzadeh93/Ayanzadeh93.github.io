# iccad-oral

Use when preparing an ICCAD paper presentation for an EDA audience: flow context, one worked circuit, QoR slide with trade-offs, and practical questions. Does not fix the slot length.

Venue: **ICCAD** (Electronic design automation).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/iccad-oral/` | `~/.claude/skills/iccad-oral/` |
| Codex | `.agents/skills/iccad-oral/` | `~/.agents/skills/iccad-oral/` |
| Antigravity | `.agents/skills/iccad-oral/` | `~/.gemini/config/skills/iccad-oral/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/iccad/skills/iccad-oral ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/iccad/skills/iccad-oral ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/iccad/skills/iccad-oral ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://iccad.com/2026/authors/call-for-papers and to follow that page when they disagree.
