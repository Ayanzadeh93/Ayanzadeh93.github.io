# sc-topic-selection

Use when deciding whether a result belongs in the SC27 technical papers, which of the ten areas fits it, or whether it should be a poster, a workshop paper or a Gordon Bell entry. Does not write.

Venue: **SC** (High performance computing, networking, storage and analysis).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/sc-topic-selection/` | `~/.claude/skills/sc-topic-selection/` |
| Codex | `.agents/skills/sc-topic-selection/` | `~/.agents/skills/sc-topic-selection/` |
| Antigravity | `.agents/skills/sc-topic-selection/` | `~/.gemini/config/skills/sc-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/sc/skills/sc-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/sc/skills/sc-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/sc/skills/sc-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://sc27.supercomputing.org/program/papers/ and to follow that page when they disagree.
