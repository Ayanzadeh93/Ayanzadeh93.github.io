# ipdps-topic-selection

Use when judging whether parallel or distributed computing work suits IPDPS, which of its seven tracks to name, and whether it should instead be a workshop paper. Does not write the paper.

Venue: **IPDPS** (Parallel and distributed processing).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/ipdps-topic-selection/` | `~/.claude/skills/ipdps-topic-selection/` |
| Codex | `.agents/skills/ipdps-topic-selection/` | `~/.agents/skills/ipdps-topic-selection/` |
| Antigravity | `.agents/skills/ipdps-topic-selection/` | `~/.gemini/config/skills/ipdps-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/ipdps/skills/ipdps-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/ipdps/skills/ipdps-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/ipdps/skills/ipdps-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.ipdps.org/ipdps2027/2027-call-for-papers.html and to follow that page when they disagree.
