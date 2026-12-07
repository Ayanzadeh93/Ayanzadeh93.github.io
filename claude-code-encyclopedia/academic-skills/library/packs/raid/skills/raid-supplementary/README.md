# raid-supplementary

Use when deciding what belongs in appendices or supplementary files of a RAID submission, which has no appendix page limit at submission but a total limit at camera-ready. Plans material. Does not upload.

Venue: **RAID** (Attacks, intrusions and defenses).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/raid-supplementary/` | `~/.claude/skills/raid-supplementary/` |
| Codex | `.agents/skills/raid-supplementary/` | `~/.agents/skills/raid-supplementary/` |
| Antigravity | `.agents/skills/raid-supplementary/` | `~/.gemini/config/skills/raid-supplementary/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/raid/skills/raid-supplementary ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/raid/skills/raid-supplementary ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/raid/skills/raid-supplementary ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://raid2026.org/call.html and to follow that page when they disagree.
