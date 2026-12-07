# icpc-topic-selection

Use when deciding if a study or tool is a program comprehension contribution and which ICPC track should carry it, or whether ICSME, SANER, MSR, ICSE or an education venue is a better home. Does not draft.

Venue: **ICPC** (Program comprehension).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icpc-topic-selection/` | `~/.claude/skills/icpc-topic-selection/` |
| Codex | `.agents/skills/icpc-topic-selection/` | `~/.agents/skills/icpc-topic-selection/` |
| Antigravity | `.agents/skills/icpc-topic-selection/` | `~/.gemini/config/skills/icpc-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icpc/skills/icpc-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icpc/skills/icpc-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icpc/skills/icpc-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://conf.researchr.org/track/icpc-2027/icpc-2027-research-track and to follow that page when they disagree.
