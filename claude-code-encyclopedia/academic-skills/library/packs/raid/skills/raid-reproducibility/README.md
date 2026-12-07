# raid-reproducibility

Use when ensuring a RAID paper gives enough detail for others to repeat its experiments: environments, versions, sample hashes, collection dates and configurations. Checks completeness. Does not release anything.

Venue: **RAID** (Attacks, intrusions and defenses).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/raid-reproducibility/` | `~/.claude/skills/raid-reproducibility/` |
| Codex | `.agents/skills/raid-reproducibility/` | `~/.agents/skills/raid-reproducibility/` |
| Antigravity | `.agents/skills/raid-reproducibility/` | `~/.gemini/config/skills/raid-reproducibility/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/raid/skills/raid-reproducibility ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/raid/skills/raid-reproducibility ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/raid/skills/raid-reproducibility ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://raid2026.org/call.html and to follow that page when they disagree.
