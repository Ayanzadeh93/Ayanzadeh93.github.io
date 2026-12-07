# icwsm-related-work

Use when positioning an ICWSM study across computational and social science literature, citing your own work anonymously, handling prior ICWSM reviews, preprints and duplicate submission. Does not search databases.

Venue: **ICWSM** (Web and social media research).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icwsm-related-work/` | `~/.claude/skills/icwsm-related-work/` |
| Codex | `.agents/skills/icwsm-related-work/` | `~/.agents/skills/icwsm-related-work/` |
| Antigravity | `.agents/skills/icwsm-related-work/` | `~/.gemini/config/skills/icwsm-related-work/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icwsm/skills/icwsm-related-work ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icwsm/skills/icwsm-related-work ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icwsm/skills/icwsm-related-work ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.icwsm.org/2027/submit/ and to follow that page when they disagree.
