# raid-submission

Use when checking a RAID PDF before upload for page limit, LNCS format, double-blind anonymity, ethics discussion and originality. Runs a sweep and reports. Does not modify or submit the paper.

Venue: **RAID** (Attacks, intrusions and defenses).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/raid-submission/` | `~/.claude/skills/raid-submission/` |
| Codex | `.agents/skills/raid-submission/` | `~/.agents/skills/raid-submission/` |
| Antigravity | `.agents/skills/raid-submission/` | `~/.gemini/config/skills/raid-submission/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/raid/skills/raid-submission ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/raid/skills/raid-submission ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/raid/skills/raid-submission ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://raid2026.org/call.html and to follow that page when they disagree.
