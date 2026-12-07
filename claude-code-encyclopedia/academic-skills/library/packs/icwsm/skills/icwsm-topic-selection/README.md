# icwsm-topic-selection

Use when deciding whether a study is in scope for ICWSM, especially work using large language models, and whether it should be a full paper, poster, demo, dataset or social science track submission. Does not write.

Venue: **ICWSM** (Web and social media research).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icwsm-topic-selection/` | `~/.claude/skills/icwsm-topic-selection/` |
| Codex | `.agents/skills/icwsm-topic-selection/` | `~/.agents/skills/icwsm-topic-selection/` |
| Antigravity | `.agents/skills/icwsm-topic-selection/` | `~/.gemini/config/skills/icwsm-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icwsm/skills/icwsm-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icwsm/skills/icwsm-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icwsm/skills/icwsm-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://www.icwsm.org/2027/submit/ and to follow that page when they disagree.
