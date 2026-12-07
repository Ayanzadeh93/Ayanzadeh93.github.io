# icme-topic-selection

Use when deciding whether multimedia work fits ICME as a six-page paper, a special session paper, a two-page demo, or belongs elsewhere. Tests for a media signal and a cross-media claim. Does not draft.

Venue: **ICME** (Multimedia).

This folder is one skill. `SKILL.md` is what the agent loads. This README is for the person installing it.

## Install this skill

Copy the folder that contains `SKILL.md`. Start a new session after copying.

| Agent | This project | Every project |
|---|---|---|
| Claude Code | `.claude/skills/icme-topic-selection/` | `~/.claude/skills/icme-topic-selection/` |
| Codex | `.agents/skills/icme-topic-selection/` | `~/.agents/skills/icme-topic-selection/` |
| Antigravity | `.agents/skills/icme-topic-selection/` | `~/.gemini/config/skills/icme-topic-selection/` |

```bash
# Claude Code, personal install
mkdir -p ~/.claude/skills && cp -R packs/icme/skills/icme-topic-selection ~/.claude/skills/

# Codex, personal install
mkdir -p ~/.agents/skills && cp -R packs/icme/skills/icme-topic-selection ~/.agents/skills/

# Antigravity, personal install
mkdir -p ~/.gemini/config/skills && cp -R packs/icme/skills/icme-topic-selection ~/.gemini/config/skills/
```

Run the copy from the repository root. The destination ends at `skills/`, so running it again updates the same folder instead of nesting a second one.

## Scope

Numbers in `SKILL.md` are snapshots. The skill tells the agent to open https://2027.ieeeicme.org/authors/initial-author-instructions and to follow that page when they disagree.
