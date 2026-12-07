# icsme-topic-selection

Use when deciding whether a study or technique belongs in the ICSME research track, in another ICSME 2027 track, or at ICSE, ASE, SANER, MSR or ICPC. Tests for a maintenance or evolution claim. Does not draft.

Venue: **ICSME** (Software maintenance and evolution).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icsme-topic-selection/` | `~/.claude/skills/icsme-topic-selection/` |
| Codex | `.agents/skills/icsme-topic-selection/` | `~/.agents/skills/icsme-topic-selection/` |
| Antigravity | `.agents/skills/icsme-topic-selection/` | `~/.gemini/config/skills/icsme-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icsme/skills/icsme-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icsme/skills/icsme-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icsme/skills/icsme-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/icsme-2027/icsme-2027-papers and to follow that page when they disagree.
