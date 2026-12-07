# msr-topic-selection

Use when judging whether a repository-data study, dataset or tool belongs at MSR and in which of its tracks, or fits ICSE, ICSME, SANER, EMSE or a data venue better. Does not write the paper.

Venue: **MSR** (Mining software repositories).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/msr-topic-selection/` | `~/.claude/skills/msr-topic-selection/` |
| Codex | `.agents/skills/msr-topic-selection/` | `~/.agents/skills/msr-topic-selection/` |
| Antigravity | `.agents/skills/msr-topic-selection/` | `~/.gemini/config/skills/msr-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/msr/skills/msr-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/msr/skills/msr-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/msr/skills/msr-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.msrconf.org/track/msr-2027-technical-papers and to follow that page when they disagree.
