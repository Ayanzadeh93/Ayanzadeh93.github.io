# icfp-topic-selection

Use when choosing among ICFP paper, Functional Pearl, and Experience Report for functional programming work, or sending it elsewhere. Tests relevance and the category's promise. Does not draft.

Venue: **ICFP** (Functional programming).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icfp-topic-selection/` | `~/.claude/skills/icfp-topic-selection/` |
| Codex | `.agents/skills/icfp-topic-selection/` | `~/.agents/skills/icfp-topic-selection/` |
| Antigravity | `.agents/skills/icfp-topic-selection/` | `~/.gemini/config/skills/icfp-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icfp/skills/icfp-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icfp/skills/icfp-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icfp/skills/icfp-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://icfp27.sigplan.org/track/icfp-2027-icfp-papers and to follow that page when they disagree.
